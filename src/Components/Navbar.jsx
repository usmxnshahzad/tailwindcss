import React, { useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState("Flights");
  const tabs = ["Flights", "Hotels", "Buses", "Visa"];

  return (
    <nav className="bg-white shadow-md w-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-3">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          sasta<span className="text-orange-500">ticket</span>
        </div>

        {/* Right links */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-blue-600">Support</span>
          <span className="cursor-pointer hover:text-blue-600">
            My Bookings
          </span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-700">
            Login / Sign Up
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 px-8 border-t">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`py-3 text-sm font-medium border-b-2 transition-all ${
              active === tab
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-blue-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
