"use client";

import { useState, useEffect } from "react";
import { useSettingsStore } from "@/store/settingsStore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Briefcase, Building, Layers, Save, Image as ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";

export default function SettingsPage() {
  const { taskManagementEnabled, toggleTaskManagement } = useSettingsStore();
  const [formData, setFormData] = useState({
    shopOwner: "",
    contactNumber: "",
    socialMediaUrl: "",
    logoUrl: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/settings');
      if (res.data) {
        setFormData({
          shopOwner: res.data.shopOwner || "",
          contactNumber: res.data.contactNumber || "",
          socialMediaUrl: res.data.socialMediaUrl || "",
          logoUrl: res.data.logoUrl || ""
        });
      }
    } catch (err) {
      console.error("Failed to load settings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await api.put('/settings', formData);
      alert("Settings saved successfully!");
    } catch (err) {
      alert("Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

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
              <Building className="h-5 w-5" /> Shop Details
            </CardTitle>
            <CardDescription>Update your shop information and branding.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading ? (
              <p>Loading...</p>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Shop Owner Name</Label>
                    <Input 
                      placeholder="e.g. Rahul Jain" 
                      value={formData.shopOwner}
                      onChange={(e) => setFormData({...formData, shopOwner: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact Number</Label>
                    <Input 
                      placeholder="+91 9876543210" 
                      value={formData.contactNumber}
                      onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Social Media URL</Label>
                    <Input 
                      placeholder="https://facebook.com/yourshop" 
                      value={formData.socialMediaUrl}
                      onChange={(e) => setFormData({...formData, socialMediaUrl: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Logo</Label>
                    <div className="flex items-center gap-4">
                      {formData.logoUrl ? (
                        <div className="w-16 h-16 relative overflow-hidden rounded border shrink-0">
                          <img src={formData.logoUrl} alt="Logo Preview" className="w-full h-full object-contain" />
                        </div>
                      ) : (
                        <div className="w-16 h-16 flex items-center justify-center bg-muted rounded border shrink-0">
                          <ImageIcon className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex-1">
                        <Input 
                          type="file" 
                          accept="image/*" 
                          onChange={handleLogoUpload}
                        />
                        <p className="text-xs text-muted-foreground mt-1">Upload an image to replace the current logo.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2">
                    <Save className="w-4 h-4" /> {isSaving ? "Saving..." : "Save Details"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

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
