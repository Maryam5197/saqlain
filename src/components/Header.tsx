"use client";
import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-teal-700 text-white shadow-lg fixed top-0 w-full z-50">
      <nav className="flex justify-between items-center max-w-6xl mx-auto px-6 py-4">
        <h1 className="text-2xl font-bold">HealthCare+</h1>
        <div className="space-x-6">
          <Link href="/" className="hover:text-gray-200">Home</Link>
          <Link href="/appointment" className="hover:text-gray-200">Appointment</Link>
          <Link href="/contact" className="hover:text-gray-200">Contact</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
