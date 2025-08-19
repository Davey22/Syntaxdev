"use client";

import { useSession } from "next-auth/react";
import { redirect } from 'next/navigation';
import WorkSpace from '@/app/_partials/Work/WorkSpace';


export default function SearchPage() {
  const { data: session, status } = useSession();
  

  

  if (!session) {
    // Jika middleware tidak bekerja, fallback untuk pengguna tanpa login
    redirect('/login');
  }


  
  return (
    <div style={{ textAlign: "left", marginTop: "8px" }}>
      
     <WorkSpace/>
    </div>
  );
}
