// Replit Auth integration - App setup
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import YachtingHome from "@/pages/YachtingHome";
import Exclusive from "@/pages/Exclusive";
import ProfileDetail from "@/pages/ProfileDetail";
import Verify from "@/pages/Verify";
import Admin from "@/pages/Admin";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminModeration from "@/pages/AdminModeration";
import AdminUsers from "@/pages/AdminUsers";
import AdminSettings from "@/pages/AdminSettings";
import Reviews from "@/pages/Reviews";
import Favorites from "@/pages/Favorites";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Contact from "@/pages/Contact";
import UserFeed from "@/pages/UserFeed";
import CreatorDashboard from "@/pages/CreatorDashboard";
import CreatorSignup from "@/pages/CreatorSignup";
import Settings from "@/pages/Settings";
import ProfileDashboard from "@/pages/ProfileDashboard";
import Messages from "@/pages/Messages";
import AccountSettings from "@/pages/AccountSettings";
import Wallet from "@/pages/Wallet";
import Support from "@/pages/Support";
import Privacy from "@/pages/Privacy";
import Payment from "@/pages/Payment";
import BottomNav from "@/components/BottomNav";

function Router() {
  return (
    <Switch>
      {/* Public routes - accessible to everyone */}
      <Route path="/" component={HomePage} />
      <Route path="/browse" component={UserFeed} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/contact" component={Contact} />
      <Route path="/profile/:id" component={ProfileDetail} />
      
      {/* Protected routes - require authentication/verification */}
      <Route path="/exclusive" component={Exclusive} />
      <Route path="/verify" component={Verify} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/moderation" component={AdminModeration} />
      <Route path="/admin/users" component={AdminUsers} />
      <Route path="/admin/settings" component={AdminSettings} />
      <Route path="/admin/creator-applications" component={Admin} />
      <Route path="/reviews" component={Reviews} />
      <Route path="/favorites" component={Favorites} />
      <Route path="/feed" component={YachtingHome} />
      <Route path="/creator/dashboard" component={CreatorDashboard} />
      <Route path="/creator/signup" component={CreatorSignup} />
      <Route path="/settings" component={Settings} />
      <Route path="/account" component={AccountSettings} />
      <Route path="/wallet" component={Wallet} />
      <Route path="/payment" component={Payment} />
      <Route path="/support" component={Support} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Privacy} />
      <Route path="/profile" component={ProfileDashboard} />
      <Route path="/messages" component={Messages} />
      
      {/* 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <BottomNav />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
