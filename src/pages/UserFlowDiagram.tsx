import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, ArrowDown, User, Monitor, CreditCard, CheckCircle, LogIn, LayoutDashboard, Settings, Users, BarChart } from "lucide-react";

export default function UserFlowDiagram() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">System User Flows</h1>
        <p className="text-muted-foreground text-lg">Visualizing the journey for both public users and gym owners.</p>
        <Link href="/">
          <Button variant="outline" className="mt-6">Return Home</Button>
        </Link>
      </div>

      <div className="max-w-6xl w-full space-y-16">

        {/* PUBLIC FLOW */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <User className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold">Public User Flow</h2>
          </div>

          <div className="relative flex flex-wrap justify-center gap-8 items-stretch">
            {/* Step 1 */}
            <Card className="w-64 border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Landing Page</CardTitle>
                <CardDescription>Entry Point</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Hero Section, Features, Testimonials
              </CardContent>
            </Card>

            <div className="flex items-center text-gray-300"><ArrowRight size={32} /></div>

            {/* Step 2 */}
            <Card className="w-64 border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Browse Plans</CardTitle>
                <CardDescription>Discovery</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Pricing Cards, Comparison
              </CardContent>
            </Card>

            <div className="flex items-center text-gray-300"><ArrowRight size={32} /></div>

            {/* Step 3 */}
            <Card className="w-64 border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Checkout</CardTitle>
                <CardDescription>Conversion</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Payment Form, Validation
              </CardContent>
            </Card>

            <div className="flex items-center text-gray-300"><ArrowRight size={32} /></div>

            {/* Step 4 */}
            <Card className="w-64 border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow bg-green-50/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-green-700">Success</CardTitle>
                <CardDescription>Completion</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-green-600">
                Confirmation, Welcome Email
              </CardContent>
            </Card>
          </div>
        </section>

        {/* OWNER FLOW */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <LayoutDashboard className="h-8 w-8 text-blue-600" />
            <h2 className="text-2xl font-bold">Owner Admin Flow</h2>
          </div>

          <div className="bg-white p-8 rounded-xl border shadow-sm">
            <div className="flex justify-center mb-8">
              <div className="flex flex-col items-center">
                <div className="p-4 bg-blue-100 rounded-full mb-4">
                  <LogIn className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold">Login</h3>
                <p className="text-xs text-muted-foreground">Authentication</p>
              </div>
            </div>

            <div className="flex justify-center mb-8">
              <ArrowDown className="text-gray-300" />
            </div>

            <div className="flex justify-center mb-12">
              <Card className="w-96 text-center border-blue-200 bg-blue-50/30">
                <CardHeader>
                  <CardTitle>Admin Dashboard</CardTitle>
                  <CardDescription>Central Hub</CardDescription>
                </CardHeader>
              </Card>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <CardHeader>
                  <div className="mx-auto p-2 bg-gray-100 rounded-lg mb-2"><Users className="h-5 w-5" /></div>
                  <CardTitle className="text-base">User Mgmt</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">Add, Edit, Filter Users</CardContent>
              </Card>

              <Card className="text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <CardHeader>
                  <div className="mx-auto p-2 bg-gray-100 rounded-lg mb-2"><BarChart className="h-5 w-5" /></div>
                  <CardTitle className="text-base">Analytics</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">Revenue, Growth Stats</CardContent>
              </Card>

              <Card className="text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <CardHeader>
                  <div className="mx-auto p-2 bg-gray-100 rounded-lg mb-2"><CreditCard className="h-5 w-5" /></div>
                  <CardTitle className="text-base">Payments</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">History, Invoices</CardContent>
              </Card>

              <Card className="text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <CardHeader>
                  <div className="mx-auto p-2 bg-gray-100 rounded-lg mb-2"><Settings className="h-5 w-5" /></div>
                  <CardTitle className="text-base">Settings</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">Gym Info, Hours</CardContent>
              </Card>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
