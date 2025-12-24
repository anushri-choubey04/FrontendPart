import React from 'react';
import { Shirt, User, Sparkles, Briefcase, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const ServiceCategories = () => {
  const menServices = [
    {
      icon: Shirt,
      title: 'Shirt Alteration',
      description: 'Perfect fitting for all types of shirts - formal, casual, and party wear',
      services: ['Sleeve shortening', 'Waist tapering', 'Collar adjustment', 'Button replacement'],
    },
    {
      icon: User,
      title: 'Pant Alteration',
      description: 'Expert alterations for trousers, jeans, and formal pants',
      services: ['Hemming', 'Waist adjustment', 'Tapering', 'Zipper replacement'],
    },
    {
      icon: Briefcase,
      title: 'Suit & Jacket',
      description: 'Professional alterations for suits, blazers, and formal jackets',
      services: ['Sleeve adjustment', 'Shoulder fitting', 'Waist suppression', 'Length alteration'],
    },
  ];

  const womenServices = [
    {
      icon: Sparkles,
      title: 'Blouse Alteration',
      description: 'Perfect fitting for all types of blouses and tops',
      services: ['Size adjustment', 'Sleeve modification', 'Neckline alteration', 'Dart adjustment'],
    },
    {
      icon: Sparkles,
      title: 'Lehenga & Saree',
      description: 'Expert alterations for traditional Indian wear',
      services: ['Blouse stitching', 'Lehenga fitting', 'Fall & pico', 'Embroidery work'],
    },
    {
      icon: User,
      title: 'Dress Alteration',
      description: 'Alterations for all types of dresses and gowns',
      services: ['Hemming', 'Waist fitting', 'Bust adjustment', 'Length modification'],
    },
  ];

  const ServiceCard = ({ service }) => {
    const Icon = service.icon;

    return (
      <Card
        className="
          group
          bg-[#0F122E]
          border border-[#E6B65C]/20
          hover:border-[#E6B65C]/50
          hover:shadow-[0_20px_60px_rgba(230,182,92,0.25)]
          transition-all duration-300
          hover:-translate-y-2
        "
      >
        <CardContent className="p-6 space-y-4">
          {/* ICON */}
          <div
            className="
              inline-flex p-4 rounded-2xl
              bg-gradient-to-br from-[#F1D28A] to-[#E6B65C]
              group-hover:scale-110
              transition-transform duration-300
            "
          >
            <Icon className="w-8 h-8 text-black" />
          </div>

          {/* TITLE + DESC */}
          <div className="space-y-2">
            <h3
              className="
                text-xl font-bold text-white
                group-hover:text-[#E6B65C]
                transition-colors
              "
            >
              {service.title}
            </h3>
            <p className="text-[#B5B7C9] text-sm leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* LIST */}
          <ul className="space-y-2">
            {service.services.map((item, idx) => (
              <li key={idx} className="flex items-center text-sm text-[#D1D3E0]">
                <div className="w-1.5 h-1.5 bg-[#E6B65C] rounded-full mr-3" />
                {item}
              </li>
            ))}
          </ul>

          {/* BUTTON */}
          <Button
            variant="ghost"
            className="
              w-full
              text-[#E6B65C]
              hover:text-black
              hover:bg-[#E6B65C]
              font-semibold
              transition
              group/btn
            "
          >
            Learn More
            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    );
  };

  return (
    <section
      id="services"
      className="relative py-24 bg-[#0B0F2F] text-white overflow-hidden"
    >
      {/* subtle background depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090C5D]/30 to-transparent" />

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
            Our Services
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold">
            What We{' '}
            <span
              className="
                text-transparent bg-clip-text
                bg-gradient-to-r
                from-[#F1D28A]
                via-[#E6B65C]
                to-[#C9972B]
              "
            >
              Offer
            </span>
          </h2>

          <p className="text-xl text-[#B5B7C9] max-w-2xl mx-auto">
            Professional alteration services for all your outfit needs
          </p>
        </div>

        {/* MEN */}
        <div className="mb-20">
          <div className="flex justify-center mb-10">
            <div
              className="
                bg-[#090C5D]
                border border-[#E6B65C]/40
                text-[#E6B65C]
                px-6 py-3
                rounded-full
                font-bold
                text-lg
              "
            >
              Men's Alteration Services
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menServices.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>

        {/* WOMEN */}
        <div>
          <div className="flex justify-center mb-10">
            <div
              className="
                bg-white
                text-black
                px-6 py-3
                rounded-full
                font-bold
                text-lg
              "
            >
              Women's Alteration Services
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {womenServices.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;