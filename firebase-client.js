import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const PORTFOLIO_OWNER_EMAIL = "sathvik0306@gmail.com";

const OperationType = {
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  LIST: "list",
  GET: "get",
  WRITE: "write"
};

let auth = null;
let db = null;
let unsubInquiries = null;
let ready = false;
let currentUser = null;
const authListeners = new Set();
const inquiryListeners = new Set();

function handleFirestoreError(error, operationType, path) {
  const u = auth?.currentUser || null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId ?? null,
          email: p.email ?? null
        })) || []
    }
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function getStandaloneUrl() {
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === "127.0.0.1") {
    standaloneUrl.hostname = "localhost";
  }
  return standaloneUrl.toString();
}

function isOwnerUser(user) {
  return Boolean(
    user &&
      user.emailVerified === true &&
      String(user.email || "").toLowerCase() === PORTFOLIO_OWNER_EMAIL
  );
}

function notifyAuth(user) {
  authListeners.forEach((cb) => {
    try {
      cb(user, isOwnerUser(user));
    } catch (e) {}
  });
}

function notifyInquiries(items, isOwner, errorMsg = null) {
  inquiryListeners.forEach((cb) => {
    try {
      cb(items, isOwner, errorMsg);
    } catch (e) {}
  });
}

function stopInquiriesListener() {
  if (typeof unsubInquiries === "function") {
    unsubInquiries();
    unsubInquiries = null;
  }
}

function startInquiriesListener(user) {
  stopInquiriesListener();
  if (!user || !db) {
    notifyInquiries([], false, null);
    return;
  }

  const owner = isOwnerUser(user);
  const baseCol = collection(db, "inquiries");
  const q = owner
    ? query(baseCol, orderBy("createdAt", "desc"))
    : query(baseCol, where("ownerId", "==", user.uid));

  unsubInquiries = onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      if (!owner) {
        items.sort((a, b) => {
          const ta = a.createdAt?.toMillis?.() || 0;
          const tb = b.createdAt?.toMillis?.() || 0;
          return tb - ta;
        });
      }
      notifyInquiries(items, owner, null);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, "inquiries");
      } catch (wrapped) {
        notifyInquiries([], owner, "Unable to load messages right now.");
      }
    }
  );
}

async function initCloud() {
  // Skip automatic initialization on file:// local preview
  if (!/^https?:$/.test(window.location.protocol)) {
    return;
  }

  // Normalize 127.0.0.1 to localhost so Google Sign-In works smoothly
  if (window.location.hostname === "127.0.0.1") {
    window.location.replace(getStandaloneUrl());
    return;
  }

  try {
    const res = await fetch("/api/firebase-config", { cache: "no-store" });
    if (!res.ok) return;
    const config = await res.json();
    if (!config?.apiKey || !config?.projectId || !config?.firestoreDatabaseId) return;

    const app = initializeApp(config);
    auth = getAuth(app);
    db = getFirestore(app, config.firestoreDatabaseId);
    ready = true;

    onAuthStateChanged(auth, (user) => {
      currentUser = user;
      notifyAuth(user);
      startInquiriesListener(user);
    });
  } catch (err) {
    ready = false;
  }
}

async function ensureSignIn() {
  if (!ready || !auth) {
    const err = new Error("Cloud sign-in is not available in this view.");
    err.code = "app/cloud-unavailable";
    throw err;
  }
  if (auth.currentUser) return auth.currentUser;

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

async function signOutUser() {
  if (!auth) return;
  stopInquiriesListener();
  await signOut(auth);
}

async function createInquiry({ senderName, senderEmail, subject, message }) {
  const user = await ensureSignIn();
  const payload = {
    ownerId: user.uid,
    senderName: senderName.trim(),
    senderEmail: senderEmail.trim(),
    subject: subject.trim(),
    message: message.trim(),
    status: "new",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  try {
    const ref = await addDoc(collection(db, "inquiries"), payload);
    return { id: ref.id, user };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, "inquiries");
  }
}

async function setInquiryStatus(id, nextStatus) {
  if (!auth?.currentUser || !db) return;
  const docPath = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, "inquiries", id), {
      status: nextStatus === "read" ? "read" : "new",
      updatedAt: serverTimestamp()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, docPath);
  }
}

async function removeInquiry(id) {
  if (!auth?.currentUser || !db) return;
  const docPath = `inquiries/${id}`;
  try {
    await deleteDoc(doc(db, "inquiries", id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, docPath);
  }
}

function isEmbeddedFrame() {
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
}

window.PortfolioCloud = {
  isAvailable: () => ready,
  isEmbeddedFrame,
  getStandaloneUrl,
  getCurrentUser: () => currentUser,
  isOwner: () => isOwnerUser(currentUser),
  onAuthChange: (cb) => {
    authListeners.add(cb);
    if (ready) cb(currentUser, isOwnerUser(currentUser));
    return () => authListeners.delete(cb);
  },
  onInquiriesChange: (cb) => {
    inquiryListeners.add(cb);
    return () => inquiryListeners.delete(cb);
  },
  signIn: ensureSignIn,
  signOut: signOutUser,
  submitInquiry: createInquiry,
  setInquiryStatus,
  deleteInquiry: removeInquiry
};

initCloud();
