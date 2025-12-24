import React, { useState } from "react";
import { ArrowRight, Scissors, Clock, Award } from "lucide-react";
import { Button } from "./ui/button";
import { useLocation } from "../context/LocationContext.jsx";
import Silk from "./Silk";
import BookServiceModal from "./BookServiceModal";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Hero = () => {
  const { location } = useLocation();
  const [openBooking, setOpenBooking] = useState(false);

  const features = [
    { icon: Scissors, text: "Expert Tailoring" },
    { icon: Clock, text: "Quick Service" },
    { icon: Award, text: "Premium Quality" },
  ];

  return (
    <section
      className="relative overflow-hidden bg-[#17279e] text-white"
      id="home"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Silk
          speed={7}
          scale={1}
          color="#17279e"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <span className="inline-block bg-[#E6B65C]/10 border border-[#E6B65C]/30 px-4 py-2 rounded-full text-sm font-semibold">
              Professional Seamstress Service
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              Professional{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F1D28A] via-[#E6B65C] to-[#C9972B]">
                Outfit Alteration
              </span>{" "}
              Service
            </h1>

            <p className="text-lg text-gray-300">
              Premium quality alteration services delivered to your doorstep
              {location && (
                <span className="font-semibold text-yellow-400">
                  {" "}
                  in {location.area}, {location.city}
                </span>
              )}
              .
            </p>

            {/* FEATURES */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.15 },
                },
              }}
              className="flex flex-wrap gap-4"
            >
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2 bg-white/5 px-4 py-3 rounded-full border border-white/10"
                  >
                    <Icon className="w-5 h-5 text-yellow-400" />
                    <span className="text-sm">{f.text}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-white text-black px-8 py-6 text-lg font-semibold hover:scale-105 transition"
                onClick={() => setOpenBooking(true)}
              >
                Book Service Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black px-8 py-6 text-lg font-semibold"
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View Services
              </Button>
            </div>

            {/* TRUST */}
            <div className="flex items-center space-x-8 pt-4">
              <Stat value="500+" label="Happy Customers" />
              <Divider />
              <Stat value="1000+" label="Alterations Done" />
              <Divider />
              <Stat value="4.9★" label="Rating" />
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-yellow-500/10 to-gray-500/40 rounded-3xl p-8">
              <div className="bg-[#0F122E] rounded-2xl p-8 border border-yellow-500/30">
                <div className="flex flex-col items-center gap-6">
                  <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-8 rounded-full">
                    <Scissors className="w-20 h-20 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold">Premium Quality</h3>
                  <p className="text-gray-400">Expert Alterations</p>
                </div>
              </div>

              <FloatingCard
                position="-top-6 -left-6"
                icon={<Clock className="w-6 h-6 text-yellow-400" />}
                title="Fast Service"
                value="24–48 Hours"
              />

              <FloatingCard
                position="-bottom-6 -right-6"
                icon={<Award className="w-6 h-6 text-yellow-400" />}
                title="Guaranteed"
                value="100% Quality"
              />
            </div>
          </motion.div>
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

/* SMALL COMPONENTS */
const Stat = ({ value, label }) => (
  <div>
    <p className="text-3xl font-bold text-yellow-400">{value}</p>
    <p className="text-sm text-gray-400">{label}</p>
  </div>
);

const Divider = () => <div className="w-px h-12 bg-white/20" />;

const FloatingCard = ({ position, icon, title, value }) => (
  <div
    className={`absolute ${position} bg-[#111] p-4 rounded-xl border border-yellow-500/30 animate-bounce`}
    style={{ animationDuration: "3s" }}
  >
    <div className="flex items-center gap-2">
      {icon}
      <div>
        <p className="text-xs text-gray-400">{title}</p>
        <p className="text-sm font-bold">{value}</p>
      </div>
    </div>
  </div>
);

export default Hero;