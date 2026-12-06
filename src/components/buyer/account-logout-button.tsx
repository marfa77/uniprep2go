"use client";

import { useRouter } from "next/navigation";
import { btnSecondary } from "@/lib/ui-button-classes";

export function AccountLogoutButton() {
  const router = useRouter();
  return (
    <button
      className={btnSecondary}
      onClick={() => {
        void fetch("/api/auth/logout", { method: "POST" }).then(() => {
          router.push("/login");
          router.refresh();
        });
      }}
      type="button"
    >
      Sign out
    </button>
  );
}