"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const PASSCODE = "2106";

export function OTPGate({ onAuth }: { onAuth: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function handleComplete(otp: string) {
    if (otp === PASSCODE) {
      onAuth();
    } else {
      setError(true);
      setValue("");
      setTimeout(() => setError(false), 1500);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-8"
      >
        <div>
          <h1 className="font-display text-4xl text-white">Admin</h1>
          <p className="mt-2 text-sm text-neutral-500">Enter the 4-digit passcode</p>
        </div>

        <div className="flex justify-center">
          <InputOTP
            maxLength={4}
            value={value}
            onChange={setValue}
            onComplete={handleComplete}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
              <InputOTPSlot index={1} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
              <InputOTPSlot index={2} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
              <InputOTPSlot index={3} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-red-400"
            >
              Wrong passcode. Try again.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
