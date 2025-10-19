import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Redirect } from "wouter";
import YachtingHome from "./YachtingHome";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();

  // Redirect logged-in users to feed (which now shows profile directory)
  if (isAuthenticated && user) {
    return <Redirect to="/feed" />;
  }

  // Show public profile directory for non-logged in users
  return <YachtingHome />;
}
