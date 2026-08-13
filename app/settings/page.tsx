import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Bell, Shield, Palette, Database, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Settings",
  description: "Configure your StockFlow dashboard preferences.",
};

export default function SettingsPage() {
  return (
    <DashboardShell title="Settings" subtitle="Manage your account and app preferences">
      <div className="max-w-2xl space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <CardTitle className="text-base">Profile</CardTitle>
            </div>
            <CardDescription>Your personal account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">First Name</label>
                <Input defaultValue="Saket" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Last Name</label>
                <Input defaultValue="Nigam" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Email Address</label>
              <Input defaultValue="saket@stockflow.io" type="email" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Role</label>
              <div className="flex items-center gap-2">
                <Input defaultValue="Administrator" disabled />
                <Badge>Admin</Badge>
              </div>
            </div>
            <Button size="sm">Save Profile</Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <CardTitle className="text-base">Notifications</CardTitle>
            </div>
            <CardDescription>Configure when you receive alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Low stock alerts", desc: "Notify when items fall below minimum", enabled: true },
              { label: "Out of stock alerts", desc: "Notify when items reach zero stock", enabled: true },
              { label: "New supplier added", desc: "Notify when a new supplier is registered", enabled: false },
              { label: "Weekly summary email", desc: "Receive weekly inventory summary", enabled: true },
            ].map((n) => (
              <div key={n.label} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium">{n.label}</p>
                  <p className="text-xs text-muted-foreground">{n.desc}</p>
                </div>
                <Badge variant={n.enabled ? "default" : "outline"} className="text-xs">
                  {n.enabled ? "On" : "Off"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-muted-foreground" />
              <CardTitle className="text-base">Security</CardTitle>
            </div>
            <CardDescription>Manage your password and security settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Current Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">New Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <Button size="sm" variant="outline">Change Password</Button>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
