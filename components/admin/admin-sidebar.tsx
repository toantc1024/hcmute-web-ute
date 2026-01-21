"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, ChevronsUpDown, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { pkceService } from "@/features/auth/pkce.service";
import {
  adminNavConfig,
  filterNavByPermissions,
  type NavGroup,
  type NavItem,
} from "@/lib/sidebar-config";
import { extractPermissions } from "@/lib/permissions";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// Animation variants for Framer Motion
const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -10 },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

interface AdminSidebarProps {
  className?: string;
}

export function AdminSidebar({ className }: AdminSidebarProps) {
  const pathname = usePathname();
  const { user, clearAuth } = useAuthStore();
  const { state } = useSidebar();

  // Extract user permissions from groups
  const userPermissions = React.useMemo(() => {
    if (!user?.account?.groups) return new Set<string>();
    return extractPermissions(user.account.groups);
  }, [user?.account?.groups]);

  // Filter navigation based on permissions
  const filteredNav = React.useMemo(() => {
    return filterNavByPermissions(adminNavConfig, userPermissions);
  }, [userPermissions]);

  const handleLogout = async () => {
    clearAuth();
    window.location.href = pkceService.buildLogoutUrl();
  };

  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className={cn("border-r", className)}>
      {/* Header */}
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/admin" className="flex items-center gap-3">
                <motion.div
                  className="size-8 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src="/logo/square-logo.png"
                    alt="Logo"
                    className="size-6 object-contain"
                  />
                </motion.div>
                <AnimatePresence>
                  {!isCollapsed && (
                    <span className="font-semibold text-sm truncate">
                      HCMUTE
                      </span>
                  )}
                </AnimatePresence>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Navigation Content */}
      <SidebarContent>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredNav.map((group) => (
            <NavGroupSection
              key={group.title}
              group={group}
              pathname={pathname}
              isCollapsed={isCollapsed}
            />
          ))}
        </motion.div>
      </SidebarContent>

      {/* Footer with User Info */}
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <motion.div
                    className="size-8 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center flex-shrink-0 overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                  >
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.fullName}
                        className="size-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-semibold text-primary">
                        {user?.fullName?.charAt(0) || "A"}
                      </span>
                    )}
                  </motion.div>
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid flex-1 text-left text-sm leading-tight"
                      >
                        <span className="truncate font-semibold">
                          {user?.fullName || "Admin"}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {user?.account?.email || "admin@hcmute.edu.vn"}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {!isCollapsed && (
                    <ChevronsUpDown className="ml-auto size-4" />
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-xl"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <div className="size-8 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center overflow-hidden">
                      {user?.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={user.fullName}
                          className="size-full object-cover"
                        />
                      ) : (
                        <span className="text-sm font-semibold text-primary">
                          {user?.fullName?.charAt(0) || "A"}
                        </span>
                      )}
                    </div>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">
                        {user?.fullName || "Admin"}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {user?.account?.email || "admin@hcmute.edu.vn"}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-destructive focus:text-destructive cursor-pointer"
                >
                  <LogOut className="mr-2 size-4" />
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

interface NavGroupSectionProps {
  group: NavGroup;
  pathname: string;
  isCollapsed: boolean;
}

function NavGroupSection({
  group,
  pathname,
  isCollapsed,
}: NavGroupSectionProps) {
  return (
    <SidebarGroup>
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <SidebarGroupLabel className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
              {group.title}
            </SidebarGroupLabel>
          </motion.div>
        )}
      </AnimatePresence>
      <SidebarGroupContent>
        <SidebarMenu>
          {group.items.map((item) => (
            <NavMenuItem
              key={item.url}
              item={item}
              pathname={pathname}
              isCollapsed={isCollapsed}
            />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

interface NavMenuItemProps {
  item: NavItem;
  pathname: string;
  isCollapsed: boolean;
}

function NavMenuItem({ item, pathname, isCollapsed }: NavMenuItemProps) {
  const isActive =
    pathname === item.url ||
    (item.url !== "/admin" && pathname.startsWith(item.url));
  const Icon = item.icon;

  // If item has sub-items, render as collapsible
  if (item.items && item.items.length > 0) {
    return (
      <Collapsible asChild defaultOpen={isActive}>
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton
              tooltip={item.title}
              className={cn(
                "rounded-xl transition-all duration-200",
                isActive &&
                  "bg-primary text-primary-foreground hover:bg-primary/90",
              )}
            >
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Icon className="size-4" />
              </motion.div>
              <span>{item.title}</span>
              <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="ml-4 mt-1 space-y-1 border-l border-sidebar-border pl-4"
            >
              {item.items.map((subItem) => (
                <Link key={subItem.url} href={subItem.url}>
                  <motion.div
                    whileHover={{ x: 2 }}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-sm transition-colors",
                      pathname === subItem.url
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    {subItem.title}
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    );
  }

  // Regular menu item
  return (
    <motion.div variants={itemVariants}>
      <SidebarMenuItem>
        <Tooltip>
          <TooltipTrigger asChild>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip={item.title}
              className={cn(
                "rounded-xl transition-all duration-200",
                isActive &&
                  "bg-primary text-primary-foreground hover:bg-primary/90",
              )}
            >
              <Link href={item.url}>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="size-4" />
                </motion.div>
                <span>{item.title}</span>
                {item.badge && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full"
                  >
                    {item.badge}
                  </motion.span>
                )}
              </Link>
            </SidebarMenuButton>
          </TooltipTrigger>
          {isCollapsed && (
            <TooltipContent side="right">{item.title}</TooltipContent>
          )}
        </Tooltip>
      </SidebarMenuItem>
    </motion.div>
  );
}
