// src/services/firewave.ts
import { db, storage } from "./firebase";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// ------------------------
// User Login by Enrollment + Name
// ------------------------
export const loginUser = async (enrollment: string, fullName: string) => {
  const docRef = doc(db, "users", enrollment.trim());
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) throw new Error("Invalid credentials or account not found");

  const data: any = docSnap.data();
  if (!data.active) throw new Error("Access Suspended. Contact Administration.");

  if ((data.name || "").toLowerCase() !== fullName.trim().toLowerCase())
    throw new Error("Name mismatch. Please verify spelling.");

  return {
    id: enrollment.trim(),
    name: data.name,
    role: data.role,
    centerId: data.centerId || "Main",
    standard: data.standard || "General"
  };
};

// ------------------------
// Payment (QR / Manual)
// ------------------------
export const createPayment = async (
  userId: string,
  studentName: string,
  amount: number,
  method: "UPI" | "Cash" | "Cheque",
  addedByAdmin: boolean = false
) => {
  const paymentRef = collection(db, "payments");
  const paymentDoc = await addDoc(paymentRef, {
    userId,
    studentName,
    amount,
    method,
    timestamp: serverTimestamp(),
    status: "completed",
    addedByAdmin
  });

  // return document id to generate receipt
  return paymentDoc.id;
};

export const getPaymentReceiptUrl = async (paymentId: string) => {
  // In real app, we can generate PDF/receipt from this payment id
  return `/receipt/${paymentId}`; // placeholder, you can implement PDF generation
};

// ------------------------
// Study Material Upload (Role & Standard-based)
// ------------------------
export const uploadStudyMaterial = async (
  file: File,
  standard: string,
  uploadedBy: string
) => {
  const fileRef = ref(storage, `study-materials/${standard}/${file.name}`);
  await uploadBytes(fileRef, file);
  const url = await getDownloadURL(fileRef);

  await addDoc(collection(db, "study-materials"), {
    url,
    standard,
    uploadedBy,
    timestamp: serverTimestamp()
  });

  return url;
};

// Fetch study materials by standard
export const getStudyMaterials = async (standard: string) => {
  const q = query(collection(db, "study-materials"), where("standard", "==", standard));
  const snap = await getDocs(q);
  return snap.docs.map(doc => doc.data());
};

// ------------------------
// Weekly Timetable Upload (Admin only)
// ------------------------
export const uploadWeeklyTimetable = async (file: File, uploadedBy: string) => {
  const fileRef = ref(storage, `weekly-timetable/${file.name}`);
  await uploadBytes(fileRef, file);
  const url = await getDownloadURL(fileRef);

  await addDoc(collection(db, "weekly-timetables"), {
    url,
    uploadedBy,
    timestamp: serverTimestamp()
  });

  return url;
};

// Fetch all timetables
export const getWeeklyTimetables = async () => {
  const snap = await getDocs(collection(db, "weekly-timetables"));
  return snap.docs.map(doc => doc.data());
};

// ------------------------
// Broadcast System (Floating/Scrolling Text)
// ------------------------
export const broadcastMessage = async (message: string, postedBy: string) => {
  await addDoc(collection(db, "broadcasts"), {
    message,
    postedBy,
    timestamp: serverTimestamp()
  });
};

// Subscribe to broadcasts in real-time
// Use snapshot listener in React component for live updates
export const subscribeToBroadcasts = (callback: (msgs: any[]) => void) => {
  const q = collection(db, "broadcasts");
  return db.onSnapshot(q, (snap) => {
    const messages = snap.docs.map(doc => doc.data());
    callback(messages);
  });
};