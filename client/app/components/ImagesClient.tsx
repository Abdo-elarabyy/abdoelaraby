'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const ImagesClient = () => {
  const images = [
    '/bhd logo gold.png',
    '/nfis.png',
    '/al jamal media.jpg',
    '/Fala7ees.jpg',
    '/Finlandic Care Logo (4).png',
    '/growth app.jpg',
    '/Hany Hilmy.jpg',
    '/islam abu auf.png',
    '/Omar Fouda.jpg',
    '/Taher shabaan.jpg',
    '/aras.jpg',
    '/mohamedabo.jpg',
    '/ryad.jpg',
  ];

  // مضاعفة المصفوفة لخلق وهم التكرار اللانهائي
  const duplicatedImages = [...images, ...images];

  return (
    <div className="w-full py-20  relative overflow-hidden group">
      <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-linear-to-r from-gray-50/50 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-linear-to-l from-gray-50/50 to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex items-center gap-12 pl-12"
        initial={{ x: 0 }}
        animate={{ x: '-50%' }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 25,
            ease: 'linear',
          },
        }}
        whileHover={{ animationPlayState: 'paused' }}
      >
        {duplicatedImages.map((src, index) => (
          <motion.div
            key={index}
            className="shrink-0 relative group/logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: (index % images.length) * 0.1 }}
          >
            <div className="md:w-32 md:h-32  rounded-full md:p-6 flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.05)]  transition-all duration-300 group-hover/logo:shadow-[0_8px_30px_rgb(59,130,246,0.1)] group-hover/logo:border-blue-100 group-hover/logo:-y-1">
              <Image
                alt={`Client Logo ${index + 1}`}
                src={src}
                width={150}
                height={150}
                className="object-contain rounded-full  opacity-70 transition-all duration-300 group-hover/logo:grayscale-0 group-hover/logo:opacity-100 group-hover/logo:scale-"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ImagesClient;
