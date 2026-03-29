import { Timestamp } from "firebase/firestore";

/* ================= ROLE ================= */

export type Role =
  | "student"
  | "teacher"
  | "centralAdmin"
  | "superAdmin";

/* ================= USER ================= */

export interface User {
  /** Firebase auth uid (may not exist for manually created users) */
  uid?: string;

  /** Enrollment / Firestore id */
  id: string;

  name: string;
  role: Role;

  standard?: string | null;
  board?: string | null;
  batch?: string | null;

  active?: boolean;
}

/* ================= ATTENDANCE ================= */

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: "Present" | "Absent";
}

/* ================= FEES ================= */

export interface Fee {
  id: string;
  studentId: string;
  name: string;

  amount: number;
  paid: number;
  due: number;

  status: "Paid" | "Partial" | "Pending" | "Unpaid";
  lastPaidOn?: string | null;
}

/* ================= NOTIFICATIONS ================= */

export interface Notification {
  id: string;

  title: string;
  message: string;
  type?: string;

  senderId?: string;

  targetRole?: Role | null;
  targetUserId?: string | null;
  targetBatchId?: string | null;

  createdAt?: Timestamp | null;
}

/* ================= ASSIGNMENTS ================= */

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
}

/* ================= APPLICATIONS ================= */

export interface Application {
  id: string;
  studentId: string;
  name: string;
  type: "Leave" | "Meeting" | "Other";
  reason: string;
  from: string;
  to: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt?: Timestamp | null;
}

/* ================= TEACHING LOG ================= */

export interface TeachingLog {
  id: string;
  teacherName: string;
  subject: string;
  date: string;
  notes?: string;
}

/* ================= PARTICLES (Login Animation) ================= */

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}