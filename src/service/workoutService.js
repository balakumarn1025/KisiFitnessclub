import {
  collection, doc, addDoc, updateDoc, deleteDoc, getDocs, getDoc,
  query, where, orderBy, serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const COLLECTION = "workouts";

export async function getWorkoutsForMember(memberId) {
  const q = query(
    collection(db, COLLECTION),
    where("memberId", "==", memberId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getWorkoutsByTrainer(trainerId) {
  const q = query(
    collection(db, COLLECTION),
    where("trainerId", "==", trainerId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createWorkout(data) {
  const docRef = await addDoc(collection(db, COLLECTION), {
    memberId: data.memberId,
    trainerId: data.trainerId,
    title: data.title,
    exercises: data.exercises || [],
    notes: data.notes || "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateWorkout(id, data) {
  await updateDoc(doc(db, COLLECTION, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteWorkout(id) {
  await deleteDoc(doc(db, COLLECTION, id));
}