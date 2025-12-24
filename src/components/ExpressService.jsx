import React, { useState } from "react";
import { Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input"; // assuming you have an Input component

const ExpressServiceForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    notes: "",
    preferredDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can send formData to your backend or API
    console.log("Express Service Booking:", formData);
    alert("Your express service request has been submitted!");
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      notes: "",
      preferredDate: "",
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#0F122E] p-10 rounded-2xl shadow-lg text-white">
      <div className="flex items-center space-x-3 mb-6">
        <Zap className="w-6 h-6 text-[#E6B65C]" />
        <h2 className="text-2xl font-bold">Book Express Service</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <Input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <Input
          type="text"
          name="service"
          placeholder="Service Required (e.g., Shirt Sleeve Shortening)"
          value={formData.service}
          onChange={handleChange}
          required
        />

        <Input
          type="date"
          name="preferredDate"
          value={formData.preferredDate}
          onChange={handleChange}
          required
        />

        <textarea
          name="notes"
          rows="4"
          placeholder="Additional Notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-[#090C5D] text-white border border-[#E6B65C]/30 focus:outline-none focus:ring-2 focus:ring-[#E6B65C]"
        ></textarea>

        <Button
          type="submit"
          className="w-full mt-4 bg-gradient-to-r from-[#F1D28A] to-[#E6B65C] text-black font-semibold py-4 hover:scale-105 transition"
        >
          <Zap className="w-5 h-5 mr-2 inline-block" />
          Submit Request
        </Button>
      </form>
    </div>
  );
};

export default ExpressServiceForm;