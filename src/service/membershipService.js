import {
  addDoc, collection, doc, serverTimestamp, updateDoc,
} from "firebase/firestore";
import { membershipPlans } from "@/config/membershipPlans";
import { db } from "@/lib/firebase";

const COLLECTION = "memberships";

function getPlan(planId) {
  const plan = membershipPlans.find((item) => item.id === planId);
  if (!plan) throw new Error("Unknown membership plan.");
  return plan;
}

function calculateExpiry(days) {
  const expiry = new Date();
  expiry.setUTCDate(expiry.getUTCDate() + days);
  return expiry.toISOString().slice(0, 10);
}

export async function assignMembership(memberId, planId, assignedBy) {
  const plan = getPlan(planId);
  const membership = {
    memberId,
    planId,
    startDate: new Date().toISOString().slice(0, 10),
    expiryDate: calculateExpiry(plan.durationDays),
    assignedBy: assignedBy || "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const result = await addDoc(collection(db, COLLECTION), membership);
  return result.id;
}

export async function renewMembership(membershipId, planId) {
  const plan = getPlan(planId);
  await updateDoc(doc(db, COLLECTION, membershipId), {
    planId,
    expiryDate: calculateExpiry(plan.durationDays),
    updatedAt: serverTimestamp(),
  });
}
