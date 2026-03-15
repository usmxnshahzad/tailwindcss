import React from "react";
const features = [
  {
    id: 1,
    icon: "💰",
    title: "Best Prices",
    description:
      "We compare hundreds of airline to get the cheapest fares available",
  },
  {
    id: 2,
    icon: "🔒",
    title: "Secure Booking",
    description: "Your payment and personal data is 1000% safe with us.",
  },
  {
    id: 3,
    icon: "🎧",
    title: "24/7 Support",
    description: "Our Support team is available around the clock to help you.",
  },
];
const WhyChooseUs = () => {
  return (
    <div className="bg-white py-12 px-8">
      <h2 className="text-2xl font-bold text-grey-800 mb-2 text-center">
        Why Choose Us
      </h2>
      <p className="text-gray-500 text-sm mb-10 text-center">
        Millions of travellers trust sastaticket
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-gray-800 font-semibold text-lg mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default WhyChooseUs;
