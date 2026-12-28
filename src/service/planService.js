
import {
  collection, doc, setDoc, updateDoc, getDoc, getDocs, serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { membershipPlans as defaultPlans } from "@/config/membershipPlans";

const COLLECTION = "plans";

export async function seedDefaultPlans() {
  await Promise.all(
    defaultPlans.map((plan, index) =>
      setDoc(doc(db, COLLECTION, plan.id), {
        name: plan.name,
        durationLabel: plan.durationLabel,
        durationDays: plan.durationDays,
        priceDisplay: plan.priceDisplay,
        priceNote: plan.priceNote || "",
        originalPrice: plan.originalPrice || "",
        discountLabel: plan.discountLabel || "",
        popular: plan.popular || false,
        features: plan.features || [],
        order: index + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    )
  );
}

export async function updatePlan(planId, data) {
  await updateDoc(doc(db, COLLECTION, planId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function getPlanById(planId) {
  const snap = await getDoc(doc(db, COLLECTION, planId));
  if (snap.exists()) return { id: snap.id, ...snap.data() };
  return defaultPlans.find((p) => p.id === planId) || null;
}

export async function getPlans() {
  const snap = await getDocs(collection(db, COLLECTION));
  const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  list.sort((a, b) => (a.order || 0) - (b.order || 0));
  return list;
}
