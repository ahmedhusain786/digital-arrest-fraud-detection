import type { Metadata } from 'next';
import {
  LayoutDashboard,
  MessageSquare,
  GraduationCap,
  UserCircle,
} from 'lucide-react';

import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { ScamDefenderLogo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

import './globals.css';

export const metadata: Metadata = {
  title: 'ScamDefender',
  description: 'Multi-Channel Digital Arrest & Fraud Scam Detection & Prevention',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2 p-2">
                <ScamDefenderLogo className="size-8 text-primary" />
                <span className="text-lg font-bold">ScamDefender</span>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/#" isActive>
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/education">
                    <GraduationCap />
                    <span>Educational Resources</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>

              <SidebarGroup className="mt-4">
                 <SidebarGroupLabel className="flex items-center gap-2">
                    <MessageSquare />
                    <span>Analysis Channels</span>
                 </SidebarGroupLabel>
              </SidebarGroup>
            </SidebarContent>
             <div className="mt-auto flex flex-col gap-2 p-2">
               <Button variant="outline" className="justify-start gap-2">
                 <Avatar className="size-6">
                   <AvatarImage src="https://picsum.photos/seed/user/32/32" alt="User" />
                   <AvatarFallback>U</AvatarFallback>
                 </Avatar>
                 <span className="text-sm">User Profile</span>
               </Button>
            </div>
          </Sidebar>
          <SidebarInset>{children}</SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
