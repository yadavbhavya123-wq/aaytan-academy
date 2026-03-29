// src/types/index.ts

export type Role = "student" | "teacher" | "centraladmin" | "superadmin";

export interface User {
  id: string;
  name: string;
  role: Role;
  standard?: string;
  board?: string;
  batch?: string;
}

export interface Notification {
  id?: string; // ✅ MUST be optional (Firestore doesn't store id)
  title: string;
  message: string;
  senderId?: string;
  targetRole?: Role;
  targetUserId?: string;
  targetBatchId?: string;
  type?: string;
  createdAt?: string; // stored as string in Firebase
}

export type Attendance = {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: "Present" | "Absent";
};