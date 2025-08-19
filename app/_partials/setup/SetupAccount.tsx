"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SetupAccount() {
  const router = useRouter();
  const navigateToNextPage = () => {
      router.push("/setup?page=3"); // Navigasi ke halaman kedua
    };

  const [isModalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div className="flex items-center justify-center min-h-screen text-white bg-[#09090B]">
      <div className="w-full max-w-md p-8 space-y-6 text-center">
        <h1 className="text-2xl font-bold">What is SyntaxHunt</h1>
        <div className="p-4 bg-gray-900 border border-gray-700 rounded text-left">
          <div className="flex items-start space-x-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 text-indigo-500"
              style={{ width: "4.5rem" }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <div>
              <h2 className="text-lg font-semibold">Bounty Hunter</h2>
              <p className="text-sm text-gray-400">
              If you've heard of bug hunters or bounty hunters and that's exactly what our app does, you can search and apply for bounties and you will earn some cash from it
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 bg-gray-900 border border-gray-700 rounded text-left">
          <div className="flex items-start space-x-3">
            <img
              src="https://raw.githubusercontent.com/RizkyDaffy/SyntaxHunt/a65370c3aa629bc8ed7ed62dc3d8941116d6d26e/assets/svg/cash-outline.svg"
              className="h-6 text-green-500"
              style={{ width: "2.5rem" }}
            />
            <div>
              <h2 className="text-lg font-semibold">Earn Money</h2>
              <p className="text-sm text-gray-400">
              As explained previously by becoming a hunter with us, you can search for projects according to your interests, and if you succeed, you will get the benefits thereafter. 
              </p>
            </div>
          </div>
        </div>
        <div
          className="flex items-center justify-center w-full bg-gray-800 rounded cursor-pointer"
          style={{ height: "9rem" }}
          onClick={openModal}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 text-indigo-500"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M11.596 8.697l-5.646 3.364C5.153 12.36 4.5 12.072 4.5 11.364V4.636c0-.708.653-1.096 1.45-.697l5.646 3.364c.796.4.796 1.354 0 1.394z" />
          </svg>
        </div>
        <button
          className="w-full bg-[#3232D3] hover:bg-[#3e3ec8] py-3 rounded text-white font-semibold"
          onClick={navigateToNextPage} 
        >
          Next...
        </button>
      </div>
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
          onClick={closeModal}
        >
          <div
            className="relative max-w-full w-11/12 md:w-2/3 lg:w-1/2 bg-black rounded"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="absolute top-2 right-3 text-white text-2xl font-bold cursor-pointer"
              onClick={closeModal}
            >
              &times;
            </span>
            <video controls autoPlay className="w-full rounded">
              <source
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </div>
  );
}
