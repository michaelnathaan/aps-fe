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

export default function LandingPage() {
  const { initialized, authenticated, login } = useAuth();
  const router = useRouter();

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
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      

      <main className="flex-grow">
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col gap-8">
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary dark:bg-primary/20">
                  Premium Resident Portal
                </span>
                <h1 className="text-5xl font-black leading-tight tracking-tight lg:text-6xl">
                  Reserve Your Amenities{" "}
                  <span className="text-primary">with Ease</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
                  Experience luxury living with our seamless facility booking
                  system. Your next pool day or lounge evening is just a click
                  away with real-time availability.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button variant="default" className="flex h-14 min-w-[180px] items-center justify-center rounded-xl px-8 text-white font-bold hover:translate-y-[-2px] transition-all">
                  Explore Facilities
                </Button>
                <Button variant="outline" className="flex h-14 min-w-[180px] items-center justify-center rounded-xl border-2 border-slate-200 dark:border-slate-800 px-8 text-base font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-200 dark:border-slate-800 pt-8">
                <div className="flex -space-x-3">
                  <img
                    alt="User 1"
                    className="h-10 w-10 rounded-full border-2 border-white dark:border-background-dark"
                    data-alt="Female resident profile picture headshot"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA61qKzsqCPvAFHsc0xByix3gfvnQJa1DuiUunGxmgg5oCwIJiplD9IlTtf0Fgnad47CtSkIYzDlFDpG4HMQytEdP9jdMNifiyITR9qTxhjkdezFXR4Dd9UNwXiQojLwJEwrPa-ULb5HOgR3G1D7kncUKFbqJm8lEykA-i4VrPmw-BjSKweG5NBVlnj6PhVs5tjeK04kbhu2CLhcZ8stqvLZ2R6zHuDewRZIxpzBudn7GVZ2d7aBcqScBMA5aMc1ht8ZfqDDx0j-N8"
                  />
                  <img
                    alt="User 2"
                    className="h-10 w-10 rounded-full border-2 border-white dark:border-background-dark"
                    data-alt="Male resident profile picture headshot"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtwEKcMJ1mPrhsF-ESa4V_K-C0vC7QZmaejAz5A2C1awrt11sbIcfRVGUfjiBmrLuU9gVBL2300RBEXRwVMubvM4y-hq5PUeVWspp4tty_EjkLRBpc1d_cP4Th0EKP3AAmpCWWSra-cky5bYge19gasQ8HGX6Yz9wDZB8Czgn2AhSHqD8Q300xsQDWBl1pWsCFjSh7Q-5bRy_AL4ErbwDkq8tz6GkN2XTEz7kcqaiAD-T1cfvBqs-v1fibdSq-kC3l8ZTuDpLSsR4"
                  />
                  <img
                    alt="User 3"
                    className="h-10 w-10 rounded-full border-2 border-white dark:border-background-dark"
                    data-alt="Professional woman smiling profile picture"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUnB9aKMqlCmfT1AAj68iL5KZjT8LuB9NC5ub4A_Q1VxkE_u_2uVnt8PjMBCB-bciBv36vJPUfmtgulQoMkoLJQWtvrIbijw07w3psKl1toLd7USxCt5WlbtuE77xwO9i8VAmEHp2AlqNSpd4c87OhCUxIkkre36zy3mHWETefJCxAHQTi5h14B3AHQLntVM-atgIecdj_Kn7qufzYdk6ZxJJ6ceD5HKdBoOsfU-YiCGL-FXejvbf7DJ0M2mAfeN3UwDwfnAZPYgU"
                  />
                </div>
                <p className="text-sm font-medium text-slate-500">
                  Joined by 500+ residents this month
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-primary/20 blur-3xl lg:-inset-10"></div>
              <div className="relative h-[400px] w-full overflow-hidden rounded-3xl shadow-2xl lg:h-[600px]">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  data-alt="Luxury infinity pool at sunset overlooking city"
                ></div>
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 dark:bg-background-dark/90 p-4 backdrop-blur-md shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase text-primary">
                        Live Availability
                      </p>
                      <p className="text-sm font-bold">Rooftop Sky Lounge</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-green-500/20 px-3 py-1">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                      </span>
                      <span className="text-xs font-bold text-green-600">
                        Available Now
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900/50 py-24 transition-colors">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-black tracking-tight lg:text-4xl">
                Simplify Your Resident Experience
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                Everything you need to enjoy your apartment amenities to the
                fullest.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-8 shadow-sm transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-3xl">
                    bolt
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Instant Booking</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Book your favorite spots in seconds directly from your
                    phone. No more waiting or phone calls needed.
                  </p>
                </div>
              </div>

              <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-8 shadow-sm transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-3xl">
                    schedule
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Real-time Availability</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Check live schedules to see what's open and avoid the
                    crowds. Plan your day with confidence and ease.
                  </p>
                </div>
              </div>

              <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-8 shadow-sm transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-3xl">
                    settings
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Facility Management</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Easy management for staff to ensure all facilities are in
                    top condition and schedules are perfectly optimized.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-16 flex items-end justify-between">
              <div className="max-w-xl">
                <h2 className="text-3xl font-black tracking-tight lg:text-4xl">
                  What Our Residents Say
                </h2>
                <p className="mt-4 text-slate-600 dark:text-slate-400">
                  Join hundreds of satisfied residents who have transformed
                  their lifestyle with AptBooking.
                </p>
              </div>
              <div className="hidden md:flex gap-2">
                <button className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined">
                    chevron_left
                  </span>
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="flex flex-col gap-6 rounded-3xl bg-slate-50 dark:bg-slate-900/40 p-10 transition-transform hover:scale-[1.01]">
                <div className="flex gap-1 text-primary">
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                </div>
                <blockquote className="text-xl font-medium leading-relaxed italic">
                  "Booking the tennis court has never been easier. I love the
                  real-time updates and how I can see exactly when the gym is
                  less crowded. It's a game changer for our building!"
                </blockquote>
                <div className="flex items-center gap-4">
                  <img
                    alt="Sarah"
                    className="h-12 w-12 rounded-full object-cover"
                    data-alt="Portrait of Sarah Jenkins smiling"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCltxahl4CLmdiM7tbo8NbigIKL0EjebByaJ8t_tH2QqrByS2VW9Mx-alg-WM1aCHSvkyTtHKo-ibx0bUtvahx8XZ37kMLeoqCgywbrHDtTgZKJU1VaUzBSd6PIDaYqbxwd8S9gg1otnK12A6bhHHd-iC-ii4u0Pm1Iju_7UY6Frlk3Q3h5nTr51TjlPTo6sZoK3c7GsEGHrPL1U_e7ybyuewLiLgsk_McbKa51xPseGjRgmLAJ1uJM8kdco3m42UMLPxQvxziGhb8"
                  />
                  <div>
                    <p className="font-bold">Sarah Jenkins</p>
                    <p className="text-sm text-slate-500">
                      Resident since 2021
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 rounded-3xl bg-slate-50 dark:bg-slate-900/40 p-10 transition-transform hover:scale-[1.01]">
                <div className="flex gap-1 text-primary">
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                </div>
                <blockquote className="text-xl font-medium leading-relaxed italic">
                  "The interface is so clean and the blue theme is very calming.
                  I can book the rooftop lounge for my guests in under 30
                  seconds. Truly professional software."
                </blockquote>
                <div className="flex items-center gap-4">
                  <img
                    alt="Michael"
                    className="h-12 w-12 rounded-full object-cover"
                    data-alt="Portrait of Michael Chen headshot"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD14WT6W6_9jWspZ-q2looVbq7jqRVdAnDuBbQDAu3es0FgRIZGdaNe9KGo_5BXgn6QECPzVwbD4a7j4YCuyFzkQJJDZv14xkkNbeT9LAtmdbcu-eYBQFPpxcfW-CNMLxkfOksoCNA9gdCAOrj5pq3yrmwqm5e0agNbHpzXjWaC2OPvTzoPX6wzPI3wBI0LAmsxOS46fF0EMX0jKz0CkGK1e9VqkasauSP6hXCB390Y3gPJ3FVzH6ncBEUtYQyvVIzaiauKXlGq0cA"
                  />
                  <div>
                    <p className="font-bold">Michael Chen</p>
                    <p className="text-sm text-slate-500">
                      Resident since 2022
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="rounded-3xl bg-primary p-8 lg:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 -mt-20 -mr-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-64 w-64 rounded-full bg-black/10 blur-3xl"></div>
            <div className="relative z-10 grid gap-12 lg:grid-cols-2">
              <div className="text-white">
                <h2 className="text-4xl font-black">
                  Ready to elevate your resident experience?
                </h2>
                <p className="mt-6 text-lg text-primary-100 opacity-90 max-w-md">
                  Contact our team today for a custom demo of how AptBooking can
                  work for your building or property management company.
                </p>
                <div className="mt-10 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined">mail</span>
                    <span>hello@aptbooking.com</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined">call</span>
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined">
                      location_on
                    </span>
                    <span>123 Tech Plaza, New York, NY</span>
                  </div>
                </div>
              </div>
              <form className="rounded-2xl bg-white p-8 shadow-2xl space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">
                      Name
                    </label>
                    <input
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-primary focus:ring-primary"
                      placeholder="John Doe"
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">
                      Email
                    </label>
                    <input
                      className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-primary focus:ring-primary"
                      placeholder="john@example.com"
                      type="email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">
                    Message
                  </label>
                  <textarea
                    className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-primary focus:ring-primary"
                    placeholder="How can we help?"
                  >
                    
                  </textarea>
                </div>
                <button className="w-full rounded-xl bg-primary py-4 text-base font-bold text-white shadow-lg hover:bg-primary/90 transition-all">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-4">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                  <span className="material-symbols-outlined text-sm">
                    apartment
                  </span>
                </div>
                <h2 className="text-lg font-bold tracking-tight">AptBooking</h2>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                The modern solution for premium apartment complexes and luxury
                living communities.
              </p>
              <div className="flex gap-4">
                <a
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all"
                  href="#"
                >
                  <span className="material-symbols-outlined">public</span>
                </a>
                <a
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all"
                  href="#"
                >
                  <span className="material-symbols-outlined">link</span>
                </a>
                <a
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all"
                  href="#"
                >
                  <span className="material-symbols-outlined">share</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Features
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Facilities
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Resident App
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Management Suite
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    About Us
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Careers
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Newsletter</h4>
              <p className="text-sm text-slate-500 mb-4">
                Subscribe for building updates and new feature releases.
              </p>
              <div className="flex gap-2">
                <input
                  className="w-full rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-2 text-sm focus:border-primary focus:ring-primary"
                  placeholder="Email"
                  type="email"
                />
                <button className="rounded-lg bg-primary px-4 text-white">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between gap-4">
            <p className="text-xs text-slate-400">
              © 2024 AptBooking Technologies Inc. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-slate-400">
              <a className="hover:text-primary transition-colors" href="#">
                Privacy
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                Cookies
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                Security
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
