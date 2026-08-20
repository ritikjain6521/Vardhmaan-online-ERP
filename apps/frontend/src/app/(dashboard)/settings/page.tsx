"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Briefcase, Building, Layers } from "lucide-react";

export default function SettingsPage() {
  const { taskManagementEnabled, toggleTaskManagement } = useSettingsStore();

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Manage application preferences and features.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="bg-background/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" /> Features & Modules
            </CardTitle>
            <CardDescription>Enable or disable major sections of the ERP.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-0.5">
                <Label htmlFor="task-management" className="text-base font-semibold flex items-center gap-2">
                  <Briefcase className="h-4 w-4" /> Company Task Management
                </Label>
                <p className="text-sm text-muted-foreground">
                  Enable the internal project and task management module (Kanban boards, assignments).
                </p>
              </div>
              <Switch
                id="task-management"
                checked={taskManagementEnabled}
                onCheckedChange={toggleTaskManagement}
              />
            </div>
            
            <Separator />
            
            {/* Future settings can go here */}
            <div className="flex items-center justify-between space-x-2 opacity-50 cursor-not-allowed">
              <div className="space-y-0.5">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Building className="h-4 w-4" /> Multi-Branch Support
                </Label>
                <p className="text-sm text-muted-foreground">
                  Enable multi-branch tracking (Coming in future updates).
                </p>
              </div>
              <Switch disabled />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
