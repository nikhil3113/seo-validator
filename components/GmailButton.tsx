"use client";

import { signIn } from "next-auth/react";

interface GmailButtonProps {
  text: string;
}

export default function GmailButton({ text }: GmailButtonProps) {
  return (
    <button
      type="button"
      onClick={async () => await signIn("google")}
      className="flex gap-5 shadow-md px-8 py-2 rounded-lg"
    >
      {text}
    </button>
  );
}
