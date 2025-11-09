import { useMousePosition } from "@/hooks/useMousePosition";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { clipAnim, textSlideAnim } from "@/anim/anim";

const slides = [
  "/images/slide-6.jpg",
  "/images/slide-7.jpg",
  "/images/slide-1.jpg",
  "/images/slide-5.jpg",
  "/images/slide-2.jpg",
  "/images/slide-3.jpg",
  "/images/slide-4.jpg",
];

const Slides = () => {
  const [hovered, setHovered] = useState(null);
  const { x, y } = useMousePosition();

  return (
    <>
      <div className="w-full h-screen flex items-center justify-center">
        <div
          className="max-lg:pl-4 p-4 flex items-start overflow-x-auto scrollbar-none snap-x snap-mandatory"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(null)}
        >
          <Swiper
            autoplay={{ delay: 2500 }}
            loop={true}
            modules={[Autoplay]}
            spaceBetween={16}
            breakpoints={{
              0: { slidesPerView: 1.2 },
              768: { slidesPerView: 3 },
              992: { slidesPerView: 4 },
            }}
          >
            {slides.map((img, i) => (
              <SwiperSlide key={i}>
                <motion.figure
                  key={i}
                  {...clipAnim}
                  custom={i}
                  className="size-full overflow-hidden"
                >
                  <Image
                    src={img}
                    width={2000}
                    height={2000}
                    className="w-[500px] h-[600px] object-cover rounded-xl select-none"
                    priority={true}
                    alt={`Slide ${i + 1}`}
                  />
                </motion.figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {hovered && (
          <motion.div
            className="fixed bg-p/50 rounded-full backdrop-blur-lg z-1000 "
            style={{
              left: x,
              top: y,
              translateX: "-50%",
              translateY: "-50%",
              pointerEvents: "none",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: { duration: 0.25, ease: [0.76, 0, 0.24, 1] },
            }}
            exit={{
              opacity: 0,
              scale: 0,
              transition: {
                duration: 0.25,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.5,
              },
            }}
          >
            <motion.div className="w-40 h-40 flex items-center justify-center gap-2">
              <div className="h-fit overflow-hidden">
                <motion.p
                  className="text-s font-neue-medium text-[1rem]"
                  {...textSlideAnim}
                >
                  Drag
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Slides;
