"use client";
import { createContext, useContext } from "react";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { User } from "@/lib/types";
import { ReactNode, useEffect, useState } from "react";
import { logger } from "@/lib/utils/logger";

const UserContext = createContext<{ user: User | null } | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const { token, authenticated, user: authUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const userId = (authUser as any)?.userId;

  useEffect(() => {
    logger.log("UserProvider check:", {
      authenticated,
      authUser,
      authUserId: authUser?.userId,
      token,
    });

    if (!authenticated || !userId || !token) {
      logger.log("UserProvider skip fetch:", {
        authenticated,
        userId: userId,
        hasToken: !!token,
      });

      setUser(null);
      return;
    }

    logger.log("UserProvider fetching:", userId);

    const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}`;

    fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => {
        logger.log("fetch status:", r.status);
        return r.json();
      })
      .then((data) => {
        logger.log("fetch data:", data);
        setUser(data);
      });
  }, [authenticated, authUser?.userId, token]);

  return (
    <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
}
