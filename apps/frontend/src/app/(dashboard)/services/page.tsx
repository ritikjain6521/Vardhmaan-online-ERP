"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, RefreshCcw, MoreHorizontal } from "lucide-react";
import api from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const STATUS_BADGE: Record<string, string> = {
  "Received":   "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  "Processing": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  "Submitted":  "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  "Approved":   "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  "Rejected":   "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  "Delivered":  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
};

const SERVICE_TYPES = [
  "Aadhaar New","Aadhaar Update","PAN Card","Passport","Driving Licence",
  "Voter ID","Income Certificate","Caste Certificate","Domicile Certificate",
  "Birth Certificate","Death Certificate","PMAY","PM Kisan","Ayushman Card",
  "Ration Card","AEPS","DMT","Recharge",
  "Photocopy", "Hindi/English Typing", "Govt Vacancy Application Form",
  "WhatsApp Printout", "Web Development", "AI Automation", "Other",
];
const STATUSES = ["Received","Processing","Submitted","Approved","Rejected","Delivered"];

function NewApplicationDialog({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    customerId: "", serviceType: "PAN Card", charges: "", paymentMode: "Cash",
  });
  const { data: customers } = useQuery({
    queryKey: ["customers-list"],
    queryFn: async () => (await api.get("/customers?limit=100")).data.customers,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/services", {
      customer: form.customerId,
      serviceType: form.serviceType,
      charges: Number(form.charges),
      paymentMode: form.paymentMode,
    });
    setOpen(false);
    onCreated();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="flex items-center gap-2"><Plus className="h-4 w-4" /> New Application</Button>} />
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>New Service Application</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1">
            <Label>Customer *</Label>
            <Select value={form.customerId} onValueChange={(v) => setForm((f) => ({ ...f, customerId: v as string }))}>
              <SelectTrigger><SelectValue placeholder="Select customer…" /></SelectTrigger>
              <SelectContent>
                {customers?.map((c: any) => (
                  <SelectItem key={c._id} value={c._id}>{c.name} – {c.mobileNumber}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label>Service Type *</Label>
            <Select value={form.serviceType} onValueChange={(v) => setForm((f) => ({ ...f, serviceType: v as string }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {SERVICE_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Charges (₹) *</Label>
              <Input type="number" placeholder="e.g. 100" value={form.charges}
                onChange={(e) => setForm((f) => ({ ...f, charges: e.target.value }))} required />
            </div>
            <div className="space-y-1">
              <Label>Payment Mode *</Label>
              <Select value={form.paymentMode} onValueChange={(v) => setForm((f) => ({ ...f, paymentMode: v as string }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cash">Cash</SelectItem>
                  <SelectItem value="Online">Online</SelectItem>
                  <SelectItem value="Wallet">Wallet</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" type="button" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={!form.customerId || !form.charges}>Create</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function ServicesPage() {
  const [search, setSearch]   = useState("");
  const [status, setStatus]   = useState("all");
  const [type, setType]       = useState("all");
  const [page, setPage]       = useState(1);
  const queryClient           = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["services", page, search, status, type],
    queryFn: async () => {
      let url = `/services?page=${page}&limit=10`;
      if (search) url += `&search=${search}`;
      if (status !== "all") url += `&status=${status}`;
      if (type   !== "all") url += `&type=${encodeURIComponent(type)}`;
      return (await api.get(url)).data;
    },
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.put(`/services/${id}`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Government Services</h2>
          <p className="text-muted-foreground">Track service applications and their pipeline status.</p>
        </div>
        <NewApplicationDialog onCreated={() => queryClient.invalidateQueries({ queryKey: ["services"] })} />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center bg-background/50 backdrop-blur p-4 rounded-lg border">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by App ID or Ref No…" className="pl-9"
            value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <div className="w-40">
          <Select value={status} onValueChange={(v) => { setStatus(v as string); setPage(1); }}>
            <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="w-48">
          <Select value={type} onValueChange={(v) => { setType(v as string); setPage(1); }}>
            <SelectTrigger><SelectValue placeholder="Service Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {SERVICE_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border bg-background/50 backdrop-blur">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>App ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Charges</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={7} className="h-24 text-center">Loading…</TableCell></TableRow>
            ) : data?.applications?.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="h-24 text-center">No applications found.</TableCell></TableRow>
            ) : (
              data?.applications?.map((app: any) => (
                <TableRow key={app._id}>
                  <TableCell className="font-mono text-xs">{app.applicationId}</TableCell>
                  <TableCell>
                    <div className="font-medium">{app.customer?.name}</div>
                    <div className="text-xs text-muted-foreground">{app.customer?.mobileNumber}</div>
                  </TableCell>
                  <TableCell className="text-sm">{app.serviceType}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[app.status]}`}>
                      {app.status}
                    </span>
                  </TableCell>
                  <TableCell>₹{app.charges}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {new Date(app.receivedDate).toLocaleDateString("en-IN")}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<Button variant="ghost" className="h-8 w-8 p-0" />}>
                        <MoreHorizontal className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {STATUSES.filter((s) => s !== app.status).map((s) => (
                          <DropdownMenuItem key={s} className="cursor-pointer"
                            onClick={() => updateStatus.mutate({ id: app._id, status: s })}>
                            <RefreshCcw className="mr-2 h-3.5 w-3.5" /> Mark as {s}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {data?.total || 0} applications found
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled={page === 1 || isLoading}
            onClick={() => setPage((p) => p - 1)}>Previous</Button>
          <Button variant="outline" size="sm" disabled={page >= (data?.pages || 1) || isLoading}
            onClick={() => setPage((p) => p + 1)}>Next</Button>
        </div>
      </div>
    </div>
  );
}
