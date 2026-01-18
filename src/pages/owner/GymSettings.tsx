import AdminLayout from "../../components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check, Info } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export default function GymSettings() {
  return (
    <AdminLayout title="Gym Settings">
      <div className="grid gap-6 max-w-4xl">

        {/* BASIC INFO */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Update your gym's public profile and contact details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="gymName">Gym Name</Label>
              <Input id="gymName" defaultValue="FitZone Fitness Center" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Tagline / Description</Label>
              <Textarea id="description" placeholder="Enter a brief description of your gym..." />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Primary Phone</Label>
                <Input id="phone" defaultValue="+1 (555) 123-4567" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp">WhatsApp Number</Label>
                <Input id="whatsapp" defaultValue="+1 (555) 123-4567" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="info@fitzone.com" />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Changes</Button>
          </CardFooter>
        </Card>

        {/* LOCATION */}
        <Card>
          <CardHeader>
            <CardTitle>Location & Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Street Address</Label>
              <Input id="address" defaultValue="123 Fitness Street" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" defaultValue="New York" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" defaultValue="NY" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">ZIP Code</Label>
                <Input id="zip" defaultValue="10001" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maps">Google Maps URL</Label>
              <Input id="maps" placeholder="https://maps.google.com/..." />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Update Location</Button>
          </CardFooter>
        </Card>

        {/* OPERATING HOURS */}
        <Card>
          <CardHeader>
            <CardTitle>Operating Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                <div key={day} className="flex items-center gap-4">
                  <div className="w-24 font-medium">{day}</div>
                  <Input className="w-32" type="time" defaultValue="05:00" />
                  <span>to</span>
                  <Input className="w-32" type="time" defaultValue="23:00" />
                  <div className="flex items-center space-x-2 ml-auto">
                    <Switch id={`${day}-open`} checked={true} />
                    <Label htmlFor={`${day}-open`}>Open</Label>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Hours</Button>
          </CardFooter>
        </Card>
      </div>
    </AdminLayout>
  );
}
