'use client'

import { UserRound } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import React from "react";
import { DownloadExcel, DownloadPDF } from "./download";
import useAuth from "@/hooks/useAuth";
import Link from "next/link";

export default function Header() {
  const { logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname(); // hook buat dapetin path saat ini

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  // helper buat check active
  const isActive = (path) => pathname === path;

  return (
    <div className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <h1 className="text-lg font-bold">My App</h1>
      <nav>
        <ul className="flex space-x-4">
          <li>
            <Link href="/category">
              <button
                className={`btn rounded-xl ${isActive("/category") ? "btn-neutral" : "btn-ghost"}`}
              >
                Category
              </button>
            </Link>
          </li>
          <li>
            <Link href="/product">
              <button
                className={`btn rounded-xl ${isActive("/product") ? "btn-neutral" : "btn-ghost"}`}
              >
                Product
              </button>
            </Link>
          </li>
          <li>
            <DownloadExcel />
          </li>
          <li>
            <DownloadPDF />
          </li>
        </ul>
      </nav>
      <div className="dropdown dropdown-end">
        <div tabIndex={0} role="button" className="btn p-2 rounded-full">
          <UserRound className="h-6 w-6" />
        </div>
        <ul
          tabIndex={0}
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li>
            <button onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
