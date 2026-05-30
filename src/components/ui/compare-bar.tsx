"use client";

import { motion } from "framer-motion";
import {
  Scale,
  X,
  MapPin,
  IndianRupee,
  Star,
} from "lucide-react";

const colleges = [
  {
    name: "IIT Delhi",
    location: "Delhi",
    fees: "₹2.5L",
    rating: "4.8",
  },
  {
    name: "BITS Pilani",
    location: "Rajasthan",
    fees: "₹5L",
    rating: "4.6",
  },
  {
    name: "NIT Trichy",
    location: "Tamil Nadu",
    fees: "₹1.8L",
    rating: "4.5",
  },
];

export default function CompareBar() {
  return (
    <section className="w-full py-16 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-10"
        >
          <Scale className="w-8 h-8 text-cyan-400" />
          <div>
            <h2 className="text-3xl font-bold">
              Compare Colleges
            </h2>
            <p className="text-gray-400 mt-1">
              Compare fees, ratings & locations
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {colleges.map((college, index) => (
            <motion.div
              key={college.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="relative border border-gray-800 bg-gray-900 rounded-2xl p-6"
            >
              {/* Remove Button */}
              <button className="absolute top-4 right-4 text-gray-500 hover:text-white">
                <X size={18} />
              </button>

              {/* College Name */}
              <h3 className="text-2xl font-semibold mb-4">
                {college.name}
              </h3>

              {/* Location */}
              <div className="flex items-center gap-2 text-gray-400 mb-3">
                <MapPin size={18} />
                <span>{college.location}</span>
              </div>

              {/* Fees */}
              <div className="flex items-center gap-2 text-gray-300 mb-3">
                <IndianRupee size={18} />
                <span>{college.fees} / year</span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 text-yellow-400 mb-6">
                <Star size={18} fill="currentColor" />
                <span>{college.rating} Rating</span>
              </div>

              {/* Button */}
              <button className="w-full bg-cyan-500 hover:bg-cyan-400 transition rounded-xl py-3 font-semibold text-black">
                View Details
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}