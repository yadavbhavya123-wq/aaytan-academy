// src/constants/permissions.ts
import type { Role } from "../types";

export const ROLE_ROUTES: Record<Role, string[]> = {
  superAdmin: [
    "/super-admin",
    "/central-admin",
  ],

  centralAdmin: [
    "/central-admin",
    "/central-admin/timetable",
    "/central-admin/notifications",
    "/central-admin/papers",
    "/central-admin/attendance",
    "/central-admin/applications",
    "/central-admin/add-user",
  ],

  teacher: [
    "/teacher",
    "/teacher/timetable",
    "/teacher/classes",
    "/teacher/notifications",
    "/teacher/logs",
    "/teacher/assignments",
    "/teacher/material",
    "/teacher/attendance",
  ],

  student: [
    "/student",
    "/student/timetable",
    "/student/notifications",
    "/student/logs",
    "/student/assignments",
    "/student/applications",
    "/student/material",
    "/student/fees",
  ],
};