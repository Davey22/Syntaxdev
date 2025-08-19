"use client";
import { signIn } from "next-auth/react";
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useEffect } from "react";
import loadingSection from "@/app/_partials/loadingSection";

export default function Signup() {

  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated" && session) {
      const userName = session.user.name; // Ambil username dari session

      // Panggil API untuk cek data pengguna berdasarkan username
      const checkUserStatus = async () => {
        try {
          const res = await fetch(`/api/users?userName=${userName}`);
          const userData = await res.json();

          if (userData && userData.isnew === false) {
            // Jika isnew adalah false, redirect ke /setup
            router.push("/setup");
          } else {
            // Jika isnew bukan false, redirect ke /app
            router.push("/app");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      };

      checkUserStatus();
    }
  }, [status, session, router]);

  // Tambahkan pengecekan loading
  if (status === "loading") {
    return (
      <div className="flex flex-col justify-center items-center h-screen w-screen bg-black text-white">
      {loadingSection()}
      </div>
    );
  }


  // Ketika user sudah login tapi redirect belum selesai
  if (status === "authenticated") {
    return (
      <div className="flex flex-col justify-center items-center h-screen w-screen bg-black text-white">
      {loadingSection()}
      </div>
    );
  }


  return (
    <>
     <Head>
        <title>Join Page</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script src="https://cdn.tailwindcss.com"></script>
        <script
          type="module"
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"
        ></script>
        <script
          noModule
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"
        ></script>
        <style>{`
          body {
            background-color: #09090B;
          }
          .infoion {
            font-size: 64px;
          }
        `}</style>
      </Head>

      <div className="flex items-center justify-center min-h-screen text-white" style={{ backgroundColor: '#09090B' }}>
        {/* Main Container */}
        <div className="w-full max-w-md p-8 space-y-6">
          {/* Header */}
          <h1 className="text-2xl font-bold text-center">Let’s Be A Hunters</h1>
          <p className="text-sm text-center text-gray-400">
          Let's Start Your First Journey and earn With Us,  
          </p>

          {/* Social Login Buttons */}
          <div className="space-y-4">
            {/* Google Button */}
            <button onClick={() => signIn("google")} className="flex items-center justify-center w-full bg-indigo-500  hover:bg-indigo-700 text-white px-4 py-3 space-x-3 rounded-lg transition">
            <img src = "https://raw.githubusercontent.com/RizkyDaffy/SyntaxHunt/a64fca2a1410cfdab12eefca25bcef14f660fa60/assets/svg/google.svg" className="w-5 h-5" alt="Google"/>
            <span>Continue With Google</span>
            </button>

            {/* Github Button */}
            <button onClick={() => signIn("github")} className="flex items-center justify-center w-full bg-[#09090B] outline outline-2 outline-[#47474C] hover:outline-indigo-500 hover:bg-gray-700 py-3 rounded text-white space-x-3 border border-gray-700">
            <img src = "https://raw.githubusercontent.com/RizkyDaffy/SyntaxHunt/89ef7e46bd214ae958573cd8fe3b82286cdfe30e/assets/svg/github.svg" className="w-5 h-5" alt="Google"/>
            <span>Continue With Github</span>
            </button>
          </div>

        

          {/* Footer Information */}
          <div className="mt-4 p-4 bg-gray-800 rounded text-gray-400 text-sm flex items-start space-x-2">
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
      <p>
      We'll send a verification code to your email address. Or if you already have an account{' '}
              <Link href="/login" className="text-indigo-500 hover:underline">
              Log in here
              </Link>.
            </p>
          </div>


          
        </div>
      </div>
    </>
  );
}
