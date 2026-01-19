'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { engineeringBranches } from '@/lib/data';
import { BookOpen, Compass, BookText } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export function AppSidebar() {
  const searchParams = useSearchParams();
  const currentBranch = searchParams.get('branch');
  const query = searchParams.get('q');

  const getLink = (branch?: string) => {
    const params = new URLSearchParams();
    if (branch) {
      params.set('branch', branch);
    }
    if (query) {
      params.set('q', query);
    }
    const queryString = params.toString();
    return `/${queryString ? `?${queryString}` : ''}`;
  }

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-semibold">
                NexusNotes
            </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={!currentBranch}
              tooltip="Browse all notes"
            >
              <Link href={getLink()}>
                <Compass />
                <span>All Branches</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {engineeringBranches.map((branch) => (
            <SidebarMenuItem key={branch}>
              <SidebarMenuButton
                asChild
                isActive={currentBranch === branch}
                tooltip={branch}
              >
                <Link href={getLink(branch)}>
                  <BookText />
                  <span>{branch}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
