"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Layers, CheckCircle2, Clock, AlertCircle, ListTodo } from "lucide-react";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TasksDashboardPage() {
  const { data: tasks, isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await api.get("/tasks");
      return res.data as any[];
    },
  });

  const counts = {
    total: tasks?.length || 0,
    new: tasks?.filter((t) => t.status === "New").length || 0,
    inProgress: tasks?.filter((t) => t.status === "In Progress").length || 0,
    review: tasks?.filter((t) => t.status === "Review").length || 0,
    completed: tasks?.filter((t) => t.status === "Completed").length || 0,
    urgent: tasks?.filter((t) => t.priority === "Urgent").length || 0,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Task Management</h2>
          <p className="text-muted-foreground">Overview of all company tasks and projects.</p>
        </div>
        <Link href="/tasks/board">
          <Button className="flex items-center gap-2">
            <Layers className="h-4 w-4" /> Open Kanban Board
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="h-48 flex items-center justify-center text-muted-foreground">Loading tasks…</div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-background/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
                <ListTodo className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{counts.total}</div>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-blue-200 dark:border-blue-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                <Clock className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{counts.inProgress}</div>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-green-200 dark:border-green-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{counts.completed}</div>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-orange-200 dark:border-orange-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
                <AlertCircle className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{counts.review}</div>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-purple-200 dark:border-purple-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">New / Open</CardTitle>
                <ListTodo className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{counts.new}</div>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-red-200 dark:border-red-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Urgent Priority</CardTitle>
                <AlertCircle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">{counts.urgent}</div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
