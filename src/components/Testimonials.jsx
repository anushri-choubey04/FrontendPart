import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Napier Town, Jabalpur',
      rating: 5,
      text: 'Absolutely amazing service! They altered my wedding lehenga perfectly. The fitting was flawless and the doorstep pickup/delivery made it so convenient. Highly recommend!',
      service: 'Lehenga Alteration',
      initials: 'PS',
    },
    {
      name: 'Rahul Verma',
      location: 'Civil Lines, Jabalpur',
      rating: 5,
      text: 'I needed my suit altered urgently for an interview. They provided express service and delivered it within 24 hours. The quality was top-notch. Thank you Mr Finisher!',
      service: 'Suit Alteration',
      initials: 'RV',
    },
    {
      name: 'Sneha Patel',
      location: 'Vijay Nagar, Jabalpur',
      rating: 5,
      text: 'Best alteration service in Jabalpur! Very professional and the prices are reasonable. They altered 5 of my dresses and all came out perfect. Will definitely use again.',
      service: 'Dress Alteration',
      initials: 'SP',
    },
    {
      name: 'Amit Kumar',
      location: 'Gorakhpur, Jabalpur',
      rating: 5,
      text: 'Great experience! The tailor understood exactly what I wanted. My pants fit perfectly now. The WhatsApp booking process was very easy and convenient.',
      service: 'Pant Alteration',
      initials: 'AK',
    },
    {
      name: 'Divya Singh',
      location: 'Russell Chowk, Jabalpur',
      rating: 5,
      text: 'I was skeptical about doorstep service, but they exceeded my expectations. Professional team, quality work, and delivered on time. My blouses fit beautifully!',
      service: 'Blouse Stitching',
      initials: 'DS',
    },
    {
      name: 'Vikram Joshi',
      location: 'Napier Town, Jabalpur',
      rating: 5,
      text: 'Excellent service! They altered my shirts perfectly and the turnaround time was impressive. The pricing is transparent with no hidden charges. Highly satisfied!',
      service: 'Shirt Alteration',
      initials: 'VJ',
    },
  ];

  return (
    <section
      className="relative py-24 bg-[#0B0F2F] text-white overflow-hidden"
    >
      {/* Depth background */}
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
            Customer Reviews
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold">
            What Our{' '}
            <span
              className="
                text-transparent bg-clip-text
                bg-gradient-to-r
                from-[#F1D28A]
                via-[#E6B65C]
                to-[#C9972B]
              "
            >
              Customers Say
            </span>
          </h2>

          <p className="text-xl text-[#B5B7C9] max-w-2xl mx-auto">
            Don’t just take our word for it — hear from our satisfied customers
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="
                relative overflow-hidden
                bg-[#0F122E]
                border border-[#E6B65C]/20
                hover:border-[#E6B65C]/50
                hover:shadow-[0_20px_60px_rgba(230,182,92,0.25)]
                hover:-translate-y-2
                transition-all duration-300
                group
              "
            >
              {/* Quote icon */}
              <div className="absolute -top-4 -right-4 text-[#E6B65C]/10 group-hover:text-[#E6B65C]/30 transition">
                <Quote className="w-24 h-24" />
              </div>

              <CardContent className="p-6 space-y-4 relative">
                {/* Stars */}
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#E6B65C] text-[#E6B65C]"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-[#D1D3E0] leading-relaxed italic">
                  “{testimonial.text}”
                </p>

                {/* Service badge */}
                <div
                  className="
                    inline-block
                    bg-[#E6B65C]/10
                    text-[#E6B65C]
                    px-3 py-1
                    rounded-full
                    text-xs font-semibold
                    border border-[#E6B65C]/30
                  "
                >
                  {testimonial.service}
                </div>

                {/* User */}
                <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
                  <Avatar className="bg-[#090C5D] text-[#E6B65C]">
                    <AvatarFallback className="bg-[#090C5D] text-[#E6B65C] font-bold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-[#B5B7C9]">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* OVERALL RATING */}
        <div
          className="
            mt-20
            bg-gradient-to-br from-[#F1D28A] to-[#E6B65C]
            text-black
            rounded-2xl
            p-10
            shadow-2xl
            max-w-3xl
            mx-auto
          "
        >
          <div className="text-center space-y-4">
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-8 h-8 fill-black text-black"
                />
              ))}
            </div>

            <h3 className="text-3xl font-bold">4.9 out of 5</h3>
            <p className="opacity-80">Based on 500+ customer reviews</p>
            <p className="text-sm font-semibold">
              Join our community of satisfied customers!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;