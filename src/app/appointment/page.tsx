"use client";
import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const AppointmentPage = () => {
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-gray-50 py-20">
        <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-lg">
          <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">
            Book Your Appointment
          </h2>
          <form className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                name="date"
                onChange={handleChange}
                className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="time"
                name="time"
                onChange={handleChange}
                className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <textarea
              name="message"
              placeholder="Additional Notes"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold py-2 rounded-md"
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AppointmentPage;
