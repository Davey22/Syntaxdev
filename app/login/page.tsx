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

          if (userData && userData.isnew === true) {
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
        <title>SyntaxHunt</title>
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
      </Head>

      <div className="flex flex-col min-h-screen text-white" style={{ backgroundColor: '#09090B' }}>
        {/* Main Container */}
        <div className="flex flex-grow items-center justify-center">
          <div className="w-full max-w-md p-8 space-y-6">
            {/* Header */}
            <h1 className="text-2xl font-semibold text-center">Sign in to your account</h1>
            <p className="text-sm text-center text-gray-400">
            Welcome back! Please sign in to continue
            </p>

            {/* Buttons */}
            <div className="w-full max-w-sm space-y-4">
        <button onClick={() => signIn("google")} className="flex items-center justify-center w-full bg-indigo-500  hover:bg-indigo-700 text-white px-4 py-3 rounded-lg transition">
          <span className="mr-3">
          <img src = "https://raw.githubusercontent.com/RizkyDaffy/SyntaxHunt/a64fca2a1410cfdab12eefca25bcef14f660fa60/assets/svg/google.svg" className="w-5 h-5" alt="Google"/>
          </span>
          Continue with Google
        </button>

        <button onClick={() => signIn("github")} className="flex items-center justify-center w-full bg-[#09090B] outline outline-2 outline-[#47474C] hover:outline-indigo-500 hover:bg-gray-700 py-2 rounded transition">
          <span className="mr-3">
          <img src = "https://raw.githubusercontent.com/RizkyDaffy/SyntaxHunt/89ef7e46bd214ae958573cd8fe3b82286cdfe30e/assets/svg/github.svg" className="w-5 h-5" alt="Github"/>
          </span>
          Continue with Github
        </button>
      </div>
            
          </div>
        </div>

        {/* Footer: Always Sticks to Bottom */}
        <footer className="w-full mt-auto">
          <hr className="border-gray-600" />
          <p className="text-center text-sm text-gray-400 my-4">
            Don’t have an account?{' '}
            <Link href="/join" className="text-indigo-500 hover:underline">
              Sign up
            </Link>
          </p>
        </footer>
      </div>

    </>
  );
}
