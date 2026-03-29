import { User } from "@/types";

const users: User[] = [
  { id: "1", name: "Super Admin", role: "superAdmin", active: true },
  { id: "2", name: "Main Admin", role: "centralAdmin", active: true },
  { id: "3", name: "Teacher", role: "teacher", active: true },
  { id: "4", name: "Student", role: "student", active: true }
];

export async function loginWithEnrollment(enrollment: string, name: string): Promise<User | null> {
  // simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return users.find((u) => u.id === enrollment && u.name === name) || null;
}