import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { AuthForm } from "@/components/AuthForm";
import { AppSidebar } from "@/components/AppSidebar";
import { MobileHeader } from "@/components/MobileHeader";
import { TaskBoard } from "@/components/TaskBoard";
import { Toaster } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TaskFlow — Task Management" },
      { name: "description", content: "Create, track, and manage your tasks with real-time updates." },
    ],
  }),
  component: Index,
});

function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Toaster position="top-center" richColors />
        <AuthForm />
      </>
    );
  }

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="flex min-h-screen bg-background">
        <AppSidebar />
        <main className="flex-1 min-w-0">
          <MobileHeader />
          <div className="max-w-3xl mx-auto px-4 md:px-8 py-6 md:py-10">
            <TaskBoard userId={user.id} />
          </div>
        </main>
      </div>
    </>
  );
}
