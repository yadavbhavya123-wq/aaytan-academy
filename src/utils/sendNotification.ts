import { addDoc, collection } from "firebase/firestore";
import { db } from "../services/firebase";

interface SendNotificationProps {
  title: string;
  message: string;
  senderId: string;
  targetRole?: string;
  targetUserId?: string;
  targetBatchId?: string;
  type?: string;
}

export async function sendNotification(data: SendNotificationProps) {
  await addDoc(collection(db, "notifications"), {
    ...data,
    createdAt: new Date().toISOString(), // ✅ STRING
  });
}