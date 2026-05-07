import { useState } from "react";
import { useTasks, type Task } from "@/hooks/use-tasks";
import { TaskCard } from "@/components/TaskCard";
import { TaskDialog } from "@/components/TaskDialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, CheckCircle2, Circle, Clock, LayoutList } from "lucide-react";
import { toast } from "sonner";

const statusConfig = {
  todo: { label: "To Do", icon: Circle, colorClass: "text-status-todo" },
  in_progress: { label: "In Progress", icon: Clock, colorClass: "text-status-progress" },
  done: { label: "Done", icon: CheckCircle2, colorClass: "text-status-done" },
} as const;

export function TaskBoard({ userId }: { userId: string }) {
  const { tasks, loading, createTask, updateTask, deleteTask } = useTasks(userId);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const filteredTasks = activeTab === "all" ? tasks : tasks.filter((t) => t.status === activeTab);

  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  const handleSave = async (data: { title: string; description: string; priority: "low" | "medium" | "high"; status: "todo" | "in_progress" | "done"; due_date: string | null }) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, data);
        toast.success("Task updated");
      } else {
        await createTask(data);
        toast.success("Task created");
      }
      setDialogOpen(false);
      setEditingTask(null);
    } catch {
      toast.error("Failed to save task");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      toast.success("Task deleted");
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const handleStatusChange = async (id: string, status: "todo" | "in_progress" | "done") => {
    try {
      await updateTask(id, { status });
    } catch {
      toast.error("Failed to update status");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold tracking-tight">My Tasks</h1>
          <p className="text-sm text-muted-foreground mt-1">{tasks.length} task{tasks.length !== 1 ? "s" : ""} total</p>
        </div>
        <Button onClick={() => { setEditingTask(null); setDialogOpen(true); }} className="gap-2">
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted/50">
          <TabsTrigger value="all" className="gap-1.5">
            <LayoutList className="h-3.5 w-3.5" />
            All <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">{counts.all}</Badge>
          </TabsTrigger>
          {(Object.entries(statusConfig) as [keyof typeof statusConfig, typeof statusConfig[keyof typeof statusConfig]][]).map(([key, config]) => {
            const Icon = config.icon;
            return (
              <TabsTrigger key={key} value={key} className="gap-1.5">
                <Icon className={`h-3.5 w-3.5 ${config.colorClass}`} />
                {config.label}
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">{counts[key]}</Badge>
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <LayoutList className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground font-medium">No tasks here yet</p>
              <p className="text-sm text-muted-foreground mt-1">Create your first task to get started</p>
              <Button variant="outline" className="mt-4 gap-2" onClick={() => { setEditingTask(null); setDialogOpen(true); }}>
                <Plus className="h-4 w-4" />
                Add Task
              </Button>
            </div>
          ) : (
            <div className="grid gap-3">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => { setEditingTask(task); setDialogOpen(true); }}
                  onDelete={() => handleDelete(task.id)}
                  onStatusChange={(status) => handleStatusChange(task.id, status)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={(open) => { setDialogOpen(open); if (!open) setEditingTask(null); }}
        onSave={handleSave}
        task={editingTask}
      />
    </div>
  );
}
