"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Plus, List, IndianRupee, Landmark, Wallet, TrendingUp, TrendingDown } from "lucide-react";
import api from "@/lib/api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AccountingDashboard() {
  const { data: summary, isLoading } = useQuery({
    queryKey: ["accounting", "summary"],
    queryFn: async () => {
      const res = await api.get("/accounting/summary");
      return res.data;
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Accounting</h2>
          <p className="text-muted-foreground">
            Financial overview and kiosk settlements.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/accounting/ledger">
            <Button variant="outline" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              View Ledger
            </Button>
          </Link>
          <Link href="/accounting/new">
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Transaction
            </Button>
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="h-48 flex items-center justify-center">Loading financial data...</div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-background/50 backdrop-blur border-blue-200 dark:border-blue-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cash in Hand</CardTitle>
                <IndianRupee className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{summary?.cashInHand?.toLocaleString() || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Physical cash available</p>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-green-200 dark:border-green-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Bank Balance</CardTitle>
                <Landmark className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{summary?.bankBalance?.toLocaleString() || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Total in bank accounts</p>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur border-purple-200 dark:border-purple-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Kiosk Wallet</CardTitle>
                <Wallet className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{summary?.walletBalance?.toLocaleString() || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Available for AEPS/DMT</p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-xl font-bold tracking-tight mt-8 mb-4">Monthly Performance</h3>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-background/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Income</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  +₹{summary?.monthlyIncome?.toLocaleString() || 0}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Expenses</CardTitle>
                <TrendingDown className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                  -₹{summary?.monthlyExpense?.toLocaleString() || 0}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
                <IndianRupee className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${summary?.monthlyProfit >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  ₹{summary?.monthlyProfit?.toLocaleString() || 0}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
