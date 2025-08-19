"use client";

import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { useSession } from "next-auth/react";
import { AppSidebar } from "@/app/_partials/app-sidebar"
import { ThemeProvider } from "@/components/ui/theme-provider"
import { redirect } from 'next/navigation'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Separator } from "@/components/ui/separator"

import loadingSection from "@/app/_partials/loadingSection";

export default function Layout({ children }: { children: React.ReactNode }) {

    const { data: session, status } = useSession();

    if (!session) {
      // Jika middleware tidak bekerja, fallback untuk pengguna tanpa login
      redirect('/login');
    }
  
  
    if (status === "loading") {
        return (
          <div className="flex flex-col justify-center items-center h-screen w-screen bg-black text-white">
          {loadingSection()}
          </div>
        );
      }

  return (
    <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
    <SidebarProvider>
      <AppSidebar />
      
      <SidebarInset>
      <header className="flex bg-[#1c1c1c] h-16 shrink-0 items-center gap-2 border-b">
          <div className="flex items-center gap-2 px-3">
          <SidebarTrigger />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Dashboard
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>SyntaxHunt</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
      
        
        <div className="flex flex-1 bg-[#040404] flex-col gap-4 p-4">
        {children}
        </div>
        </SidebarInset>
    </SidebarProvider></ThemeProvider>
  )
}
