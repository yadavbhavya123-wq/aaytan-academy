/* ===== ROLES ===== */
export type Role =
  | "student"
  | "teacher"
  | "centralAdmin"
  | "superAdmin";

/* ===== USER ===== */
export interface User {
  id: string;
  name: string;
  role: Role;
  standard?: string;
  board?: string;
  enrollment?: string;
}

/* ===== APPLICATION ===== */
export interface Application {
  id: string;
  studentId: string;
  name: string;
  type: "Leave" | "Meeting" | "Other";
  reason: string;
  from: string;
  to: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt?: string;
}

/* ===== NOTIFICATION ===== */
export interface Notification {
  id: string;
  title: string;
  message: string;
  senderId?: string;
  targetRole?: Role;
  targetUserId?: string;
  targetBatchId?: string;
  type?: string;
  createdAt?: string;
}

/* ================= FEES ================= */

// Firestore shape (NO id)
export interface FeeDoc {
  studentId: string;
  name: string;
  standard?: string;
  board?: string;
  amount: number;
  paid: number;
  due: number;
  status: "Paid" | "Partial" | "Unpaid";
  lastPaidOn?: string;
  createdAt?: string;
}

// App-level model (WITH id)
export interface Fee extends FeeDoc {
  id: string;
}