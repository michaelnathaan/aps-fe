"use client";
import { getUsers } from "@/lib/api/users";
import { User } from "@/lib/types";
import { logger } from "@/lib/utils/logger";
import { createContext, useContext, useEffect, useState } from "react";

const UsersContext = createContext<{
  users: User[];
  reload: () => Promise<void>;
  loading: boolean;
} | null>(null);

export function UsersProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    logger.log("Loading users...");
    setLoading(true);
    const res = await getUsers();
    setUsers(res);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <UsersContext.Provider value={{ users, reload: load, loading }}>
      {children}
    </UsersContext.Provider>
  );
}

export const useUsers = () => {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error("useUsers must be inside UsersProvider");
  return ctx;
};
