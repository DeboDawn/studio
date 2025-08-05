"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileClock, FileUp, Home, Settings, User } from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";


const UploadHistory = () => (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton href="#" tooltip="sales-report-q1.xlsx" isActive={false}>
            <FileClock />
            <span data-ai-hint="sales report">sales-report-q1.xlsx</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton href="#" tooltip="user_data_2023.xlsx" isActive={false}>
            <FileClock />
            <span data-ai-hint="user data">user_data_2023.xlsx</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton href="#" tooltip="inventory_levels.xlsx" isActive={false}>
            <FileClock />
            <span data-ai-hint="inventory levels">inventory_levels.xlsx</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </>
  );

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-lg font-semibold font-headline">Chartastic</span>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-2">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/" isActive={pathname === "/"} tooltip="Dashboard">
                        <Home />
                        <span>Dashboard</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>

            <div className="mt-4 px-2 text-sm font-semibold text-muted-foreground">
                Upload History
            </div>
            <div className="mt-2">
                <UploadHistory />
            </div>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="Settings">
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Tooltip>
                <TooltipTrigger asChild>
                  <SidebarMenuButton href="#" tooltip="User Profile">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://placehold.co/40x40" data-ai-hint="woman smiling" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <span>Jane Doe</span>
                  </SidebarMenuButton>
                </TooltipTrigger>
                <TooltipContent side="right" align="center">
                  User Profile
                </TooltipContent>
              </Tooltip>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="w-full flex-1">
            </div>
            <Button variant="default" size="sm">
                <FileUp className="mr-2 h-4 w-4" />
                New Upload
            </Button>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
