import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    company: [
      
      { name: 'Our Services', href: '#services' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'How It Works', href: '#how-it-works' },
    ],
    services: [
      { name: "Men's Alteration", href: '#services' },
      { name: "Women's Alteration", href: '#services' },
      { name: 'Express Service', href: '#pricing' },
      
    ],
    support: [
      { name: 'Contact Us', href: '#contact' },
      { name: 'FAQs', href: '#faq' },
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms & Conditions', href: '#terms' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer
      id="contact"
      className="relative bg-[#0B0F2F] text-white overflow-hidden "
    >
      {/* subtle top glow */}
      <div className="absolute inset-0 bg-[#0B0F2F] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* MAIN GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* BRAND */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">
              Mr{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F1D28A] to-[#E6B65C]">
                Finisher
              </span>
            </h2>

            <p className="text-[#B5B7C9] leading-relaxed text-sm">
              Premium outfit alteration service with doorstep pickup and
              delivery. Precision tailoring with a luxury experience.
            </p>

            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="
                      bg-[#0F122E]
                      border border-[#E6B65C]/30
                      p-2
                      rounded-full
                      hover:bg-[#E6B65C]
                      hover:text-black
                      transition-all
                      duration-300
                      hover:scale-110
                    "
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#E6B65C]">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#B5B7C9] hover:text-[#E6B65C] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#E6B65C]">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#B5B7C9] hover:text-[#E6B65C] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#E6B65C]">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#E6B65C] mt-1" />
                <span className="text-[#B5B7C9]">
                  Vijay Nagar, Jabalpur, Madhya Pradesh, India – 482002
                </span>
              </li>

              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#E6B65C]" />
                <span className="text-[#B5B7C9]">+91 9244341507</span>
              </li>

              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#E6B65C]" />
                <span className="text-[#B5B7C9]">
                  mrfinisherofficial@gmail.com
                </span>
              </li>

              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#E6B65C] mt-1" />
                <div className="text-[#B5B7C9]">
                  <p>Mon – Sat: 9:00 AM – 8:00 PM</p>
                  <p>Sunday: 10:00 AM – 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-[#E6B65C]/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#B5B7C9] text-sm">
              © 2025 Mr Finisher. All rights reserved.
            </p>

            <div className="flex space-x-6 text-sm">
              <a
                href="#privacy"
                className="text-[#B5B7C9] hover:text-[#E6B65C]"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-[#B5B7C9] hover:text-[#E6B65C]"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;