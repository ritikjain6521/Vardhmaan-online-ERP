"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, CheckCircle, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import api from "@/lib/api";

export default function BorrowsPage() {
  const router = useRouter();
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBorrows();
  }, []);

  const fetchBorrows = async () => {
    try {
      const res = await api.get('/borrows');
      setBorrows(res.data);
    } catch (error) {
      console.error("Failed to fetch borrows", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await api.put(`/borrows/${id}`, { status: newStatus });
      fetchBorrows();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Borrows (Udhaar)</h2>
          <p className="text-muted-foreground">
            Manage customer credit and pending payments.
          </p>
        </div>
        <Button onClick={() => router.push("/borrows/new")} className="gap-2">
          <Plus className="h-4 w-4" /> Add Borrow
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Udhaar Ledger</CardTitle>
          <CardDescription>A list of all pending and received amounts.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Remarks</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10">Loading...</TableCell>
                  </TableRow>
                ) : borrows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10">No borrows found.</TableCell>
                  </TableRow>
                ) : (
                  borrows.map((b: any) => (
                    <TableRow key={b._id}>
                      <TableCell>{new Date(b.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell className="font-medium">{b.customer?.name || "Unknown"}</TableCell>
                      <TableCell>₹{b.amount.toLocaleString()}</TableCell>
                      <TableCell>{b.remarks}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${b.status === 'Pending' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}`}>
                          {b.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        {b.status === 'Pending' && (
                          <Button size="sm" variant="outline" onClick={() => updateStatus(b._id, 'Received')} className="gap-1 text-green-600 hover:text-green-700">
                            <CheckCircle className="h-4 w-4" /> Mark Received
                          </Button>
                        )}
                        {b.status === 'Received' && (
                          <Button size="sm" variant="outline" onClick={() => updateStatus(b._id, 'Pending')} className="gap-1 text-orange-600 hover:text-orange-700">
                            <Clock className="h-4 w-4" /> Revert
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
