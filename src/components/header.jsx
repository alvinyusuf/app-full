'use client'

import { useAuth } from "@/hooks/useAuth";
import useLogin from "@/hooks/useAuth";
import { UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

export default function Header() {
  const { logout } = useLogin();
  const router = useRouter();

const handleLogout = async () => {
  try {
    await logout();
    router.push('/login');
  } catch (err) {
    console.error('Logout failed', err);
  }
};

  return (
    <div className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <h1 className="text-lg font-bold">My App</h1>
      <nav>
        <ul className="flex space-x-4">
          <li>
            <a href="/category" className="hover:underline">
              Category
            </a>
          </li>
          <li>
            <a href="/product" className="hover:underline">
              Product
            </a>
          </li>
          <li>
            <a href="/download" className="hover:underline">
              Download
            </a>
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
            <button
              onClick={handleLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
