"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import apiClient from "@/lib/api/api-client";
import { useAuth } from "@/lib/auth/jwt-auth-provider";
import { logger } from "@/lib/utils/logger";
import { useRouter } from "next/navigation";

export default function OtpPage() {
  const router = useRouter();
  const {
    setAuth,
    session: sessionId,
    setSession,
    timeLeft,
    setTimeLeft,
  } = useAuth();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendCD, setResendCD] = useState<number>(30);
  const inputs = Array(4).fill(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      setResendCD((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleVerifyOtp = async () => {
    try {
      setIsSubmitting(true);
      setError("");

      const res = await apiClient.post<{ token: string }>("/api/auth/otp", {
        sessionId,
        otp,
      });
      logger.log("Res:", JSON.stringify(res, null, 2));

      setAuth(res.token);

      router.push("/");
    } catch (err) {
      setError("Invalid or expired code");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = otp.split("");
    newOtp[index] = value;
    const joined = newOtp.join("");

    setOtp(joined);

    // move to next input
    if (value && index < 3) {
      const next =
        document.querySelectorAll<HTMLInputElement>("input")[index + 1];
      next?.focus();
    }

    // auto submit when filled
    if (joined.length === 4 && !joined.includes("")) {
      handleVerifyOtp();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev =
        document.querySelectorAll<HTMLInputElement>("input")[index - 1];
      prev?.focus();
    }

    if (e.key === "Enter") handleVerifyOtp();
  };

  const handleResend = async () => {
    const res = await apiClient.post<{ sessionId: string; expires: number }>(
      "/api/auth/resend",
      { sessionId },
    );

    setSession(res.sessionId);
    setTimeLeft(Math.floor((res.expires - Date.now()) / 1000));

    const seconds = Math.floor((res.expires - Date.now()) / 1000);
    setTimeLeft(seconds > 0 ? seconds : 0);
    setResendCD(30);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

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
          <CardDescription>
            Enter the verification code sent to your phone
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className=" flex flex-col space-y-1 gap-3">
              <div className="flex justify-center gap-3">
                {inputs.map((_, index) => (
                  <Input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={otp[index] || ""}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-lg"
                  />
                ))}
              </div>
            </div>

            {error && <p className="text-sm text-destructive text-center">{error}</p>}

            <div className="text-center text-sm text-muted-foreground">
              {timeLeft > 0 ? (
                <>
                  Code expires in{" "}
                  <span className="font-medium">{formatTime(timeLeft)}</span>
                </>
              ) : (
                <span className="text-destructive">Code expired</span>
              )}
            </div>

            <Button
              type="button"
              className="w-full"
              disabled={isSubmitting || otp.length < 4}
              onClick={handleVerifyOtp}
            >
              {isSubmitting ? "Verifying..." : "Verify Code"}
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="w-full"
              disabled={isSubmitting || resendCD > 0}
              onClick={handleResend}
            >
              {resendCD > 0
                ? `Resend in ${formatTime(resendCD)}`
                : "Resend Code"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
