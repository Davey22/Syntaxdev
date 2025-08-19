"use client";

import { useSession } from "next-auth/react";
import { redirect } from 'next/navigation';
import BountyList from '@/app/_partials/bounty/BountyList';
import NewBountyList from '@/app/_partials/bounty/new/BountyList';



export default function DashboardPage() {
  const { data: session, status } = useSession();
  

  

  if (!session) {
    // Jika middleware tidak bekerja, fallback untuk pengguna tanpa login
    redirect('/login');
  }


  
  return (
    <div style={{ textAlign: "left", marginTop: "8px" }}>
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Bounty For You</h1>
        <a
          href="#"
          className="text-blue-500 text-sm hover:underline"
        >
          See all
        </a>
      </div>
      <BountyList />
      <br></br>
      <div className="flex justify-between items-center mb-6" >
        <h1 className="text-3xl font-bold text-white">New Bounty</h1>
        <a
          href="#"
          className="text-blue-500 text-sm hover:underline"
        >
          See all
        </a>
      </div>
      <NewBountyList />
    </div>
  );
}
