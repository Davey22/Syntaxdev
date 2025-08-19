"use client";

import { useSession } from "next-auth/react";
import { redirect } from 'next/navigation';
import WalletData from '@/app/_partials/wallet/WalletData';


export default function pocketPage() {
  const { data: session, status } = useSession();
  

  

  if (!session) {
    // Jika middleware tidak bekerja, fallback untuk pengguna tanpa login
    redirect('/login');
  }


  
  return (
    <div style={{ textAlign: "left", marginTop: "8px" }}>
      
     <WalletData/>
    </div>
  );
}
