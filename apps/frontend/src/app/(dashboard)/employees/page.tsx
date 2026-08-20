"use client";

import { useQuery } from "@tanstack/react-query";
import { Plus, Mail, Phone, Shield } from "lucide-react";
import api from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const roleBadgeColor: Record<string, string> = {
  "Super Admin": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  "Admin":       "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  "Manager":     "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "Employee":    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  "Operator":    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  "Accountant":  "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function EmployeesPage() {
  const { data: employees, isLoading } = useQuery({
    queryKey: ["employees"],
    queryFn: async () => {
      const res = await api.get("/auth/users");
      return res.data;
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Employee Directory</h2>
          <p className="text-muted-foreground">
            Manage your team members and their roles.
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Employee
        </Button>
      </div>

      {isLoading ? (
        <div className="h-48 flex items-center justify-center text-muted-foreground">
          Loading employees…
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {employees?.map((emp: any) => (
            <Card
              key={emp._id}
              className="bg-background/50 backdrop-blur hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
            >
              <CardHeader className="pb-2 flex flex-row items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-primary/20">
                  <AvatarFallback className="bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold">
                    {getInitials(emp.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{emp.name}</p>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                      roleBadgeColor[emp.role] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <Shield className="h-3 w-3" />
                    {emp.role}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{emp.email}</span>
                </div>
                {emp.mobileNumber && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{emp.mobileNumber}</span>
                  </div>
                )}
                <div className="pt-1">
                  <Badge variant={emp.isActive ? "default" : "secondary"} className="text-xs">
                    {emp.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
