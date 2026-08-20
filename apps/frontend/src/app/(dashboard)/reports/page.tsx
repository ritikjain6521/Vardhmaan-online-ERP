"use client";

import { useQuery } from "@tanstack/react-query";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { TrendingUp, Users, FileStack, IndianRupee, Printer } from "lucide-react";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const PIE_COLORS = ["#6366f1","#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#ec4899"];

const STATUS_ORDER = ["Received","Processing","Submitted","Approved","Rejected","Delivered"];
const STATUS_COLORS: Record<string, string> = {
  "Received":"#94a3b8","Processing":"#3b82f6","Submitted":"#8b5cf6",
  "Approved":"#10b981","Rejected":"#ef4444","Delivered":"#22c55e",
};

function KpiCard({ title, value, icon: Icon, sub, color }: any) {
  return (
    <Card className="bg-background/50 backdrop-blur">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </CardContent>
    </Card>
  );
}

export default function ReportsPage() {
  const printRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({ contentRef: printRef, documentTitle: "Vardhman_ERP_Report" });

  const { data, isLoading } = useQuery({
    queryKey: ["reports", "overview"],
    queryFn: async () => (await api.get("/reports/overview")).data,
  });

  const statusData = STATUS_ORDER.map((s) => {
    const found = data?.servicesByStatus?.find((x: any) => x.name === s);
    return { name: s, value: found?.value || 0, fill: STATUS_COLORS[s] };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Reports & Analytics</h2>
          <p className="text-muted-foreground">Business intelligence overview for Vardhman Online Services.</p>
        </div>
        <Button variant="outline" onClick={handlePrint} className="flex items-center gap-2">
          <Printer className="h-4 w-4" /> Print Report
        </Button>
      </div>

      {isLoading ? (
        <div className="h-64 flex items-center justify-center text-muted-foreground">Loading analytics…</div>
      ) : (
        <div ref={printRef} className="space-y-6">
          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <KpiCard title="Total Customers"      value={data?.kpis?.totalCustomers   || 0}  icon={Users}        color="text-blue-500"   sub="Registered in database" />
            <KpiCard title="Total Applications"   value={data?.kpis?.totalApplications || 0} icon={FileStack}    color="text-purple-500" sub="All service types" />
            <KpiCard title="Total Revenue"        value={`₹${(data?.kpis?.totalRevenue || 0).toLocaleString()}`} icon={IndianRupee} color="text-green-500" sub="All-time income" />
          </div>

          {/* Revenue Bar Chart */}
          <Card className="bg-background/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-500" /> Monthly Revenue (Last 6 Months)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data?.revenueChartData || []} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(v) => `₹${v >= 1000 ? (v/1000).toFixed(0)+"k" : v}`} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value: any) => [`₹${Number(value).toLocaleString()}`, "Revenue"]}
                    contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                  />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Services by Type - Pie */}
            <Card className="bg-background/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-base">Top Services by Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={data?.servicesByType || []} dataKey="value" nameKey="name"
                      cx="50%" cy="50%" outerRadius={90} paddingAngle={2} label={({ name, percent }) => 
                        `${name} (${((percent || 0) * 100).toFixed(0)}%)`
                      } labelLine={false}>
                      {(data?.servicesByType || []).map((_: any, i: number) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Services by Status - Bar */}
            <Card className="bg-background/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-base">Applications by Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={statusData} layout="vertical" margin={{ left: 16, right: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                    />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                      {statusData.map((entry, i) => (
                        <Cell key={i} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
