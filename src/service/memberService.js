import {
  collection,
  doc,
  addDoc,
  updateDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const COLLECTION = "members";

async function uploadToCloudinary(file, folder = "kisifit/members") {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary config missing. Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to .env.local and restart."
    );
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || "Cloudinary upload failed.");
  }
  return { url: data.secure_url, publicId: data.public_id };
}

export async function uploadMemberPhoto(file) {
  return uploadToCloudinary(file, "kisifit/members");
}

export async function getMembers() {
  const q = query(collection(db, COLLECTION), orderBy("joinedAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getMember(id) {
  const snap = await getDoc(doc(db, COLLECTION, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function getMembersByTrainer(trainerId) {
  const q = query(
    collection(db, COLLECTION),
    where("trainerId", "==", trainerId)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createMember(data) {
  const docRef = await addDoc(collection(db, COLLECTION), {
    name: data.name || "",
    email: data.email || "",
    trainerId: data.trainerId || "",
    phone: data.phone || "",
    dob: data.dob || "",
    gender: data.gender || "",
    heightCm: data.heightCm ?? null,
    weightKg: data.weightKg ?? null,
    goal: data.goal || "",
    photoUrl: data.photoUrl || "",
    photoPublicId: data.photoPublicId || "",
    joinedAt: serverTimestamp(),
    status: "active",
  });
  return docRef.id;
}

export async function updateMember(id, data) {
  await updateDoc(doc(db, COLLECTION, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deactivateMember(id) {
  await updateDoc(doc(db, COLLECTION, id), {
    status: "inactive",
    updatedAt: serverTimestamp(),
  });
}
