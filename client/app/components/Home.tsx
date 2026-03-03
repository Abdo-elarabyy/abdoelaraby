'use client';
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const HomeComponent = () => {
  return (
    <section
      className="px-2 md:px-6 w-full section relative min-h-screen flex items-center justify-center md:justify-between flex-col-reverse lg:flex-row gap-10 py-20 lg:py-0 mb-10 overflow-hidden"
      id="home"
    >
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 20 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="text-xl md:text-3xl font-bold space-y-6 z-10"
      >
        <h1 className="text-3xl md:text-5xl">
          Hi i&apos;m <span className="text-third font-extrabold">Abdallah Elaraby</span>
        </h1>
        <div className="text-lg md:text-2xl font-normal text-white/70 md:w-3/4">
          A Video Editor with 4+ years of experience in the field.
        </div>

        <div className="flex justify-center md:justify-start gap-4 w-full">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-second bg-white/30 border border-white hover:bg-white/20 p-2 px-4 cursor-pointer duration-300 rounded-full"
          >
            Contact Me
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-second bg-white/30 border border-white hover:bg-white/20 p-2 px-4 cursor-pointer duration-300 rounded-full"
          >
            View Work
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: -10 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className="relative flex flex-col items-center"
      >
        <div className="flex justify-between w-full  gap-5 relative z-20 translate-y-10">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src="/after.png"
              alt="After Effects"
              width={80}
              height={80}
              className="rounded-lg object-cover shadow-xl relative left-5"
            />
          </motion.div>

          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <Image
              src="/davinci.png"
              alt="DaVinci"
              width={100}
              height={100}
              className="rounded-lg object-cover shadow-xl relative right-5"
            />
          </motion.div>
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="relative z-10"
        >
          <Image
            src="/IMG_3409.PNG"
            alt="Abdallah Elaraby"
            width={500}
            height={500}
            className="rounded-2xl object-cover shadow-2xl "
          />
        </motion.div>

        <div className="flex justify-between w-full  gap-5 relative z-20 -translate-y-10">
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          >
            <Image
              src="/photoshop.png"
              alt="Photoshop"
              width={80}
              height={80}
              className="rounded-lg object-cover shadow-xl"
            />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          >
            <Image
              src="/premier.png"
              alt="Premiere"
              width={80}
              height={80}
              className="rounded-lg object-cover shadow-xl"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HomeComponent;
