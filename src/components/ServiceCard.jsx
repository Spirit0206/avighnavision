import React, { useRef, useState } from 'react'
import { motion } from 'motion/react';

const ServiceCard = ({ service, index }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const divRef = useRef(null);

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top
    });
  };

  return (
    <motion.div
      ref={divRef}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="w-full h-full"
    >

      {/* 🔲 Border Wrapper */}
      <div className="relative rounded-xl p-[5px] group">

        {/* 🎯 Border Glow (follows mouse) */}
        <div
          className={`absolute inset-0 rounded-xl transition-opacity duration-300 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: `radial-gradient(
              120px circle at ${position.x}px ${position.y}px,
              rgba(139,92,246,0.8),
              transparent 70%
            )`
          }}
        />

        {/* 🧱 Actual Card */}
        <div className="relative z-10 flex flex-col justify-between h-full bg-gray-900 rounded-xl p-6 border border-gray-700 group-hover:border-transparent transition">

          {/* Top */}
          <div className="flex items-start gap-5">
            <div className="bg-gray-800 rounded-full p-2 shadow-xl">
              <img
                src={service.icon}
                alt=""
                className="w-14 h-14 object-contain rounded-full bg-gray-900"
              />
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-lg">{service.title}</h3>
              <p className="text-sm mt-2 text-gray-300">
                {service.description}
              </p>
            </div>
          </div>

          {/* Button */}
          <div className="mt-6">
            <button className="px-4 py-2 text-sm rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:scale-105 transition">
              Know More →
            </button>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;