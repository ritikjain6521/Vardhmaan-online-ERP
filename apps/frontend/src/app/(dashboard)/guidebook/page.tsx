import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, Receipt, Briefcase, FileText, Banknote } from "lucide-react";

export default function GuidebookPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">ERP Guidebook</h2>
        <p className="text-muted-foreground mt-2">
          Welcome to your ERP Guidebook. Follow these step-by-step instructions to get the most out of your system.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="bg-background/50 backdrop-blur border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Users className="h-6 w-6 text-blue-500" /> 1. Customer Management
            </CardTitle>
            <CardDescription>How to add and manage customers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p><strong>Step 1:</strong> Navigate to the <strong>Customers</strong> tab on the left sidebar.</p>
            <p><strong>Step 2:</strong> Click the <strong>Add Customer</strong> button to create a new profile. Fill in the required details like Name, Mobile Number, and Address.</p>
            <p><strong>Step 3:</strong> You can view detailed information, edit their profiles, or attach scanned documents (Aadhaar, PAN) directly to their profile.</p>
            <p className="text-muted-foreground bg-muted p-3 rounded">
              <em>Tip: Always ensure the mobile number is correct as it is used for sending notifications and billing receipts.</em>
            </p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Receipt className="h-6 w-6 text-green-500" /> 2. Accounting & Transactions
            </CardTitle>
            <CardDescription>Track income, expenses, and kiosk settlements.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p><strong>Step 1:</strong> Go to the <strong>Accounting</strong> module.</p>
            <p><strong>Step 2:</strong> Use the <strong>Add Transaction</strong> button to record money moving in or out. Select the type: Income, Expense, Transfer, or Kiosk Settlement.</p>
            <p><strong>Step 3:</strong> The <strong>Ledger</strong> tab allows you to view historical transactions and filter by date or type.</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur border-l-4 border-l-purple-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <FileText className="h-6 w-6 text-purple-500" /> 3. Billing & Invoicing
            </CardTitle>
            <CardDescription>Generate receipts and invoices for your services.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p><strong>Step 1:</strong> Navigate to <strong>Billing</strong> in the sidebar.</p>
            <p><strong>Step 2:</strong> Select an existing customer from the dropdown. The billing address will auto-populate.</p>
            <p><strong>Step 3:</strong> Add items to the invoice (e.g., PAN Card Service, Printouts) with their respective amounts.</p>
            <p><strong>Step 4:</strong> Click <strong>Print Bill</strong> to open the print dialog and hand the receipt to the customer.</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur border-l-4 border-l-orange-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Banknote className="h-6 w-6 text-orange-500" /> 4. Udhaar (Borrow) Module
            </CardTitle>
            <CardDescription>Manage customer credit and pending payments.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p><strong>Step 1:</strong> Go to the <strong>Borrows</strong> section.</p>
            <p><strong>Step 2:</strong> Click <strong>Add Borrow</strong>. Select a customer and enter the amount they owe for a service.</p>
            <p><strong>Step 3:</strong> The status will default to <em>Pending</em>.</p>
            <p><strong>Step 4:</strong> When the customer pays back, click the <strong>Update Status</strong> button on their record and change it to <em>Received</em>.</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur border-l-4 border-l-yellow-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Briefcase className="h-6 w-6 text-yellow-500" /> 5. Services & Tasks
            </CardTitle>
            <CardDescription>Track service applications and internal team tasks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p><strong>Services:</strong> Use this to track customer applications (e.g., Passport, Voter ID) through various stages like <em>Processing</em> to <em>Completed</em>.</p>
            <p><strong>Tasks:</strong> If enabled in settings, use the Kanban board to assign internal tasks to your employees and track daily shop operations.</p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
