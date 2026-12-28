import {
  collection, doc, addDoc, updateDoc,
  getDocs, getDoc, query, where, orderBy, serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { trainers as seedData } from "@/config/trainers";

const COLLECTION = "trainers";

async function uploadToCloudinary(file, folder = "kisifit/trainers") {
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
    "https://api.cloudinary.com/v1_1/" + cloudName + "/image/upload",
    { method: "POST", body: formData }
  );

  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || "Cloudinary upload failed.");
  return { url: data.secure_url, publicId: data.public_id };
}

export async function getTrainers() {
  const q = query(
    collection(db, COLLECTION),
    where("active", "==", true),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getAllTrainersIncludingInactive() {
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getTrainer(id) {
  const snap = await getDoc(doc(db, COLLECTION, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function createTrainer(data, photoFile) {
  let photoUrl = "";
  let photoPublicId = "";

  if (photoFile) {
    const uploaded = await uploadToCloudinary(photoFile);
    photoUrl = uploaded.url;
    photoPublicId = uploaded.publicId;
  }

  const docRef = await addDoc(collection(db, COLLECTION), {
    name: data.name,
    role: data.role,
    email: data.email || "",
    phone: data.phone || "",
    experience: data.experience || "",
    bio: data.bio || "",
    specializations: data.specializations || [],
    certifications: data.certifications || [],
    photoUrl,
    photoPublicId,
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function updateTrainer(id, data, newPhotoFile) {
  const updates = {
    name: data.name,
    role: data.role,
    email: data.email || "",
    phone: data.phone || "",
    experience: data.experience || "",
    bio: data.bio || "",
    specializations: data.specializations || [],
    certifications: data.certifications || [],
    updatedAt: serverTimestamp(),
  };

  if (newPhotoFile) {
    const uploaded = await uploadToCloudinary(newPhotoFile);
    updates.photoUrl = uploaded.url;
    updates.photoPublicId = uploaded.publicId;
  }

  await updateDoc(doc(db, COLLECTION, id), updates);
}

export async function deleteTrainer(id) {
  await updateDoc(doc(db, COLLECTION, id), {
    active: false,
    updatedAt: serverTimestamp(),
  });
}

export async function seedDemoTrainers() {
  const results = [];
  for (const t of seedData) {
    const docRef = await addDoc(collection(db, COLLECTION), {
      name: t.name,
      role: t.role,
      email: t.email || "",
      phone: t.phone || "",
      experience: t.experience || "",
      bio: t.bio || "",
      specializations: t.specializations || [],
      certifications: t.certifications || [],
      photoUrl: t.image || "",
      photoPublicId: "",
      active: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    results.push(docRef.id);
  }
  return results;
}
