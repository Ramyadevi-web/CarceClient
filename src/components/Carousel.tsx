import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CarouselSlide {
  id: number;
  imageUrl: string;
  title: string;
}

const slides: CarouselSlide[] = [
  {
    id: 1,
    imageUrl: "/outService1.JPG",
    title: "Title"
  },
  {
    id: 2,
    imageUrl: "/outService2.JPG",
    title: "Title"
  },
  {
    id: 3,
    imageUrl: "/ngoService1.jpg",
    title: "Title"
  },
  {
    id: 4,
    imageUrl: "/outService1.JPG",
    title: "Title"
  }
];

export function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    const newIndex = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    goToSlide(newIndex);
  };

  const goToNext = () => {
    const newIndex = (currentSlide + 1) % slides.length;
    goToSlide(newIndex);
  };

  return (
    <div className="relative w-full overflow-hidden" data-testid="carousel">
      {/* Carousel Container */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/9]">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            data-testid={`carousel-slide-${index}`}
          >

             {/* Blurred background layer to fill gray space */}
            <img
              src={slide.imageUrl}
              alt={slide.title}
              className="w-full h-full object-cover blur-lg scale-110"
              aria-hidden="true"
            />
            <img
              src={slide.imageUrl}
              alt={slide.title}
              className="absolute inset-0 z-10 w-full h-full object-contain"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            {/* Slide Content */}
            {/* <div className="absolute inset-0 flex items-end">
              <div className="max-w-7xl mx-auto w-full px-4 lg:px-8 pb-12 lg:pb-20">
                <h4 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-2xl" data-testid={`carousel-title-${index}`}>
                  {slide.title}
                </h4>
              </div>
            </div> */}
          </div>
        ))}

        {/* Navigation Buttons */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white h-12 w-12"
          onClick={goToPrevious}
          data-testid="button-carousel-prev"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white h-12 w-12"
          onClick={goToNext}
          data-testid="button-carousel-next"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>

        {/* Dot Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2" data-testid="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "w-8 bg-white"
                  : "w-2 bg-white/50 hover:bg-white/75"
              }`}
              data-testid={`carousel-indicator-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Wave Divider - Curved bottom transition */}
      <div className="relative -mt-px">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20 md:h-24 lg:h-28"
          preserveAspectRatio="none"
          data-testid="carousel-wave-divider"
        >
          <path
            d="M0,0 L0,60 Q360,120 720,60 T1440,60 L1440,0 Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </div>
  );
}
