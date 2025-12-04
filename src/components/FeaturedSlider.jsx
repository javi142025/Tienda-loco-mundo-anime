import { useState, useEffect } from "react";

export default function FeaturedSlider({ images = [] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % images.length);
    }, 3000);
    return () => clearInterval(id);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full h-60 md:h-80 overflow-hidden rounded-xl shadow-lg">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt=""
          className={`absolute w-full h-full object-cover transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
