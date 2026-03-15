import React, { useState } from "react";

function HeroSection() {
  const [tripType, setTripType] = useState("oneWay");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassesngers] = useState(1);

  return <div></div>;
}

export default HeroSection;
