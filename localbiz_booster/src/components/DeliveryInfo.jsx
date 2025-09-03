import React from "react";
import { Clock, MapPin, Wallet } from "lucide-react";

const DeliveryInfo = () => {
  const info = [
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      label: "Serviceable Areas",
      value: "Johar Town, Model Town, Faisal Town",
    },
    {
      icon: <Clock className="w-5 h-5 text-primary" />,
      label: "Operating Hours",
      value: "12 PM - 10 PM",
    },
    {
      icon: <Wallet className="w-5 h-5 text-primary" />,
      label: "Payment Options",
      value: "Cash on Delivery",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md px-20 py-10 ">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Delivery Information
      </h2>

      <div className="space-y-4">
        {info.map((item, index) => (
          <div key={index} className="flex items-start gap-4 border-b pb-4 last:border-none last:pb-0">
            <div className="mt-1">{item.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-base text-gray-800">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeliveryInfo;
