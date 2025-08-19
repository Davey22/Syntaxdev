import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import Link from 'next/link';

import {
  Folder,
  ChevronDown,
  ChevronUp,
  MoreHorizontal,
  LogOut,
  Home,
  CreditCard,
  Inbox,
  MessageCircle,
  Bell,
  Settings,
  Search,
  HelpCircle,
  BriefcaseBusiness,
  Send,
  MessageCircleCode,
  Trophy,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarFooter,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuAction,
  SidebarMenuBadge,
} from "@/components/ui/sidebar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export function AppSidebar() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <Sidebar>
      <SidebarContent>
        {/* Main Application Menu */}
        <SidebarGroup>
  <SidebarGroupLabel>Platform</SidebarGroupLabel>
  <SidebarGroupContent>
    <SidebarMenu>
      {/* Dashboard */}
      <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <Link href="/app">
            <Home />
            <span>Dashboard</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>

      {/* Bounty */}
      <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <Link href="/search">
            <Search />
            <span>Search Bounty</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>

      {/* Pockets */}
      <SidebarMenuItem>
  <SidebarMenuButton asChild>
    <Link href="/pocket">
      <Inbox />
      <span>Pockets</span>
    </Link>
  </SidebarMenuButton>
  {/* Dropdown for additional actions */}
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <SidebarMenuAction>
        <MoreHorizontal />
      </SidebarMenuAction>
    </DropdownMenuTrigger>
    <DropdownMenuContent side="right" align="start">
      <DropdownMenuItem>
        <span>Topup</span>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <span>Withdraw</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</SidebarMenuItem>


      {/* Workspace */}
      <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <Link href="/work">
            <Folder />
            <span>Workspace</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>

      

      
      {/* Message */}
      <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <Link href="/notify">
            <Bell />
            <span>Notifications</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroupContent>
</SidebarGroup>

        

{/* 3rd Menu */}
<SidebarGroup>
          <SidebarGroupLabel>Help Center</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
             
             {/*Community Section*/}
             <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <a href="#">
            <HelpCircle />
            <span>Help Center</span>
          </a>
        </SidebarMenuButton>
      </SidebarMenuItem>
      
         {/*Leaderboard*/}
         <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <a href="#">
            <Send />
            <span>Feedback</span>
          </a>
        </SidebarMenuButton>
      </SidebarMenuItem>

      {/*Become Developers*/}

      <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <a href="#">
            <BriefcaseBusiness />
            <span>Career</span>
          </a>
        </SidebarMenuButton>
      </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        </SidebarContent>





        {/* Username Section */}
        <SidebarFooter>
  <SidebarMenu>
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton>
            <div className="flex items-center gap-2">
              <img
                src={session?.user?.image || "/default-avatar.png"}
                alt="User Avatar"
                className="h-8 w-8 rounded-full bg-gray-500"
              />
              <div>
                <p className="text-sm">{session?.user?.name || "Blenz Studio"}</p>
                <p className="text-xs text-gray-400">
                  {session?.user?.email || "studioblenz@gmail.com"}
                </p>
              </div>
              <ChevronUp className="ml-auto h-4 w-4 text-gray-500" />
            </div>
          </SidebarMenuButton>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="top"
          align="end"
          className="w-[--radix-popper-anchor-width] bg-[#18181b] shadow-lg rounded-lg border border-[#27272b]"
        >
          <Link href="/setting">
          <DropdownMenuItem>
            <Settings className="h-4 w-4 text-gray-500" />
            <span className="ml-2">Account</span>
          </DropdownMenuItem></Link>
          <DropdownMenuItem>
            <CreditCard className="h-4 w-4 text-gray-500" />
            <span className="ml-2">Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Bell className="h-4 w-4 text-gray-500" />
            <span className="ml-2">Notifications</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => signOut()} className="text-red-500">
            <LogOut className="h-4 w-4" />
            <span className="ml-2">Sign out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  </SidebarMenu>
</SidebarFooter>
    
    </Sidebar>
  );
}
