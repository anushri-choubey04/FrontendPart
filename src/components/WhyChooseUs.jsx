import React from 'react';
import { Truck, Clock, Award, ThumbsUp, Users, BadgeCheck } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Clock,
      title: 'Fast Turnaround',
      description:
        'Get your altered outfits back in 24–48 hours. Express service available for urgent needs.',
    },
    {
      icon: Users,
      title: 'Expert Tailors',
      description:
        'Our team consists of experienced tailors with 10+ years of expertise in outfit alterations.',
    },
    {
      icon: ThumbsUp,
      title: 'Affordable Pricing',
      description:
        'Transparent and competitive pricing with no hidden charges. Quality service at the best rates.',
    },
    {
      icon: Truck,
      title: 'Doorstep Service',
      description:
        'Free pickup and delivery at your doorstep. No need to visit our store — we come to you!',
    },
    {
      icon: Award,
      title: 'Quality Guaranteed',
      description:
        '100% satisfaction guaranteed. If you’re not happy, we’ll redo the work for free.',
    },
    {
      icon: BadgeCheck,
      title: 'Trusted Service',
      description:
        'Rated 4.9/5 by 500+ happy customers. Join our satisfied customer community.',
    },
  ];

  return (
    <section
      id="why-choose"
      className="relative py-24 bg-[#0B0F2F] text-white overflow-hidden"
    >
      {/* subtle depth gradient */}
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
            Why Choose Us
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold">
            Why{' '}
            <span
              className="
                text-transparent bg-clip-text
                bg-gradient-to-r
                from-[#F1D28A]
                via-[#E6B65C]
                to-[#C9972B]
              "
            >
              Mr Finisher
            </span>
            ?
          </h2>

          <p className="text-xl text-[#B5B7C9] max-w-2xl mx-auto">
            We’re committed to delivering a premium alteration experience with
            precision, speed, and care
          </p>
        </div>

        {/* REASONS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Card
                key={index}
                className="
                  group
                  bg-[#0F122E]
                  border border-[#E6B65C]/20
                  hover:border-[#E6B65C]/50
                  hover:-translate-y-2
                  hover:shadow-[0_20px_60px_rgba(230,182,92,0.25)]
                  transition-all duration-300
                "
              >
                <CardContent className="p-6 space-y-4">
                  {/* Icon */}
                  <div
                    className="
                      inline-flex
                      p-4
                      rounded-2xl
                      bg-gradient-to-br
                      from-[#F1D28A]
                      to-[#E6B65C]
                      shadow-lg
                      group-hover:scale-110
                      transition-transform duration-300
                    "
                  >
                    <Icon className="w-8 h-8 text-black" />
                  </div>

                  {/* Text */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      {reason.title}
                    </h3>
                    <p className="text-[#B5B7C9] leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* TRUST STRIP */}
        <div
          className="
            mt-20
            bg-white
            rounded-2xl
            p-10
            text-black
            shadow-2xl
          "
        >
          <div className="max-w-4xl mx-auto space-y-6 text-center">
            <h3 className="text-3xl font-bold">
              Your Satisfaction Is Our Priority
            </h3>
            <p className="text-lg opacity-80">
              Every outfit is handled with craftsmanship, precision, and care —
              because details matter.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-10 pt-6">
              <div>
                <p className="text-4xl font-bold">500+</p>
                <p className="text-sm opacity-80">Happy Customers</p>
              </div>

              <div className="w-px h-16 bg-black/20 hidden sm:block" />

              <div>
                <p className="text-4xl font-bold">4.9★</p>
                <p className="text-sm opacity-80">Average Rating</p>
              </div>

              <div className="w-px h-16 bg-black/20 hidden sm:block" />

              <div>
                <p className="text-4xl font-bold">24–48h</p>
                <p className="text-sm opacity-80">Turnaround Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;