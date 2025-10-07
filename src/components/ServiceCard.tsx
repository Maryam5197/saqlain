import React from "react";
import { Service } from "../lib/types";

interface Props {
  service: Service;
}

const ServiceCard: React.FC<Props> = ({ service }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
      <div className="text-teal-600 text-3xl mb-3">{service.icon}</div>
      <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
      <p className="text-gray-600 text-sm">{service.description}</p>
    </div>
  );
};

export default ServiceCard;
