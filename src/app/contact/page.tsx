import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const ContactPage: React.FC = () => {
  return (
    <div>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-gray-50 py-20">
        <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-lg">
          <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">Contact Us</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-teal-500" />
            <input type="email" placeholder="Email Address" className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-teal-500" />
            <textarea placeholder="Message" className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-teal-500" />
            <button type="submit" className="w-full bg-teal-600 hover:bg-teal-500 text-white py-2 rounded-md font-semibold">
              Send Message
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
