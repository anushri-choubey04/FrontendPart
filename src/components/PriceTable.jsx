import React, {useState} from "react";
import { Check, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import ExpressServiceForm from "./ExpressService";
import BookServiceModal from "./BookServiceModal";

const PricingSection = () => {
  const [openBooking, setOpenBooking] = useState(false);
  const [showForm, setShowForm] = React.useState(false);

  const pricingCategories = [
    {
      category: "Men's Alterations",
      items: [
        { service: "Shirt - Sleeve Shortening", price: "₹80" },
        { service: "Shirt - Side Seam / Dart", price: "₹100" },
        { service: "Pant - Hemming", price: "₹80" },
        { service: "Pant - Waist Adjustment", price: "₹150" },
        { service: "Pant - Tapering", price: "₹200" },
        { service: "Suit - Sleeve Adjustment", price: "₹250" },
        { service: "Suit - Length Alteration", price: "₹300" },
        { service: "Jacket - Waist Suppression", price: "₹350" },
      ],
    },
    {
      category: "Women's Alterations",
      items: [
        { service: "Blouse - Basic Alteration", price: "₹120" },
        { service: "Blouse - Complete Stitching", price: "₹300" },
        { service: "Lehenga - Fitting", price: "₹500" },
        { service: "Saree - Fall & Pico", price: "₹250" },
        { service: "Dress - Hemming", price: "₹150" },
        { service: "Dress - Waist Alteration", price: "₹200" },
        { service: "Kurti - Side Seam", price: "₹100" },
        { service: "Salwar - Complete Set", price: "₹400" },
      ],
    },
  ];

  const expressService = {
    title: "Express Delivery",
    description: "Need it urgently? Get your alterations done in 24 hours",
    extraCharge: "+₹200",
    features: [
      "24-hour turnaround",
      "Priority handling",
      "Quality guaranteed",
      "Available for most services",
    ],
  };

  return (
    <section
      id="pricing"
      className="relative py-24 bg-[#0B0F2F] text-white overflow-hidden"
    >
      {/* Background depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090C5D]/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-16 space-y-4">
          <span
            className="
              inline-block
              bg-[#E6B65C]/10
              text-[#E6B65C]
              px-4 py-2
              rounded-full
              text-sm font-semibold
              border border-[#E6B65C]/30
            "
          >
            Transparent Pricing
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold">
            Affordable{" "}
            <span
              className="
                text-transparent bg-clip-text
                bg-gradient-to-r
                from-[#F1D28A]
                via-[#E6B65C]
                to-[#C9972B]
              "
            >
              Pricing
            </span>
          </h2>

          <p className="text-xl text-[#B5B7C9] max-w-2xl mx-auto">
            No hidden charges. What you see is what you pay.
          </p>
        </div>

        {/* PRICING TABLES */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {pricingCategories.map((category, idx) => (
            <Card
              key={idx}
              className="
                bg-[#0F122E]
                border border-[#E6B65C]/20
                hover:border-[#E6B65C]/50
                hover:shadow-[0_20px_60px_rgba(230,182,92,0.25)]
                transition-all duration-300
              "
            >
              <CardHeader className="bg-[#090C5D] border-b border-[#E6B65C]/30 p-6">
                <h3 className="text-2xl font-bold text-center text-[#E6B65C]">
                  {category.category}
                </h3>
              </CardHeader>

              <CardContent className="p-6">
                <div className="space-y-3">
                  {category.items.map((item, index) => (
                    <div
                      key={index}
                      className="
                        flex justify-between items-center
                        py-3 px-3
                        rounded-lg
                        border-b border-white/10 last:border-b-0
                        hover:bg-white/5
                        transition
                      "
                    >
                      <span className="text-[#D1D3E0] font-medium">
                        {item.service}
                      </span>
                      <span className="text-[#E6B65C] font-bold text-lg">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  className="
                    w-full mt-8
                    bg-gradient-to-r from-[#F1D28A] to-[#E6B65C]
                    text-black font-semibold py-6
                    shadow-[0_10px_40px_rgba(230,182,92,0.35)]
                    hover:scale-105 transition
                  "
                  onClick={() => setOpenBooking(true)}
                >
                  Book Now
                </Button>
              </CardContent>
              {/* BOOKING MODAL */}
              <BookServiceModal
                open={openBooking}
                onClose={() => setOpenBooking(false)}
              />
            </Card>
          ))}
        </div>

        {/* EXPRESS SERVICE */}
        <Card
          className="
            bg-white
            text-black
            overflow-hidden
            shadow-2xl
          "
        >
          <CardContent className="p-10">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* LEFT */}
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-black text-[#E6B65C] px-4 py-2 rounded-full">
                  <Zap className="w-5 h-5" />
                  <span className="font-bold">EXPRESS SERVICE</span>
                </div>

                <h3 className="text-3xl font-bold">{expressService.title}</h3>

                <p className="text-lg opacity-80">
                  {expressService.description}
                </p>

                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-bold">
                    {expressService.extraCharge}
                  </span>
                  <span className="opacity-70">additional charge</span>
                </div>

                {!showForm ? (
                  <Button
                    size="lg"
                    className="border-yellow-500 text-red-800 hover:bg-yellow-500 hover:text-black px-8 py-6 text-lg font-semibold"
                    onClick={() => setShowForm(true)}
                  >
                    <Zap className="w-5 h-5 mr-2" />
                    Get Express Service
                  </Button>
                ) : (
                  <ExpressServiceForm />
                )}
              </div>

              {/* RIGHT */}
              <div className="bg-gradient-to-br from-[#F1D28A] to-[#E6B65C] rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-4 text-lg">
                  Express Features:
                </h4>

                <ul className="space-y-3">
                  {expressService.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="bg-[#E6B65C]/20 p-1 rounded-full">
                        <Check className="w-5 h-5 text-[#C9972B]" />
                      </div>
                      <span className="text-gray-800">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* NOTE */}
        <div className="mt-10 text-center">
          <p className="text-sm text-[#B5B7C9]">
            * Prices may vary based on fabric type and complexity. Final quote
            will be provided after inspection.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;