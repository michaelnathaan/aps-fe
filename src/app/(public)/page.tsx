"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// import { useKeycloak } from "@/lib/auth/keycloak-provider";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { motion } from "framer-motion";
import { useFacilities } from "@/components/providers/facilities-provider";
import FacilityCard from "@/components/facilities/facility-card";
import FacilityCardSkeleton from "@/components/facilities/facility-skeleton";

export default function LandingPage() {
  const { initialized, authenticated } = useAuth();
  const router = useRouter();
  const { facilities, loading } = useFacilities();

  useEffect(() => {
    // Auto redirect to dashboard if authenticated (or auth bypassed)
    // if (initialized && authenticated) {
    // 	router.push("/dashboard");
    // }
  }, [initialized, authenticated, router]);

  // Show loading only briefly while checking auth
  // if (!initialized) {
  // 	return (
  // 		<div className="flex min-h-screen items-center justify-center">
  // 			<div className="flex flex-col items-center gap-4">
  // 				<div
  // 					className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"
  // 					role="status"
  // 					aria-label="Loading"
  // 				/>
  // 				<p className="text-muted-foreground">Loading...</p>
  // 			</div>
  // 		</div>
  // 	);
  // }

  // Redirecting state
  // if (authenticated) {
  // 	return (
  // 		<div className="flex min-h-screen items-center justify-center">
  // 			<div className="flex flex-col items-center gap-4">
  // 				<div
  // 					className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"
  // 					role="status"
  // 					aria-label="Redirecting"
  // 				/>
  // 				<p className="text-muted-foreground">Redirecting to dashboard...</p>
  // 			</div>
  // 		</div>
  // 	);
  // }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background text-foreground">
      {/* Hero */}
      <section className="w-full mx-auto">
        <div className="relative overflow-hidden min-h-[500px] flex items-center">
          {/* Background Image */}
          <img
            src="assets/psny.jpeg"
            alt="Permata Senayan Apartment"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/55" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 px-8 md:px-14 py-16 max-w-2xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              PERMATA SENAYAN APARTMENT
              <span className="block text-white/70 mt-2">
                Reserve. Relax. Repeat.
              </span>
            </h1>

            <p className="mt-6 text-lg text-white/80 leading-relaxed">
              From gym sessions to meeting rooms and swimming pools — reserve
              what you need, when you need it. No calls, no delays, fully
              digital booking.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                className="rounded-sm px-6 cursor-pointer"
                onClick={() => {
                  document
                    .getElementById("facilities")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View Facilities
              </Button>

              {/* <Button
                variant="outline"
                className="rounded-2xl px-6 cursor-pointer border-white/30 bg-white/10 text-white hover:bg-white hover:text-black"
                onClick={() => {
                  if (authenticated) {
                    router.push("/bookings");
                  } else {
                    router.push("/login");
                  }
                }}
              >
                View Bookings
              </Button> */}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="w-full py-10">
        <div className="max-w-5xl mx-auto px-6">
          {/* LOKASI TITLE */}
          {/* <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-center mb-3 pb-10 uppercase">
            Location
          </h1> */}

          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <div className="p-8 flex flex-col justify-center">
              <div>
                <h2 className="text-3xl font-bold leading-tight">
                  Strategically Located in Central Jakarta
                </h2>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Permata Senayan Apartment offers convenient access to
                  transportation, shopping, sports facilities, and public areas
                  around Senayan and Palmerah.
                </p>

                <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-base">🛍️</span>
                    <div>
                      <div className="font-medium text-foreground">
                        Pasar Palmerah
                      </div>
                      <div>~100m · ±1 menit jalan kaki</div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-base">📍</span>
                    <div>
                      <div className="font-medium text-foreground">
                        Stasiun Palmerah
                      </div>
                      <div>~300m · ±4 menit jalan kaki</div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-base">🚌</span>
                    <div>
                      <div className="font-medium text-foreground">
                        Halte Transjakarta
                      </div>
                      <div>~300m · ±4 menit jalan kaki</div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-base">🏢</span>
                    <div>
                      <div className="font-medium text-foreground">
                        Area Perkantoran Petamburan
                      </div>
                      <div>~1.5km · ±20 menit jalan kaki</div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-base">🏟️</span>
                    <div>
                      <div className="font-medium text-foreground">
                        Gelora Bung Karno
                      </div>
                      <div>~2km · ±30 menit jalan kaki</div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-sm min-h-[380px] group">
              <img
                src="assets/g-maps.png"
                alt="Permata Senayan Apartment Location"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 group-hover:bg-black/20 transition" />

              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-background/95 backdrop-blur p-4 shadow-lg">
                <div className="text-sm font-semibold">
                  Permata Senayan Apartment
                </div>

                <div className="mt-1 text-sm text-muted-foreground">
                  Jl. Palmerah Selatan No. Kav 20A-21, Gelora, Tanah Abang, Kota
                  Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10270
                </div>

                <Button
                  className="mt-4 w-full rounded-lg cursor-pointer"
                  onClick={() =>
                    window.open(
                      "https://maps.google.com/?q=Permata+Senayan+Apartment",
                      "_blank",
                    )
                  }
                >
                  Directions on Google Maps
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="facilities"
        className="w-full py-10 bg-muted/30 border-y scroll-mt-15"
      >
        {/* HEADER */}
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Facilities
          </h1>

          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Enjoy access to gyms, swimming pools, meeting rooms, and other
            shared facilities, all conveniently reservable through our digital
            booking system.
          </p>
        </div>

        {/* GRID */}
        <div className="max-w-6xl mx-auto px-6 mt-12 flex md:grid md:grid-cols-2 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pr-6 no-scrollbar">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <FacilityCardSkeleton key={i} />
              ))
            : facilities.map((f) => <FacilityCard key={f.id} facility={f} />)}
        </div>
      </section>

      <section className="w-full py-10 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          {/* TITLE */}
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Contact Us
          </h1>

          {/* DESC */}
          <p className="mt-4 text-white/70 leading-relaxed max-w-2xl mx-auto">
            Need help with reservations, facility availability, or apartment
            services? Reach out directly through WhatsApp and our team will
            assist you.
          </p>

          {/* WHATSAPP BUTTON */}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-green-500 hover:bg-green-600 px-5 py-3 text-white transition duration-300 shadow-lg hover:shadow-green-500/20"
          >
            {/* WHATSAPP ICON */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              className="w-8 h-8 fill-current"
            >
              <path d="M16.001 3C8.82 3 3 8.82 3 16c0 2.821.92 5.438 2.48 7.56L3 29l5.61-2.43A12.93 12.93 0 0 0 16.001 29C23.18 29 29 23.18 29 16S23.18 3 16.001 3zm0 23.5a10.4 10.4 0 0 1-5.3-1.45l-.38-.22-3.33 1.44.71-3.45-.25-.36A10.42 10.42 0 1 1 26.42 16 10.43 10.43 0 0 1 16 26.5zm5.72-7.84c-.31-.15-1.82-.9-2.1-1s-.48-.15-.68.15-.78 1-.96 1.2-.35.22-.66.07a8.52 8.52 0 0 1-2.5-1.54 9.38 9.38 0 0 1-1.73-2.15c-.18-.31 0-.48.13-.64.14-.14.31-.36.46-.54s.2-.31.31-.52a.57.57 0 0 0 0-.54c-.08-.15-.68-1.64-.93-2.25s-.5-.52-.68-.53h-.58a1.11 1.11 0 0 0-.81.38 3.39 3.39 0 0 0-1.06 2.5 5.9 5.9 0 0 0 1.23 3.14 13.45 13.45 0 0 0 5.16 4.56 17.7 17.7 0 0 0 1.72.64 4.15 4.15 0 0 0 1.9.12 3.1 3.1 0 0 0 2.03-1.43 2.52 2.52 0 0 0 .18-1.43c-.08-.12-.28-.2-.59-.35z" />
            </svg>

            <div className="flex flex-col text-left leading-tight">
              <span className="text-xs text-white/70">WhatsApp</span>

              <span className="font-medium tracking-wide">
                +62 812-3456-7890
              </span>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
