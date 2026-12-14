import { initializeApp, getApps, getApp } from "firebase/app";

const cleanEnv = (value) => {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().replace(/^["']|["']$/g, "").trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const firebaseConfig = {
  apiKey: cleanEnv(process.env.NEXT_PUBLIC_FIREBASE_API_KEY),
  authDomain: cleanEnv(process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN),
  projectId: cleanEnv(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID),
  storageBucket: cleanEnv(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: cleanEnv(process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID),
  appId: cleanEnv(process.env.NEXT_PUBLIC_FIREBASE_APP_ID),
};

if (!firebaseConfig.apiKey && process.env.NODE_ENV !== "production") {
  console.warn(
    "[Firebase] Missing NEXT_PUBLIC_FIREBASE_API_KEY. Ensure your NEXT_PUBLIC_FIREBASE_* variables are set in .env.local (see .env.example)."
  );
}

const app = getApps().length
  ? getApp()
  : firebaseConfig.apiKey
    ? initializeApp(firebaseConfig)
    : null;

export default app;
