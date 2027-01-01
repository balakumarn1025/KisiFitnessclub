import {
  collection, doc, addDoc, updateDoc, getDocs,
  query, orderBy, serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const COLLECTION = "enquiries";

export async function createEnquiry(data) {
  const docRef = await addDoc(collection(db, "enquiries"), {
    name: data.name || "",
    email: data.email || "",
    phone: data.phone || "",
    plan: data.plan || "",
    message: data.message || "",
    status: "new",
    notificationsProcessed: false,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}
export async function getEnquiries() {
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateEnquiryStatus(id, status) {
  await updateDoc(doc(db, COLLECTION, id), { status });
}