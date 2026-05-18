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

export default function LandingPage() {
  const { initialized, authenticated } = useAuth();
  const router = useRouter();
  const { facilities } = useFacilities();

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
      <section className="max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/assets/psny.jpeg"
              alt="Permata Senayan Apartment"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            PERMATA SENAYAN APARTMENT
            <span className="block text-muted-foreground">
              Reserve. Relax. Repeat.{/* smart. luxury. freedom */}
            </span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            From gym sessions to meeting rooms and swimming pools — reserve what
            you need, when you need it. No calls, no delays, fully digital
            booking.
          </p>
          <div className="mt-6 flex gap-3">
            <Button
              className="rounded-2xl px-6 cursor-pointer"
              onClick={() => router.push("/facilities")}
            >
              Get Started
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl px-6 cursor-pointer"
              onClick={() => {
                if (authenticated) {
                  router.push("/bookings");
                } else {
                  router.push("/login");
                }
              }}
            >
              View Bookings
            </Button>
          </div>
        </motion.div>

        {/* <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-4"
        >
          {facilities.slice(0, 4).map((f) => (
            <Card
              key={f.id}
              className="rounded-2xl shadow-sm cursor-pointer hover:shadow-lg hover:bg-muted/50 transition-shadow"
              onClick={() => router.push(`/facilities/${f.id}`)}
            >
              <CardContent className="p-6">
                <div className="text-xl font-semibold">{f.name}</div>
                <div className="text-sm text-slate-500 mt-1">
                  Available for booking
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div> */}
      </section>

      <section>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          {/* V1 */}
          {facilities.map((f) => (
            <Card
              key={f.id}
              className="rounded-2xl shadow-sm cursor-pointer hover:shadow-lg hover:bg-muted/50 transition-shadow py-0"
              onClick={() => router.push(`/facilities/${f.id}`)}
            >
              <CardContent className="flex items-center justify-between pl-0 pr-6">
                <div className="flex items-center gap-4">
                  <div className="w-120 h-80 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                    <img
                      crossOrigin="anonymous"
                      src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/facilities/${f.id}.webp`}
                      alt={f.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <div className="text-xl font-semibold">{f.name}</div>
                    <div className="text-sm text-slate-500 mt-1">
                      Available for booking
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation(); // important
                    router.push(`/facilities/${f.id}`);
                  }}
                  className="px-4 py-2 rounded-lg bg-primary text-white hover:opacity-90 transition cursor-pointer"
                >
                  Check Availability
                </button>
              </CardContent>
            </Card>
          ))}

          {/* V2 */}
          {/* {facilities.map((f) => (
            <Card
              key={f.id}
              className="py-0 rounded-2xl shadow-sm cursor-pointer hover:shadow-lg hover:bg-muted/50 transition-shadow overflow-hidden"
              onClick={() => router.push(`/facilities/${f.id}`)}
            >
              <CardContent className="p-0 flex flex-col">
                <div className="w-full h-48 bg-muted overflow-hidden">
                  <img
                    crossOrigin="anonymous"
                    src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/facilities/${f.id}.webp`}
                    alt={f.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4 flex flex-col gap-2">

                  <div className="text-lg text-center font-semibold">{f.name}</div>

                  <div className="text-sm text-center text-slate-500">
                    Available for booking
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/facilities/${f.id}`);
                    }}
                    className="mt-3 px-4 py-2 rounded-lg bg-primary text-white hover:opacity-90 transition"
                  >
                    Check Availability
                  </button>
                </div>
              </CardContent>
            </Card>
          ))} */}
        </motion.div>
      </section>
      {/* Features */}
      {/* <section className="bg-muted/40 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Everything You Need
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="rounded-2xl">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg">Easy Booking</h3>
                <p className="text-slate-600 mt-2">
                  Select facility, choose date, and confirm instantly.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg">User Management</h3>
                <p className="text-slate-600 mt-2">
                  Each resident has their own booking history.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg">Facility Tracking</h3>
                <p className="text-slate-600 mt-2">
                  Manage availability of shared apartment facilities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section> */}

      {/* CTA */}
      {/* <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Start Booking Today</h2>
          <p className="text-muted-foreground mt-3">
            Simplify apartment facility reservations for residents.
          </p>
          <Button
            className="mt-6 rounded-2xl px-8 py-6 text-lg"
            onClick={() => router.push("/facilities")}
          >
            Browse Facilities
          </Button>
        </div>
      </section> */}
    </div>
  );
}
