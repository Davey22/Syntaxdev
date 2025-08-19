"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";


const SuccessVerification = () => {
    const router = useRouter();
    const navigateToNextPage = () => {
        router.push("/setup?page=2"); // Navigasi ke halaman kedua
      };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="w-full max-w-sm text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="bg-[#3232D3] p-6 rounded-full">
            <CheckCircle className="h-16 w-16 text-white" />
          </div>
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Success</h1>
          <p className="text-sm text-gray-400">
          You did it! You've successfully created an account. Now, go ahead and continue to the next page.
          </p>
        </div>

        {/* Notification Box */}
        <Card className="p-4 bg-gray-900 text-gray-300">
          <p className="flex items-center text-sm">
          <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 mr-2 text-gray-400"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M18 10A8 8 0 11.001 10 8 8 0 0118 10zM9 9V5a1 1 0 012 0v4a1 1 0 01-2 0zm1 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"
          clipRule="evenodd"
        />
      </svg>
      First, let's take a moment to set up your account.
          </p>
        </Card>

        {/* Button */}
        <Button
          className="w-full bg-[#3232D3] hover:bg-[#3e3ec8] font-bold"
          onClick={navigateToNextPage} 
        >Let's Goooo</Button>
      </div>
    </div>
  );
};

export default SuccessVerification;
