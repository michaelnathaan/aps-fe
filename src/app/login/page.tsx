"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import apiClient from "@/lib/api/api-client";
import { logger } from "@/lib/utils/logger";

export default function LoginPage() {
  const { authenticated, user, setSession, setTimeLeft } = useAuth();
  const { setAuth, session} = useAuth();
  const router = useRouter();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (authenticated) {
      logger.log("Use effect user:", user);
      if (user?.role === "admin" || user?.role === "super_admin") {
        router.push("/dashboard");
      } else {
        router.push("/");
      }
    }
  }, [authenticated, router]);

  async function handlePhoneLogin() {
    // logger.log('[handlePhoneLogin] called');
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await apiClient.post<{ sessionId: string, expires: number }>(
        "/api/auth/login",
        {
          phoneNumber,
        },
      );
      // logger.log("[login] full response:", res);

      logger.log("[login] sessionId:", res.sessionId);
      logger.log("[login] expires:", res.expires);
      setSession(res.sessionId);
      setTimeLeft(Math.floor((res.expires - Date.now()) / 1000))
      // setAuth(res.token);

      // logger.log("Login user:", user);
      router.push("/otp");
    } catch (err: any) {
      logger.log("login error:", err);
      setError(
        err?.data?.message || err?.data?.error || "Invalid phone number.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-muted-foreground">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
            <Image src="/logo.png" alt="Logo" width={64} height={64} priority />
          </div>
          <CardTitle className="text-2xl">
            {process.env.NEXT_PUBLIC_APP_NAME}
          </CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="+628123456789"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handlePhoneLogin()}
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button
              type="button"
              className="w-full"
              disabled={isSubmitting}
              onClick={handlePhoneLogin}
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
