"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { getToken, setToken, removeToken, login, logout } from "./jwt-auth";
import { User } from "../types";
import { logger } from "../utils/logger";

interface AuthContextType {
  initialized: boolean;
  authenticated: boolean;
  token: string | null;
  user: User | null;
  login: () => void;
  logout: () => void;
  setAuth: (token: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function JwtAuthProvider({ children }: { children: ReactNode }) {
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [token, setTokenState] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = getToken();
    logger.log(
      "\x1b[33m[JwtAuthProvider] stored token:",
      stored ? "exists" : "none",
      "\x1b[0m",
    );
    if (stored) {
      try {
        const payload = decodeJwt(stored);
        printPayload(payload);
        if (payload.exp * 1000 > Date.now()) {
          setTokenState(stored);
          setAuthenticated(true);
          setUser(payload);
          
        } else {
          removeToken();
          
        }
      } catch {
        removeToken();
        logger.log("\x1b[33m[JwtAuthProvider] invalid token, removed\x1b[0m");
      }
    }
    setInitialized(true);
    logger.log("\x1b[33m[JwtAuthProvider] initialized: true\x1b[0m");
  }, []);

  const setAuth = useCallback((token: string) => {
    logger.log("[setAuth] saving token:", token);
    
    const payload = decodeJwt(token);
    printPayload(payload);
    
    setUser(payload);
    
    setToken(token);
    setTokenState(token);
    setAuthenticated(true);
  }, []);

  const handleLogout = useCallback(() => {
    removeToken();
    setTokenState(null);
    setAuthenticated(false);
    window.location.href = "/login";
  }, []);

  const value = useMemo(
    () => ({
      initialized,
      authenticated,
      token,
      user,
      login,
      logout: handleLogout,
      setAuth,
    }),
    [initialized, authenticated, token, handleLogout, setAuth],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within JwtAuthProvider");
  return context;
}

function printPayload(payload: any) {
    // const payload = JSON.parse(atob(token.split(".")[1]));
    logger.log(
          "\x1b[33m[JwtAuthProvider] token payload:",
          payload,
          "\x1b[0m",
        );
        logger.log(
          "\x1b[33m[JwtAuthProvider] token expires:",
          new Date(payload.exp * 1000).toLocaleString(),
          "\x1b[0m",
        );
        logger.log(
          "\x1b[33m[JwtAuthProvider] token expired:",
          payload.exp * 1000 <= Date.now(),
          "\x1b[0m",
        );
        if (payload.exp * 1000 > Date.now()) {
          
          logger.log("\x1b[33m[JwtAuthProvider] authenticated: true\x1b[0m");
        } else {
          removeToken();
          logger.log(
            "\x1b[33m[JwtAuthProvider] token expired, removed\x1b[0m",
          );
        }
}

function decodeJwt(token: string) {
  const base64 = token.split(".")[1]
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  return JSON.parse(atob(base64));
}