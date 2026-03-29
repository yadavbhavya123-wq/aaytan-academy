// src/components/ProtectedRoute.tsx
import { Navigate, useLocation } from "react-router-dom";
import type { User, Role } from "../types";
import { ROLE_ROUTES } from "../constants/permissions";

interface Props {
  user: User | null;
  role?: Role | Role[];
  children: React.ReactNode;
}

export default function ProtectedRoute({ user, role, children }: Props) {
  const location = useLocation();

  // Not logged in
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Prevent logged-in user from accessing login page
  if (location.pathname === "/") {
    const defaultRoute = ROLE_ROUTES[user.role]?.[0] ?? "/";
    return <Navigate to={defaultRoute} replace />;
  }

  // Role restriction
  if (role) {
    const allowedRoles = Array.isArray(role) ? role : [role];

    if (!allowedRoles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }
  }

  // Route restriction
  const allowedRoutes = ROLE_ROUTES[user.role] ?? [];

  const isAllowed = allowedRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  if (!isAllowed) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}