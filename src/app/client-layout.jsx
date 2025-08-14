'use client'

import Header from "@/components/header";
import { usePathname } from "next/navigation";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const noHeaderPaths = ["/login", "/register"];
  const hideHeader = noHeaderPaths.includes(pathname);

  return (
    <>
      {!hideHeader && <Header />}
      {children}
    </>
  );
}