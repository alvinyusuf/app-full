'use client';

import useAuth from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const { login } = useAuth();
  const [namaUser, setNamaUser] = useState("");
  const router = useRouter();
  
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await login(namaUser);
      console.log('Login success', data);
      router.push('/product');
    } catch (error) {
      console.error('Login failed', error);
    }
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="flex flex-col gap-y-6 bg-slate-700 p-8 rounded-lg shadow-md w-4/5 md:w-1/3">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-y-2">
          <input type="text" placeholder="Nama User" value={namaUser} onChange={(e) => setNamaUser(e.target.value)} className="input input-bordered w-full" />
          <button type="submit" className="btn btn-primary w-full">Login</button>
        </form>
        <p className="text-center text-sm text-gray-400">Don't have an account? <a href="/register" className="text-blue-500 hover:underline">Register</a></p>
      </div>
    </div>
  )
}