"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";
import api from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CustomerDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: customer, isLoading, error } = useQuery({
    queryKey: ["customer", id],
    queryFn: async () => {
      const res = await api.get(`/customers/${id}`);
      return res.data;
    },
  });

  if (isLoading) return <div className="p-8 text-center">Loading customer details...</div>;
  if (error || !customer) return <div className="p-8 text-center text-red-500">Failed to load customer</div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Customer Details</h2>
            <p className="text-muted-foreground">{customer.customerId}</p>
          </div>
        </div>
        <Link href={`/customers/${id}/edit`}>
          <Button className="flex items-center gap-2">
            <Edit className="h-4 w-4" /> Edit Customer
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-background/50 backdrop-blur">
          <CardHeader>
            <CardTitle>Personal Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="text-sm text-muted-foreground">Name</span>
              <p className="font-medium">{customer.name}</p>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Mobile Number</span>
              <p className="font-medium">{customer.mobileNumber}</p>
            </div>
            {customer.whatsappNumber && (
              <div>
                <span className="text-sm text-muted-foreground">WhatsApp Number</span>
                <p className="font-medium">{customer.whatsappNumber}</p>
              </div>
            )}
            {customer.email && (
              <div>
                <span className="text-sm text-muted-foreground">Email</span>
                <p className="font-medium">{customer.email}</p>
              </div>
            )}
            <div>
              <span className="text-sm text-muted-foreground">Gender</span>
              <p className="font-medium">{customer.gender}</p>
            </div>
            {customer.dob && (
              <div>
                <span className="text-sm text-muted-foreground">Date of Birth</span>
                <p className="font-medium">{new Date(customer.dob).toLocaleDateString()}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur">
          <CardHeader>
            <CardTitle>Identity & Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="text-sm text-muted-foreground">Address</span>
              <p className="font-medium">{customer.address}</p>
            </div>
            {customer.aadhaarNumber && (
              <div>
                <span className="text-sm text-muted-foreground">Aadhaar Number</span>
                <p className="font-medium">{customer.aadhaarNumber}</p>
              </div>
            )}
            {customer.panNumber && (
              <div>
                <span className="text-sm text-muted-foreground">PAN Number</span>
                <p className="font-medium">{customer.panNumber}</p>
              </div>
            )}
            {customer.samagraId && (
              <div>
                <span className="text-sm text-muted-foreground">Samagra ID</span>
                <p className="font-medium">{customer.samagraId}</p>
              </div>
            )}
            {customer.familyId && (
              <div>
                <span className="text-sm text-muted-foreground">Family ID</span>
                <p className="font-medium">{customer.familyId}</p>
              </div>
            )}
            {customer.customerNotes && (
              <div>
                <span className="text-sm text-muted-foreground">Notes</span>
                <p className="font-medium">{customer.customerNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
