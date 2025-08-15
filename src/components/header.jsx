"use client";

import { UserRound, Menu } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import React, { useState } from "react";
import { DownloadExcel, DownloadPDF } from "./download";
import useAuth from "@/hooks/useAuth";
import Link from "next/link";

export default function Header() {
  const { logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const isActive = (path) => pathname === path;

  return (
    <div className="bg-gray-800 text-white">
      <div className="flex items-center justify-between p-4">
        <h1 className="text-lg font-bold">My App</h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex">
          <ul className="flex space-x-4 items-center">
            <li>
              <Link href="/category">
                <button
                  className={`btn rounded-xl ${
                    isActive("/category") ? "btn-neutral" : "btn-ghost"
                  }`}
                >
                  Category
                </button>
              </Link>
            </li>
            <li>
              <Link href="/product">
                <button
                  className={`btn rounded-xl ${
                    isActive("/product") ? "btn-neutral" : "btn-ghost"
                  }`}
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

        {/* Desktop User Menu */}
        <div className="hidden md:block dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn p-2 rounded-full">
            <UserRound className="h-6 w-6" />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <button onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden gap-2 items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn btn-ghost rounded-xl p-2"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-700 p-4">
          <ul className="flex flex-col space-y-2">
            <li>
              <Link href="/category" onClick={() => setMobileMenuOpen(false)}>
                <button
                  className={`btn w-full rounded-xl ${
                    isActive("/category") ? "btn-neutral" : "btn-ghost"
                  }`}
                >
                  Category
                </button>
              </Link>
            </li>
            <li>
              <Link href="/product" onClick={() => setMobileMenuOpen(false)}>
                <button
                  className={`btn w-full rounded-xl ${
                    isActive("/product") ? "btn-neutral" : "btn-ghost"
                  }`}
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
            <li>
              <button
                className="btn btn-ghost rounded-xl w-full"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
