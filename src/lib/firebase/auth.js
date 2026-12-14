import {
  getAuth,
  createUserWithEmailAndPassword as firebaseCreateUserWithEmailAndPassword,
  signInWithEmailAndPassword as firebaseSignInWithEmailAndPassword,
  signOut as firebaseSignOut,
  deleteUser as firebaseDeleteUser,
  onAuthStateChanged as firebaseOnAuthStateChanged,
} from "firebase/auth";

import app from "./config";

let auth = null;

if (app) {
  try {
    auth = getAuth(app);
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[Firebase Auth] Failed to initialize auth:",
        error?.message || error
      );
    }
  }
}

const uninitializedAuthError = () =>
  new Error(
    "Firebase Auth is not initialized. Check your NEXT_PUBLIC_FIREBASE_* environment variables in .env.local."
  );

const onAuthStateChanged = (authInstance, nextOrObserver, error, completed) => {
  if (!authInstance) {
    if (typeof nextOrObserver === "function") {
      nextOrObserver(null);
    } else if (nextOrObserver && typeof nextOrObserver.next === "function") {
      nextOrObserver.next(null);
    }
    return () => {};
  }
  return firebaseOnAuthStateChanged(authInstance, nextOrObserver, error, completed);
};

const signInWithEmailAndPassword = (authInstance, email, password) => {
  if (!authInstance) return Promise.reject(uninitializedAuthError());
  return firebaseSignInWithEmailAndPassword(authInstance, email, password);
};

const createUserWithEmailAndPassword = (authInstance, email, password) => {
  if (!authInstance) return Promise.reject(uninitializedAuthError());
  return firebaseCreateUserWithEmailAndPassword(authInstance, email, password);
};

const signOut = (authInstance) => {
  if (!authInstance) return Promise.resolve();
  return firebaseSignOut(authInstance);
};

const deleteUser = (user) => {
  if (!user) return Promise.reject(uninitializedAuthError());
  return firebaseDeleteUser(user);
};

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  deleteUser,
  onAuthStateChanged,
};
