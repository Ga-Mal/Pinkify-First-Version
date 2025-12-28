import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getUserSession } from "../utils/getUserSession";

export default function AdminRoute({ children, role }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const session = await getUserSession();
      setUser(session);
      setLoading(false);
    };
    checkAuth();
  }, []);

  if (loading) return null; // أو Loader

  if (!user) return <Navigate to="/login" replace />;

  if (role && user.role !== role) return <Navigate to="/" replace />;

  return children;
}
