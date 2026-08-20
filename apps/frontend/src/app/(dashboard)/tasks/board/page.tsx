"use client";

import { useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, User, Calendar, Flag } from "lucide-react";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const STATUSES = ["New", "In Progress", "Review", "Completed"] as const;
type Status = typeof STATUSES[number];

const STATUS_STYLES: Record<Status, { bg: string; header: string; dot: string }> = {
  "New": {
    bg: "bg-slate-50 dark:bg-slate-900/40",
    header: "border-slate-300 dark:border-slate-700",
    dot: "bg-slate-400",
  },
  "In Progress": {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    header: "border-blue-400",
    dot: "bg-blue-500",
  },
  "Review": {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    header: "border-amber-400",
    dot: "bg-amber-500",
  },
  "Completed": {
    bg: "bg-green-50 dark:bg-green-950/30",
    header: "border-green-400",
    dot: "bg-green-500",
  },
};

const PRIORITY_BADGE: Record<string, string> = {
  "Low":    "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300",
  "Medium": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  "High":   "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  "Urgent": "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: Status;
  priority: string;
  deadline?: string;
  assignees: { _id: string; name: string }[];
}

function TaskCard({ task, index }: { task: Task; index: number }) {
  const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== "Completed";
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            p-3 mb-2 rounded-lg border bg-white dark:bg-slate-800 shadow-sm
            cursor-grab active:cursor-grabbing
            ${snapshot.isDragging ? "shadow-xl scale-[1.02] rotate-1 border-primary/40" : "border-border/60"}
            transition-shadow duration-150
          `}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-sm font-medium leading-snug">{task.title}</p>
            <span className={`shrink-0 text-xs px-1.5 py-0.5 rounded font-medium ${PRIORITY_BADGE[task.priority] || PRIORITY_BADGE["Medium"]}`}>
              {task.priority}
            </span>
          </div>
          {task.description && (
            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{task.description}</p>
          )}
          <div className="flex items-center justify-between gap-2 mt-2">
            {task.assignees?.length > 0 && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <User className="h-3 w-3" />
                <span>{task.assignees.map((a) => a.name.split(" ")[0]).join(", ")}</span>
              </div>
            )}
            {task.deadline && (
              <div className={`flex items-center gap-1 text-xs ${isOverdue ? "text-red-500 font-semibold" : "text-muted-foreground"}`}>
                <Calendar className="h-3 w-3" />
                <span>{new Date(task.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
}

function AddTaskDialog({ onAdd }: { onAdd: (data: any) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", priority: "Medium", deadline: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAdd({ ...form, status: "New" });
    setForm({ title: "", description: "", priority: "Medium", deadline: "" });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" className="flex items-center gap-1"><Plus className="h-4 w-4" /> New Task</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1">
            <Label>Task Title *</Label>
            <Input
              placeholder="E.g. Update Aadhaar for customer"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-1">
            <Label>Description</Label>
            <Input
              placeholder="Optional details..."
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Priority</Label>
              <Select value={form.priority} onValueChange={(v) => setForm((f) => ({ ...f, priority: v as string }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Deadline</Label>
              <Input
                type="date"
                value={form.deadline}
                onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Create Task</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function KanbanBoardPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await api.get("/tasks");
      return res.data;
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.put(`/tasks/${id}`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => api.post("/tasks", data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const onDragEnd = useCallback(
    (result: DropResult) => {
      const { destination, draggableId } = result;
      if (!destination) return;
      const newStatus = destination.droppableId as Status;
      updateMutation.mutate({ id: draggableId, status: newStatus });
    },
    [updateMutation]
  );

  const getColumnTasks = (status: Status) => tasks.filter((t) => t.status === status);

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Kanban Board</h2>
            <p className="text-muted-foreground text-sm">Drag tasks to update their status.</p>
          </div>
        </div>
        <AddTaskDialog onAdd={(data) => createMutation.mutate(data)} />
      </div>

      {isLoading ? (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          Loading board…
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-4 flex-1 overflow-x-auto pb-4">
            {STATUSES.map((status) => {
              const style = STATUS_STYLES[status];
              const columnTasks = getColumnTasks(status);
              return (
                <div
                  key={status}
                  className={`flex flex-col shrink-0 w-72 rounded-xl ${style.bg} border ${style.header} border-t-4`}
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                      <span className="font-semibold text-sm">{status}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs tabular-nums">
                      {columnTasks.length}
                    </Badge>
                  </div>
                  <Droppable droppableId={status}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`flex-1 overflow-y-auto p-3 min-h-[200px] rounded-b-xl transition-colors duration-150 ${
                          snapshot.isDraggingOver ? "bg-primary/5" : ""
                        }`}
                      >
                        {columnTasks.map((task, index) => (
                          <TaskCard key={task._id} task={task} index={index} />
                        ))}
                        {provided.placeholder}
                        {columnTasks.length === 0 && !snapshot.isDraggingOver && (
                          <p className="text-center text-xs text-muted-foreground py-8 opacity-60">
                            No tasks here
                          </p>
                        )}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      )}
    </div>
  );
}
