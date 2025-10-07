"use client";
import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-[url('/clinic-banner.jpg')] bg-cover bg-center h-[70vh] flex items-center justify-center text-center">
      <div className="bg-black bg-opacity-50 absolute inset-0"></div>
      <div className="relative z-10 text-white px-6">
        <h1 className="text-5xl font-bold mb-4">Your Health, Our Priority</h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Professional medical care tailored to your needs. Book an appointment today.
        </p>
        <a
          href="/appointment"
          className="bg-teal-600 hover:bg-teal-500 text-white px-6 py-3 rounded-full shadow-md"
        >
          Book Appointment
        </a>
      </div>
    </section>
  );
};

export default Hero;
