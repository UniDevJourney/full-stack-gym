import AdminLayout from "../../components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";

export default function PlanManagement() {
  const plans = [
    { name: "Monthly", price: "$50", duration: "1 month", subscribers: "45", status: "Active" },
    { name: "Quarterly", price: "$135", duration: "3 months", subscribers: "78", status: "Active" },
    { name: "Yearly", price: "$480", duration: "12 months", subscribers: "32", status: "Active" }
  ];

  return (
    <AdminLayout title="Plan Management">
      <div className="space-y-6">

        <div className="flex justify-between items-center">
          <div className="text-muted-foreground">Manage subscription plans and pricing.</div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* ADD/EDIT PLAN FORM */}
          <Card className="lg:col-span-1 h-fit">
            <CardHeader>
              <CardTitle>Add New Plan</CardTitle>
              <CardDescription>Create a new subscription tier.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Plan Name</Label>
                <Input id="name" placeholder="e.g. Monthly Premium" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input id="price" type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Months</Label>
                  <Input id="duration" type="number" placeholder="1" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="features">Features</Label>
                <Textarea id="features" placeholder="List features, one per line..." className="min-h-[100px]" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost">Cancel</Button>
              <Button>Save Plan</Button>
            </CardFooter>
          </Card>

          {/* EXISTING PLANS TABLE */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Existing Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Plan Name</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Subscribers</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {plans.map((plan, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{plan.name}</TableCell>
                      <TableCell>{plan.price}</TableCell>
                      <TableCell>{plan.duration}</TableCell>
                      <TableCell>{plan.subscribers}</TableCell>
                      <TableCell>
                        <Badge variant={plan.status === "Active" ? "default" : "secondary"}>
                          {plan.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="destructive" size="sm">Delete</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
