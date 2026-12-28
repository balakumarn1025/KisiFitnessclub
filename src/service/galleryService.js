import {
  collection, addDoc, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const COLLECTION = "gallery";

async function uploadToCloudinary(file, folder = "kisifit/gallery") {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary config missing. Check .env.local.");
  }
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);
  const res = await fetch("https://api.cloudinary.com/v1_1/" + cloudName + "/image/upload", {
    method: "POST", body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Cloudinary upload failed.");
  return { url: data.secure_url, publicId: data.public_id };
}

export async function uploadGalleryImage(file, alt = "") {
  const { url, publicId } = await uploadToCloudinary(file, "kisifit/gallery");
  const docRef = await addDoc(collection(db, COLLECTION), {
    url, publicId, alt, createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function deleteGalleryImage(id) {
  await deleteDoc(doc(db, COLLECTION, id));
}

export async function getGalleryImages() {
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
