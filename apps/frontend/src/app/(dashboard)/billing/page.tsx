"use client";

import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Printer, Plus, Save } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function BillingPage() {
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [invoiceType, setInvoiceType] = useState("Normal");
  const [items, setItems] = useState([{ description: "", amount: 0, gstRate: 0 }]);
  
  const componentRef = useRef<HTMLDivElement>(null);
  
  // Replace this with actual hook implementation later when installing react-to-print successfully
  // For now we mock it if it's not fully typed
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Invoice",
  });

  const { data: customers } = useQuery({
    queryKey: ["customers-list"],
    queryFn: async () => {
      const res = await api.get("/customers?limit=100");
      return res.data.customers;
    },
  });

  const selectedCustomer = customers?.find((c: any) => c._id === selectedCustomerId);

  const calculateSubtotal = () => items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const calculateTax = () => items.reduce((sum, item) => {
    const amount = Number(item.amount) || 0;
    const rate = Number(item.gstRate) || 0;
    return sum + (amount * rate) / 100;
  }, 0);
  
  const subtotal = calculateSubtotal();
  const taxTotal = calculateTax();
  const total = subtotal + taxTotal;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Billing & Invoicing</h2>
          <p className="text-muted-foreground">
            Generate and print bills for customers.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Save className="h-4 w-4" /> Save Invoice
          </Button>
          <Button onClick={handlePrint} className="flex items-center gap-2">
            <Printer className="h-4 w-4" /> Print Bill
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-background/50 backdrop-blur">
          <CardHeader>
            <CardTitle>Invoice Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Customer</label>
              <Select value={selectedCustomerId} onValueChange={(val) => setSelectedCustomerId(val as string)}>
                <SelectTrigger>
                  <SelectValue placeholder="Search customer..." />
                </SelectTrigger>
                <SelectContent>
                  {customers?.map((c: any) => (
                    <SelectItem key={c._id} value={c._id}>
                      {c.name} - {c.mobileNumber}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Invoice Type</label>
              <Select value={invoiceType} onValueChange={(val) => setInvoiceType(val as string)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Normal">Normal Receipt</SelectItem>
                  <SelectItem value="GST">GST Invoice</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="pt-4 space-y-4 border-t">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Items</h4>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setItems([...items, { description: "", amount: 0, gstRate: 0 }])}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Item
                </Button>
              </div>
              
              {items.map((item, index) => (
                <div key={index} className="flex gap-2 items-end">
                  <div className="flex-1 space-y-1">
                    <Input 
                      placeholder="Service Name (e.g. PAN Card Application)" 
                      value={item.description}
                      onChange={(e) => {
                        const newItems = [...items];
                        newItems[index].description = e.target.value;
                        setItems(newItems);
                      }}
                    />
                  </div>
                  <div className="w-24 space-y-1">
                    <Input 
                      type="number" 
                      placeholder="Amount" 
                      value={item.amount || ''}
                      onChange={(e) => {
                        const newItems = [...items];
                        newItems[index].amount = Number(e.target.value);
                        setItems(newItems);
                      }}
                    />
                  </div>
                  {invoiceType === "GST" && (
                    <div className="w-20 space-y-1">
                      <Input 
                        type="number" 
                        placeholder="GST %" 
                        value={item.gstRate || ''}
                        onChange={(e) => {
                          const newItems = [...items];
                          newItems[index].gstRate = Number(e.target.value);
                          setItems(newItems);
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Invoice Preview */}
        <div className="bg-white text-black p-8 rounded-lg shadow-lg" ref={componentRef}>
          <div className="flex justify-between border-b pb-4 mb-4">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 relative shrink-0">
                <img src="/logo.jpg" alt="Vardhman Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-blue-800">VARDHMAN</h1>
                <p className="text-sm font-semibold">Online Services</p>
                <p className="text-xs text-gray-500 mt-2">123 Main Street, MP, India</p>
                <p className="text-xs text-gray-500">Phone: +91 98765 43210</p>
              {invoiceType === "GST" && <p className="text-xs text-gray-500">GSTIN: 23ABCDE1234F1Z5</p>}
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-semibold text-gray-700">{invoiceType === "GST" ? "TAX INVOICE" : "RECEIPT"}</h2>
              <p className="text-sm mt-2"><span className="font-semibold">Date:</span> {new Date().toLocaleDateString()}</p>
              <p className="text-sm"><span className="font-semibold">Invoice #:</span> INV-{Math.floor(1000 + Math.random() * 9000)}</p>
            </div>
          </div>

          {selectedCustomer && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 border-b pb-1 mb-2">Billed To:</h3>
              <p className="font-bold">{selectedCustomer.name}</p>
              <p className="text-sm">{selectedCustomer.address}</p>
              <p className="text-sm">Ph: {selectedCustomer.mobileNumber}</p>
            </div>
          )}

          <Table className="mb-6">
            <TableHeader>
              <TableRow className="border-gray-300">
                <TableHead className="text-black font-bold">Description</TableHead>
                {invoiceType === "GST" && <TableHead className="text-black font-bold text-right">GST %</TableHead>}
                <TableHead className="text-black font-bold text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, i) => (
                <TableRow key={i} className="border-gray-200">
                  <TableCell>{item.description || "-"}</TableCell>
                  {invoiceType === "GST" && <TableCell className="text-right">{item.gstRate}%</TableCell>}
                  <TableCell className="text-right">₹{item.amount.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex justify-end pt-4 border-t border-gray-300">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              {invoiceType === "GST" && (
                <div className="flex justify-between text-sm">
                  <span>Tax:</span>
                  <span>₹{taxTotal.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-300">
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center text-xs text-gray-500">
            <p>Thank you for your business!</p>
            <p>This is a computer generated invoice and does not require a signature.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
