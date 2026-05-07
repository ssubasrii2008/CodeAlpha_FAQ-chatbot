import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { CheckSquare, LogOut } from "lucide-react";

export function MobileHeader() {
  const { signOut } = useAuth();
  return (
    <header className="flex md:hidden items-center justify-between px-4 py-3 border-b border-border bg-card sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center h-7 w-7 rounded-md bg-primary">
          <CheckSquare className="h-3.5 w-3.5 text-primary-foreground" />
        </div>
        <span className="font-heading font-bold text-base">TaskFlow</span>
      </div>
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={signOut}>
        <LogOut className="h-4 w-4" />
      </Button>
    </header>
  );
}
