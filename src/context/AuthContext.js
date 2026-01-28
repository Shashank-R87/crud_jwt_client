import { createContext, useState, useEffect, useContext } from "react";
import {jwtDecode} from "jwt-decode";
import axios from "axios";
import { setToken } from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (token) => {
    setToken(token);
    setUser(jwtDecode(token));
  };

  const logout = async () => {
    await axios.post("https://crud-jwt-api.onrender.com/auth/logout", {}, { withCredentials: true });
    setUser(null);
    setToken(null);
  };

  useEffect(() => {
    const refresh = async () => {
      try {
        const res = await axios.post("https://crud-jwt-api.onrender.com/auth/refresh", {}, { withCredentials: true });
        login(res.data.accessToken);
      } catch {}
    };
    refresh();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
