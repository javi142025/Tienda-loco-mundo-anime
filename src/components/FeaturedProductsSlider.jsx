import React, { useEffect, useRef } from "react";
import ProductCard from "./ProductCard";
import "./featuredSlider.css";

export default function FeaturedProductsSlider({ products }) {
  const sliderRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollLeft += 240;
        if (
          sliderRef.current.scrollLeft + sliderRef.current.offsetWidth >=
          sliderRef.current.scrollWidth
        ) {
          sliderRef.current.scrollLeft = 0;
        }
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="featured-slider-container">
      <div className="featured-slider" ref={sliderRef}>
        {products.map((p) => (
          <div key={p.id} className="featured-slide-item">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
