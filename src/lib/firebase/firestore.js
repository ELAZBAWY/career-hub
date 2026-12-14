import { getFirestore, doc, setDoc, getDoc, deleteDoc } from "firebase/firestore";

import app from "./config";

const db = app ? getFirestore(app) : null;

export const createUserProfile = async (uid, userData) => {
  await setDoc(doc(db, "users", uid), userData, {
    merge: true,
  });
};

export const getUserProfile = async (uid) => {
  const userDoc = await getDoc(doc(db, "users", uid));

  if (!userDoc.exists()) {
    return null;
  }

  return userDoc.data();
};

export const deleteUserProfile = async (uid) => {
  await deleteDoc(doc(db, "users", uid));
};

export default db;
