'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Newspaper, Bookmark, PanelLeft, History } from 'lucide-react';
import type { FC, ReactNode } from 'react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout: FC<AppLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  const navItems = [
    { href: '/chat', icon: <Bot />, label: 'Obrolan', tooltip: 'Mengobrol dengan AI' },
    { href: '/history', icon: <History />, label: 'Riwayat', tooltip: 'Riwayat Obrolan' },
    { href: '/events', icon: <Newspaper />, label: 'Peristiwa Terkini', tooltip: 'Rangkum Peristiwa' },
    { href: '/bookmarks', icon: <Bookmark />, label: 'Markah', tooltip: 'Informasi Tersimpan' },
  ];

  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="p-4">
          <Link href="/chat" className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg">
              <Bot className="text-primary-foreground size-6" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-lg font-semibold tracking-tight text-primary group-data-[collapsible=icon]:hidden">
                Bahlil AI
              </h2>
            </div>
          </Link>
        </SidebarHeader>

        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href || (item.href === '/history' && pathname.startsWith('/history'))}
                    tooltip={{ children: item.tooltip }}
                    className="justify-start"
                  >
                    {item.icon}
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      
      <div className="flex flex-col w-full">
         <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
             <h1 className="font-semibold text-lg">{navItems.find(item => pathname.startsWith(item.href))?.label}</h1>
          </div>
        </header>
        <main className="flex-1 flex flex-col overflow-hidden">
           {children}
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
