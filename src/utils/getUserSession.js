export function getUserSession() {
  const token = localStorage.getItem("user_session");
  if (!token) return null;

  try {
    const session = JSON.parse(token);
    if (!session.role) return null;

    return {
      ...session,
      name: session.name || session.email || "User",
    };
  } catch {
    return null;
  }
}
