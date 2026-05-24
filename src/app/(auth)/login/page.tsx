import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Accedi",
};

export default function LoginPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Accedi</CardTitle>
        <p className="text-sm text-text-muted">
          Gestione visite mediche
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" action="#" method="post">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-text">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="nome@esempio.it"
              autoComplete="email"
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-text">
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </div>
          <Button type="submit" className="w-full">
            Accedi
          </Button>
        </form>
        <p className="mt-4 text-center text-xs text-text-muted">
          Autenticazione da implementare
        </p>
      </CardContent>
    </Card>
  );
}
