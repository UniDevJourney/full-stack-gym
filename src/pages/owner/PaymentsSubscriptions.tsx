import AdminLayout from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PaymentsSubscriptions() {
  const stats = [
    { label: "Total Revenue", value: "$45,231" },
    { label: "This Month", value: "$5,340" },
    { label: "Pending", value: "$1,200" },
    { label: "Avg Per User", value: "$45" }
  ];

  const payments = [
    { id: "TXN001234", name: "John Doe", plan: "Quarterly", amount: "$135", date: "2024-03-15", method: "Card", status: "Completed" },
    { id: "TXN001235", name: "Jane Smith", plan: "Yearly", amount: "$480", date: "2024-03-14", method: "Card", status: "Completed" },
    { id: "TXN001236", name: "Bob Johnson", plan: "Monthly", amount: "$50", date: "2024-03-14", method: "Cash", status: "Completed" },
    { id: "TXN001237", name: "Alice Brown", plan: "Quarterly", amount: "$135", date: "2024-03-13", method: "Card", status: "Pending" },
    { id: "TXN001238", name: "Charlie Wilson", plan: "Monthly", amount: "$50", date: "2024-03-12", method: "Card", status: "Failed" }
  ];

  return (
    <AdminLayout title="Payments & Subscriptions">
      <div className="space-y-6">

        {/* SUMMARY STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FILTERS */}
        <Card>
          <CardContent className="p-4 flex flex-wrap gap-4">
            <Input type="date" className="w-auto" />
            <Input type="date" className="w-auto" />
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Payment Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary">Apply Filters</Button>
          </CardContent>
        </Card>

        {/* PAYMENT HISTORY */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{payment.id}</TableCell>
                    <TableCell className="font-medium">{payment.name}</TableCell>
                    <TableCell>{payment.plan}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>{payment.method}</TableCell>
                    <TableCell>
                      <Badge variant={
                        payment.status === "Completed" ? "default" :
                          payment.status === "Pending" ? "secondary" : "destructive"
                      }>
                        {payment.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Receipt</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
