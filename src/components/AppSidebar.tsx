'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { engineeringBranches, semesters } from '@/lib/data';
import { BookOpen, Compass, BookText, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function AppSidebar() {
  const searchParams = useSearchParams();
  const currentBranch = searchParams.get('branch');
  const currentSemester = searchParams.get('semester');
  const query = searchParams.get('q');

  const getLink = (branch?: string, semester?: number) => {
    const params = new URLSearchParams();
    if (branch) {
      params.set('branch', branch);
    }
    if (semester) {
      params.set('semester', semester.toString());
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
                SPPU NotesHub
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
                <span>All Notes</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {engineeringBranches.map((branch) => (
            <Collapsible key={branch} asChild defaultOpen={branch === currentBranch}>
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <div className="group/trigger w-full">
                        <SidebarMenuButton
                            isActive={currentBranch === branch}
                            tooltip={branch}
                            className="w-full justify-between"
                        >
                            <div className="flex items-center gap-2">
                                <BookText />
                                <span>{branch}</span>
                            </div>
                            <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]/trigger:rotate-90" />
                        </SidebarMenuButton>
                    </div>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {semesters.map((sem) => (
                      <SidebarMenuSubItem key={sem}>
                        <SidebarMenuSubButton
                          asChild
                          isActive={
                            currentBranch === branch &&
                            currentSemester === sem.toString()
                          }
                        >
                          <Link href={getLink(branch, sem)}>
                            <span>Semester {sem}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
