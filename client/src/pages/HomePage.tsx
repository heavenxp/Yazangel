import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Redirect } from "wouter";
import YachtingHome from "./YachtingHome";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();

  // Redirect logged-in users to feed
  if (isAuthenticated && user) {
    return <Redirect to="/feed" />;
  }

  // Show public browse page for non-logged in users
  return <YachtingHome />;
}
