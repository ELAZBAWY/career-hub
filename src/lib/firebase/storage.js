import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

import app from "./config";

const storage = app ? getStorage(app) : null;

export const uploadResume = async (uid, file) => {
  const fileRef = ref(storage, `users/${uid}/resume/${file.name}`);

  await uploadBytes(fileRef, file);

  const downloadURL = await getDownloadURL(fileRef);

  return downloadURL;
};

export default storage;
