"use client";
import { getAllFacilities, getFacilities } from "@/lib/api/facilities";
import { Facility } from "@/lib/types";
import { logger } from "@/lib/utils/logger";
import { useEffect, useState, createContext, useContext } from "react";
import { useUser } from "./user-provider";
import { useAuth } from "@/lib/auth/jwt-auth-provider";

const FacilitesContext = createContext<{
  facilities: Facility[];
  reload: () => Promise<void>;
  loading: boolean;
} | null>(null);

export function FacilitiesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    logger.log("Loading facilities...");
    setLoading(true);

    if(user?.role === "admin" || user?.role === "super_admin") {
      const res = await getAllFacilities();
      setFacilities(res);
    } else {
      const res = await getFacilities();
      setFacilities(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <FacilitesContext.Provider value={{ facilities, reload: load, loading }}>
      {children}
    </FacilitesContext.Provider>
  );
}

export const useFacilities = () => {
  const ctx = useContext(FacilitesContext);
  if (!ctx) throw new Error("useFacilities must be inside FacilitiesProvider");
  return ctx;
};
