"use client";

import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/patterns";
import { Button } from "@/components/ui/button";
import { Placeholder } from "../_shared/Placeholder";

// Task P3-B (A1). Route: /login.
export function SignIn() {
  const router = useRouter();
  return (
    <AuthLayout appName="AAVA" appMark="A" title="Sign in" description="Use your company account." size="md">
      <Placeholder task="P3-B" title="Sign in" folder="app/_features/access/" builds={["SSO button", "Signing in and SSO error states"]}>
        <div>
          <Button onClick={() => router.push("/connect")}>Continue</Button>
        </div>
      </Placeholder>
    </AuthLayout>
  );
}
