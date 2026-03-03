/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Image from 'next/image';

const PortfolioComponent = () => {
  const shorts = [`A8SzrAu_DZs`, `OXnGoaSzXMU`, `rZbv5S9eHhw`, `bXEkUtHrWfk`, `zh7Pj3Ax02E`];
  const long = [`5vbiwH46li8`, `kQYItGNBpZo`, `d8PHrjUyDpM`, `ml0_oyHwgqk`, `eWru0wsrVTY`];

  const duplicatedShorts = [...shorts, ...shorts, ...shorts, ...shorts];
  const duplicatedLong = [...long, ...long, ...long, ...long];

  return (
    <motion.section
      id="portfolio"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="py-20 bg-[#0a0a0a] overflow-x-hidden min-h-screen flex flex-col justify-center gap-16"
    >
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-white mb-2">My Portfolio</h2>
        <div className="w-20 h-1 bg-third mx-auto rounded-full"></div>
      </div>

      <InfiniteRow
        videos={duplicatedShorts}
        direction="right"
        title="Shorts Content"
        isShorts={true}
      />
      <InfiniteRow
        videos={duplicatedLong}
        direction="left"
        title="Long Form Videos"
        isShorts={false}
      />
    </motion.section>
  );
};

const InfiniteRow = ({ videos, direction, title, isShorts }: any) => {
  const controls = useAnimation();
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const startRowAnimation = () => {
    controls.start({
      x: direction === 'left' ? [null, -2500] : [null, 0],
      transition: { duration: 60, ease: 'linear', repeat: Infinity },
    });
  };

  useEffect(() => {
    controls.start({
      x: direction === 'left' ? [0, -2500] : [-2500, 0],
      transition: { duration: 60, ease: 'linear', repeat: Infinity },
    });
  }, [controls, direction]);

  return (
    <div className="relative group">
      <h3 className="text-white/50 text-sm ml-10 mb-6 uppercase tracking-widest">{title}</h3>
      <div className="flex overflow-visible cursor-pointer">
        <motion.div className="flex gap-6 px-6" animate={controls}>
          {videos.map((id: string, index: number) => {
            const uniqueId = `${title}-${id}-${index}`;
            return (
              <VideoCard
                key={uniqueId}
                id={id}
                isShorts={isShorts}
                isActive={activeVideoId === uniqueId}
                onToggle={(active: any): any => {
                  if (active) {
                    setActiveVideoId(uniqueId);
                    controls.stop();
                  } else {
                    setActiveVideoId(null);
                    startRowAnimation();
                  }
                }}
              />
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

const VideoCard = ({ id, isShorts, isActive, onToggle }: any) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <motion.div
      onHoverStart={() => !isMobile && onToggle(true)}
      onHoverEnd={() => !isMobile && onToggle(false)}
      onClick={(e) => {
        if (isMobile) {
          e.stopPropagation();
          onToggle(!isActive);
        }
      }}
      whileHover={!isMobile ? { scale: 1.2, zIndex: 100 } : {}}
      animate={isActive ? { scale: 1.1, zIndex: 100 } : { scale: 1, zIndex: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`relative rounded-2xl overflow-hidden bg-gray-900 border border-white/10 shrink-0 shadow-2xl
                ${isShorts ? 'w-48 h-80 md:w-56 md:h-96' : 'w-80 h-48 md:w-96 md:h-56'}`}
    >
      {isActive ? (
        <div className="w-full h-full relative">
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=${isMobile ? 0 : 1}&controls=1&modestbranding=1&rel=0`}
            className="w-full h-full object-cover"
            allow="autoplay; encrypted-media"
            frameBorder="0"
          ></iframe>
          {isMobile && (
            <div className="absolute top-2 right-2 bg-red-600 text-white rounded-full px-2 py-1 text-[10px] font-bold">
              TAP TO CLOSE
            </div>
          )}
        </div>
      ) : (
        <div className="relative w-full h-full group">
          <Image
            width={isShorts ? 224 : 384}
            height={isShorts ? 384 : 224}
            src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`}
            alt="thumbnail"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            unoptimized
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-all">
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-red-600 group-hover:scale-110 transition-all duration-300">
              <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PortfolioComponent;
