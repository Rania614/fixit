"use client";

import { useState, type ReactNode } from "react";
import { UserRound, Wrench } from "lucide-react";
import { authRoles } from "@/data/auth";
import type { AuthMode, AuthRole } from "@/types";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import { LoginForm } from "./LoginForm";
import { TrustPanel } from "./TrustPanel";

/**
 * Container for /login: owns role + mode so the form and the side panel stay
 * in sync. `below` (server-rendered stats) sits under the panel column.
 */
export function AuthScreen({
  initialRole = "customer",
  initialMode = "login",
  below,
}: {
  initialRole?: AuthRole;
  initialMode?: AuthMode;
  below?: ReactNode;
}) {
  const [role, setRole] = useState<AuthRole>(initialRole);
  const [mode, setMode] = useState<AuthMode>(initialMode);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-8">
      {/* Form card (start/right) */}
      <section
        aria-label="تسجيل الدخول"
        className="min-w-0 rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-raised sm:p-10 lg:self-start"
      >
        <ChoiceGroup<AuthRole>
          label="نوع الحساب"
          value={role}
          onChange={setRole}
          className="mb-8 grid grid-cols-2 rounded-2xl bg-subtle p-1.5 [&_button]:h-12 [&_button]:text-sm sm:[&_button]:text-base"
          choices={[
            { value: "customer", label: authRoles.customer.tabLabel, icon: <UserRound /> },
            { value: "technician", label: authRoles.technician.tabLabel, icon: <Wrench /> },
          ]}
        />
        {/* key resets form state when the role changes */}
        <LoginForm key={role} role={role} mode={mode} onModeChange={setMode} />
      </section>

      {/* Trust panel (end/left) */}
      <div className="min-w-0 space-y-6">
        <TrustPanel role={role} />
        {below}
      </div>
    </div>
  );
}
