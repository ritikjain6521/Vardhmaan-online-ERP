"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Filter, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function LedgerPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [type, setType] = useState<string>("all");
  const [paymentMode, setPaymentMode] = useState<string>("all");

  const { data, isLoading } = useQuery({
    queryKey: ["ledger", page, type, paymentMode],
    queryFn: async () => {
      let url = `/accounting/ledger?page=${page}&limit=15`;
      if (type !== "all") url += `&type=${type}`;
      if (paymentMode !== "all") url += `&paymentMode=${paymentMode}`;
      const res = await api.get(url);
      return res.data;
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Ledger Book</h2>
            <p className="text-muted-foreground">View all financial transactions.</p>
          </div>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="flex items-center gap-4 bg-background/50 backdrop-blur p-4 rounded-lg border">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        <div className="w-48">
          <Select value={type} onValueChange={(val) => { setType(val as string); setPage(1); }}>
            <SelectTrigger>
              <SelectValue placeholder="Transaction Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Income">Income</SelectItem>
              <SelectItem value="Expense">Expense</SelectItem>
              <SelectItem value="Transfer">Transfer</SelectItem>
              <SelectItem value="Kiosk Settlement">Kiosk Settlement</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="w-48">
          <Select value={paymentMode} onValueChange={(val) => { setPaymentMode(val as string); setPage(1); }}>
            <SelectTrigger>
              <SelectValue placeholder="Payment Mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Modes</SelectItem>
              <SelectItem value="Cash">Cash</SelectItem>
              <SelectItem value="Bank">Bank</SelectItem>
              <SelectItem value="Wallet">Wallet</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-md border bg-background/50 backdrop-blur">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Txn ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Mode</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">Loading transactions...</TableCell>
              </TableRow>
            ) : data?.transactions?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">No transactions found.</TableCell>
              </TableRow>
            ) : (
              data?.transactions?.map((txn: any) => (
                <TableRow key={txn._id}>
                  <TableCell>{new Date(txn.date).toLocaleDateString()}</TableCell>
                  <TableCell className="font-medium text-xs text-muted-foreground">{txn.transactionId}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      txn.type === 'Income' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      txn.type === 'Expense' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {txn.type}
                    </span>
                  </TableCell>
                  <TableCell>{txn.category}</TableCell>
                  <TableCell>{txn.paymentMode}</TableCell>
                  <TableCell className={`text-right font-bold ${
                    txn.type === 'Income' ? 'text-green-600 dark:text-green-400' : 
                    txn.type === 'Expense' ? 'text-red-600 dark:text-red-400' : ''
                  }`}>
                    {txn.type === 'Expense' ? '-' : '+'}₹{txn.amount.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing page <span className="font-medium">{page}</span> of{" "}
          <span className="font-medium">{data?.pages || 1}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || isLoading}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= (data?.pages || 1) || isLoading}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
