import React from "react";
const deals = [
  {
    id: 1,
    from: "Karachi",
    to: "Lahore",
    price: "PKR 8,500",
    airline: "PIA",
    tag: "Best Deal",
  },
  {
    id: 2,
    from: "Lahore",
    to: "Islamabad",
    price: "PKR 6,200",
    airline: "AirSail",
    tag: "Popular",
  },
  {
    id: 3,
    from: "Karachi",
    to: "Dubai",
    price: "PKR 45,000",
    airline: "Emirates",
    tag: "International",
  },
  {
    id: 4,
    from: "Islamabad",
    to: "London",
    price: "PKR 120,000",
    airline: "PIA",
    tag: "International",
  },
];

function DealsSelection() {
  return (
    <div className="bg-gray-100 py-12 px-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Popular Flights Deals
      </h2>
      <p className="text-gray-500 text-sm mb-8">
        Handpicked deals just for you
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {deals.map((deal) => {
          <div
            key={deal.id}
            className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition-all cursor-pointer"
          >
            <span className="bg-orange-100 text-orange-500 text-xs font-semibold px-3 py-1 rounded-full">
              {deal.from}
            </span>
            <span className="text-blue-400 text-lg">→</span>
            <span className="text-gray-800 font-semibold text-sm">
              {deal.to}
            </span>
            <p className="text-gray-400 text-xs mt-2">{deal.airline}</p>
            <p className="text-blue-600 font-bold text-lg mt-3">{deal.price}</p>
            <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg transition-all">
              Book Now
            </button>
          </div>;
        })}
      </div>
    </div>
  );
}

export default DealsSelection;
