"use client";

import { useRouter, useSearchParams } from "next/navigation";
import SuccessVerification from "@/app/_partials/setup/SuccessVerification";
import WelcomePage from "@/app/_partials/setup/WelcomePage";
import SetupAccount from "@/app/_partials/setup/SetupAccount";

const Setup = () => {
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1"; // Default ke halaman pertama

  const renderPage = () => {
    switch (page) {
      case "1":
        return <SuccessVerification />;
      case "2":
        return <WelcomePage />;
      case "3":
        return <SetupAccount />;
      default:
        return <SuccessVerification />;
    }
  };

  return <div>{renderPage()}</div>;
};

export default Setup;
