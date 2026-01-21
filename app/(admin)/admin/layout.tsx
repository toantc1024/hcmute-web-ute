"use client";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AuthGuard } from "@/components/auth/auth-guard";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <TooltipProvider>
        <SidebarProvider>
          <div className="min-h-screen bg-background w-full flex">
            {/* Background decorations */}
            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 via-primary/10 to-transparent rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-primary/5 via-primary/10 to-transparent rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-to-r from-chart-1/5 to-chart-2/5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
            </div>

            <AdminSidebar />

            <SidebarInset>
              {/* Top header with trigger */}
              <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4" />
                <div className="flex-1" />
              </header>

              {/* Main content */}
              <main className={cn("flex-1", "min-h-[calc(100vh-4rem)]")}>
                <div className="p-6 lg:p-8">{children}</div>
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </TooltipProvider>
    </AuthGuard>
  );
}
