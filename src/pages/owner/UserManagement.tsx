import AdminLayout from "../../components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Plus, Filter, MoreHorizontal, FileDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function UserManagement() {
  const users = [
    { name: "John Doe", email: "john@email.com", phone: "+1234567890", plan: "Quarterly", start: "2024-01-15", expiry: "2024-04-15", status: "Active" },
    { name: "Jane Smith", email: "jane@email.com", phone: "+1234567891", plan: "Yearly", start: "2023-12-01", expiry: "2024-12-01", status: "Active" },
    { name: "Bob Johnson", email: "bob@email.com", phone: "+1234567892", plan: "Monthly", start: "2024-02-20", expiry: "2024-03-20", status: "Expired" },
    { name: "Alice Brown", email: "alice@email.com", phone: "+1234567893", plan: "Quarterly", start: "2024-01-10", expiry: "2024-04-10", status: "Active" },
    { name: "Charlie Wilson", email: "charlie@email.com", phone: "+1234567894", plan: "Monthly", start: "2024-02-01", expiry: "2024-03-01", status: "Active" }
  ];

  return (
    <AdminLayout title="User Management">
      <div className="space-y-6">

        <div className="flex justify-between items-center">
          <div className="text-muted-foreground">Manage your gym members and their subscriptions.</div>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add New User
          </Button>
        </div>

        {/* FILTERS */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users by name or email..." className="pl-9" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
                <Button variant="outline"><FileDown className="mr-2 h-4 w-4" /> Export</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* USER LIST TABLE */}
        <Card>
          <CardHeader className="px-6 py-4 border-b">
            <CardTitle>Member List</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Expiry</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.plan}</Badge>
                    </TableCell>
                    <TableCell>{user.start}</TableCell>
                    <TableCell>{user.expiry}</TableCell>
                    <TableCell>
                      <Badge variant={user.status === "Active" ? "default" : "destructive"}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View details</DropdownMenuItem>
                          <DropdownMenuItem>Edit user</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete user</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
