import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { Loader2 } from "lucide-react";

export default function RouteProtect({ children, requiredRole }) {
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAuthAndRole = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setIsAuthorized(false);
        setLoading(false);
        return;
      }

      if (requiredRole) {
        const { data, error } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .maybeSingle();

        if (!error && data) {
          const hasAccess = Array.isArray(requiredRole)
            ? requiredRole.includes(data.role)
            : data.role === requiredRole;

          setIsAuthorized(hasAccess);
        } else {
          setIsAuthorized(false);
        }
      } else {
        setIsAuthorized(true);
      }

      setLoading(false);
    };

    checkAuthAndRole();
  }, [requiredRole]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFBF4] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#8B4513] mb-4" />
        <p className="text-[#1A0F08]/60 font-medium">
          Se verifică permisiunile...
        </p>
      </div>
    );
  }

  if (!isAuthorized) {
    return <Navigate to="/autentificare" replace />;
  }

  return children;
}
