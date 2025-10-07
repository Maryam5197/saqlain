import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";

const services = [
  {
    id: 1,
    title: "General Checkup",
    description: "Routine health assessments and medical advice for all ages.",
    icon: "🩺",
  },
  {
    id: 2,
    title: "Dental Care",
    description: "Comprehensive oral care including cleaning and whitening.",
    icon: "🦷",
  },
  {
    id: 3,
    title: "Pediatrics",
    description: "Specialized care for infants, children, and adolescents.",
    icon: "👶",
  },
];

const HomePage: React.FC = () => {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <section className="py-20 bg-gray-50">
          <h2 className="text-3xl font-bold text-center mb-10 text-teal-700">
            Our Services
          </h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
