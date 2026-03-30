"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { OTPGate } from "@/features/admin/components/otp-gate";
import { Dashboard } from "@/features/admin/components/dashboard";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (
      process.env.NODE_ENV === "development" ||
      process.env.NEXT_PUBLIC_ENABLE_ADMIN === "true"
    ) {
      setAllowed(true);
    }
  }, []);

  if (!allowed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <X className="mx-auto size-12 text-neutral-700" />
          <p className="mt-4 text-lg text-neutral-500">Not available</p>
        </div>
      </div>
    );
  }

  if (!authed) {
    return <OTPGate onAuth={() => setAuthed(true)} />;
  }

  return <Dashboard />;
}
