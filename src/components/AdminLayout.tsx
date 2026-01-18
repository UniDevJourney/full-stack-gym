import { ReactNode } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
  const menuItems = [
    { label: "Dashboard", path: "/owner/dashboard" },
    { label: "Plan Management", path: "/owner/plans" },
    { label: "User Management", path: "/owner/users" },
    { label: "Payments", path: "/owner/payments" },
    { label: "Gym Settings", path: "/owner/settings" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-900 text-white min-h-screen fixed left-0 top-0 flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <div className="font-bold text-xl tracking-wider">ADMIN PANEL</div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link href={item.path}>
                  <div className="block px-6 py-3 cursor-pointer hover:bg-gray-800 transition-colors text-sm font-medium">
                    {item.label}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <Link href="/">
            <Button variant="ghost" className="w-full text-white hover:text-white hover:bg-gray-800 justify-start">
              Logout
            </Button>
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="ml-64 flex-1 flex flex-col min-w-0">
        {/* TOP BAR */}
        <header className="bg-white border-b h-16 flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-xl font-bold">{title}</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600">Owner Profile</span>
            <Avatar>
              <AvatarFallback>OP</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <div className="p-8 flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
