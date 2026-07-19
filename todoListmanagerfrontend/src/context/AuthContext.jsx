import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check /me

  // TODO 1: useEffect that runs once on mount, calls GET /me,
  // sets user if it succeeds, sets user to null if it fails (e.g. 401),
  // and sets loading to false either way (think: try/catch/finally)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/me")
        setUser(res.data)
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    checkAuth();
  }, [])
  // TODO 2: login(email, password) — calls POST /login,
  // sets user from response.data.user on success

  const login = async (email, password) => {
    try {
      const res = await api.post("/login", { email, password })
      setUser(res.data.user)
      return { success: true,user: res.data.user };

    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Login failed" };

    }
  }


  const logout =  () => {
  setUser(null);
};

  // TODO 3: logout() — we don't have a backend /logout route yet.
  // For now, just setUser(null) on the frontend. Flag this as a
  // temporary gap — the cookie itself won't actually be cleared
  // until we add a real /logout route later.

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};