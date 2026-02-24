"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login";

  return (
    <>
      {!isAuthPage && <Header />}
      {!isAuthPage && <Breadcrumbs />}
      <main>{children}</main>
      {!isAuthPage && <Footer />}
    </>
  );
};

export default AppShell;
