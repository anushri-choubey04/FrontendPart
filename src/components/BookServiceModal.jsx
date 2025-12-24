import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";

const BookServiceModal = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    address: "",
  });

  // NEW 👉 success message state
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess(""); // clear old message

    if (!formData.name || !formData.phone || !formData.service || !formData.address) {
      alert("All fields are required");
      return;
    }

    if (formData.phone.length !== 10) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Booking failed");
        return;
      }

      // NEW 👉 Show success message in UI
      setSuccess("🎉 Booking Successful! We will contact you shortly.");

      // reset form
      setFormData({
        name: "",
        phone: "",
        service: "",
        address: "",
      });

      // OPTIONAL 👉 auto-close modal after 2 sec
      // setTimeout(onClose, 2000);

    } catch (error) {
      console.error("Booking error:", error);
      alert("Failed to submit. Please try again.");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">
      <div className="bg-[#0F122E] w-full max-w-lg rounded-2xl p-6 relative border border-yellow-500/30">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X />
        </button>

        <h2 className="text-2xl font-bold text-yellow-400 mb-4">
          Book Tailoring Service
        </h2>

        {/* NEW 👉 success message box */}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-600/20 text-green-400 border border-green-500/40">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            value={formData.name}
            placeholder="Full Name"
            required
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white"
          />

          <input
            name="phone"
            value={formData.phone}
            placeholder="Phone Number"
            required
            maxLength={10}
            inputMode="numeric"
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              if (value.length <= 10) setFormData({ ...formData, phone: value });
            }}
            className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white"
          />

          <select
            name="service"
            value={formData.service}
            required
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-black border border-white/10 text-white"
          >
            <option value="">Select Service</option>
            <option value="Blouse Alteration">Blouse Alteration</option>
            <option value="Suit Fitting">Suit Fitting</option>
            <option value="Dress Resizing">Dress Resizing</option>
            <option value="Pants Hemming">Pants Hemming</option>
            <option value="Jacket Tailoring">Jacket Tailoring</option>
            <option value="Skirt Adjustment">Skirt Adjustment</option>
            <option value="Custom Embroidery">Custom Embroidery</option>
          </select>

          <textarea
            name="address"
            value={formData.address}
            placeholder="Pickup Address"
            required
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white"
          />

          <Button
            type="submit"
            size="lg"
            className="w-full bg-yellow-500 text-black font-semibold hover:scale-105 transition"
          >
            Confirm Booking
          </Button>
        </form>
      </div>
    </div>
  );
};

export default BookServiceModal;