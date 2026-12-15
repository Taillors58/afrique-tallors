// cloud-sync.js — Synchronisation cloud partagée pour TALLORS AFRIQUE
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBSvzpNH6iCXt3VHKeVg_BpHJo6LcjYSUo",
  authDomain: "tundjii-designs.firebaseapp.com",
  projectId: "tundjii-designs",
  storageBucket: "tundjii-designs.firebasestorage.app",
  messagingSenderId: "11032456680",
  appId: "1:11032456680:web:2ea59724c4c1535885c85d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const WORKSPACE_ID = "tallors_afrique_principal";

export async function saveModuleCloud(moduleKey, dataArray) {
  const ref = doc(db, "workspaces", WORKSPACE_ID, "modules", moduleKey);
  await setDoc(ref, {
    items: dataArray,
    updatedAt: new Date().toISOString()
  });
}

export async function loadModuleCloudOnce(moduleKey) {
  const ref = doc(db, "workspaces", WORKSPACE_ID, "modules", moduleKey);
  const snap = await getDoc(ref);
  if (snap.exists() && Array.isArray(snap.data().items)) {
    return snap.data().items;
  }
  return null;
}

export function subscribeModuleCloud(moduleKey, onUpdate) {
  const ref = doc(db, "workspaces", WORKSPACE_ID, "modules", moduleKey);
  return onSnapshot(ref, (snap) => {
    if (snap.exists() && Array.isArray(snap.data().items)) {
      onUpdate(snap.data().items);
    }
  });
}
