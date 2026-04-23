"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Image
          src="/images/logo.png"
          alt="TG Teams"
          width={140}
          height={40}
        />

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 border px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition">
            <span className="w-2 h-2 bg-purple-600 rounded-full" />
            Account
          </button>
          <button className="bg-[#A21C5D] text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90 transition">
            Take Assessment
          </button>
        </div>
      </div>

      <div className="border-t">
        <nav className="max-w-7xl mx-auto px-6 py-3 flex justify-center">
          <div className="flex items-center gap-8 text-sm font-medium text-gray-700 overflow-x-auto">
            <a href="#about" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              About
            </a>
            <a href="#services" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              What We Do
            </a>
            <a href="#jobs" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              Jobs
            </a>
            <a href="#projects" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              Projects
            </a>
            <a href="#academy" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              TG Academy
            </a>
            <a href="#partners" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              Strategic Partnerships
            </a>
            <a href="#pricing" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              Pricing
            </a>
            <a href="#consultation" className="whitespace-nowrap hover:text-[#A21C5D] transition">
              Book a Consultation
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
