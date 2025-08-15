"use client";
import React from "react";

export default function Error({ message = "Terjadi kesalahan" }) {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <section className="flex flex-col py-44 max-w-screen-xl mx-auto px-4">
      <div className="flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2 text-5xl sm:text-7xl md:text-8xl font-bold leading-none text-white">
            400
          </h2>
          <h4 className="mb-3 text-lg sm:text-xl md:text-2xl font-semibold text-white">
            {message}
          </h4>
          <button
            onClick={handleRefresh}
            className="inline-block rounded-lg border border-white px-6 py-2 text-base font-semibold text-white transition hover:bg-white hover:text-primary"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="absolute inset-0 -z-10 flex items-center justify-between space-x-5 md:space-x-8 lg:space-x-14 pointer-events-none">
        <div className="h-full w-1/3 bg-gradient-to-t from-[#FFFFFF14] to-transparent"></div>
        <div className="flex h-full w-1/3">
          <div className="h-full w-1/2 bg-gradient-to-b from-[#FFFFFF14] to-transparent"></div>
          <div className="h-full w-1/2 bg-gradient-to-t from-[#FFFFFF14] to-transparent"></div>
        </div>
        <div className="h-full w-1/3 bg-gradient-to-b from-[#FFFFFF14] to-transparent"></div>
      </div>
    </section>
  );
}
