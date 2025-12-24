import React from 'react';
import { Search, Calendar, Scissors, Truck } from 'lucide-react';
import { useState } from 'react';
import BookServiceModal from "./BookServiceModal";

const HowItWorks = () => {
  const [openBooking, setOpenBooking] = useState(false);
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Select Your Service',
      description: 'Choose the type of alteration you need from our comprehensive service menu.',
      color: 'from-[#090C5D] to-[#0F1380]',
    },
    {
      number: '02',
      icon: Calendar,
      title: 'Schedule Pickup',
      description: 'Select a convenient time for our team to pick up your outfit from your doorstep.',
      color: 'from-[#D4AF37] to-[#E6C86E]',
    },
    {
      number: '03',
      icon: Scissors,
      title: 'Expert Alteration',
      description: 'Our skilled tailors work their magic to give you the perfect fit.',
      color: 'from-[#090C5D] to-[#0F1380]',
    },
    {
      number: '04',
      icon: Truck,
      title: 'Doorstep Delivery',
      description: 'Receive your perfectly altered outfit at your doorstep within 24–48 hours.',
      color: 'from-[#D4AF37] to-[#E6C86E]',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative py-24 bg-[#0B0F2F] text-white overflow-hidden"
    >
      {/* Background depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090C5D]/40 to-transparent" />


      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className=" inline-block
              bg-[#E6B65C]/10
              text-[#E6B65C]
              px-4 py-2
              rounded-full
              text-sm font-semibold
              border border-[#E6B65C]/30">
            Simple Process
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold">
            How It{' '}
            <span className="text-transparent bg-clip-text
                bg-gradient-to-r
                from-[#F1D28A]
                via-[#E6B65C]
                to-[#C9972B]">
              Works
            </span>
          </h2>

          <p className="text-xl text-[#B5B7C9] max-w-2xl mx-auto">
            Get your outfits altered in 4 simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] 
            bg-gradient-to-r from-[#090C5D] via-[#D4AF37] to-[#090C5D] -translate-y-1/2"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative z-10">
                  <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl 
                    transition-all duration-300 hover:-translate-y-2"
                  >
                    {/* Number */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 
                      bg-gradient-to-br from-[#090C5D] to-[#000]
                      text-white rounded-full flex items-center justify-center font-bold"
                    >
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${step.color}`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="mt-6 text-xl font-bold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 
            bg-white/80 backdrop-blur p-8 rounded-2xl shadow-xl"
          >
            <div className="text-left">
              <h3 className="text-2xl font-bold text-[#090C5D]">
                Ready to Get Started?
              </h3>
              <p className="text-gray-600">
                Book your first alteration service today!
              </p>
            </div>

            <button
              className="px-8 py-4 rounded-xl font-semibold text-white
              bg-gradient-to-r from-[#090C5D] to-[#0F1380]
              hover:from-[#0F1380] hover:to-[#090C5D]
              transition-all duration-300 hover:scale-105 shadow-lg" onClick={() => setOpenBooking(true)}
            >
              Book Now
            </button>
            
          </div>
        </div>
      </div>
      {/* BOOKING MODAL */}
      <BookServiceModal
        open={openBooking}
        onClose={() => setOpenBooking(false)}
      />
    </section>
  );
};

export default HowItWorks;