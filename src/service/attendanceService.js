import {
  collection, addDoc, getDocs, query, where, orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const COLLECTION = "attendance";

export async function checkInMember(memberId, markedBy) {
  const docRef = await addDoc(collection(db, COLLECTION), {
    memberId,
    checkInAt: serverTimestamp(),
    dateKey: new Date().toISOString().slice(0, 10), // YYYY-MM-DD for fast queries
    markedBy: markedBy || "",
  });
  return docRef.id;
}

export async function getAttendanceForDate(dateKey) {
  const q = query(collection(db, COLLECTION), where("dateKey", "==", dateKey));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getAttendanceForMember(memberId) {
  const q = query(
    collection(db, COLLECTION),
    where("memberId", "==", memberId),
    orderBy("checkInAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Returns count per day for the last N days (for charts). */
export async function getAttendanceLastNDays(n = 7) {
  const results = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const records = await getAttendanceForDate(key);
    results.push({
      date: key,
      label: d.toLocaleDateString("en-IN", { weekday: "short" }),
      count: records.length,
    });
  }
  return results;
}