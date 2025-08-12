import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(1);

  const slides = [
    {
      id: 1,
      title: "NEW PRICE MARKED RANGE",
      subtitle: "AVAILABLE NOW",
      disclaimer: "ENJOY RESPONSIBLY",
      bgGradient: "from-green-800 to-green-600",
    },
    {
      id: 2,
      title: "PREMIUM WHOLESALE",
      subtitle: "BEST PRICES",
      disclaimer: "TRADE CUSTOMERS ONLY",
      bgGradient: "from-brand-navy to-blue-800",
    },
    {
      id: 3,
      title: "FAST DELIVERY",
      subtitle: "SCOTLAND WIDE",
      disclaimer: "NEXT DAY DELIVERY",
      bgGradient: "from-brand-red to-red-700",
    },
  ];

  const currentSlideData = slides.find(slide => slide.id === currentSlide) || slides[0];

  const nextSlide = () => {
    setCurrentSlide(current => current === slides.length ? 1 : current + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(current => current === 1 ? slides.length : current - 1);
  };

  const goToSlide = (slideId: number) => {
    setCurrentSlide(slideId);
  };

  return (
    <section className={`relative bg-gradient-to-r ${currentSlideData.bgGradient} text-white overflow-hidden`}>
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between">
          {/* Content */}
          <div className="flex-1 pr-8">
            <h2 className="text-5xl font-bold mb-4 leading-tight">
              {currentSlideData.title.split(' ').map((word, index) => (
                <span key={index}>
                  {word}
                  {index < currentSlideData.title.split(' ').length - 1 && <br />}
                </span>
              ))}
            </h2>
            <p className="text-xl mb-6 text-opacity-90 text-white">
              {currentSlideData.subtitle}
            </p>
            <p className="text-sm text-opacity-75 text-white">
              {currentSlideData.disclaimer}
            </p>
          </div>
          
          {/* Product Display Area */}
          <div className="flex-1 relative">
            {currentSlide === 1 ? (
              <div className="relative flex justify-center items-center">
                {/* Promotional badges */}
                <div className="absolute -top-8 left-1/4 bg-yellow-200 text-green-800 rounded-full px-6 py-4 font-bold text-center z-10 transform -rotate-12">
                  <div className="text-lg">NO.1</div>
                  <div className="text-sm">IRISH</div>
                  <div className="text-sm">WHISKEY</div>
                  <div className="text-xs">BY BOTH VALUE</div>
                  <div className="text-xs">AND VOLUME</div>
                </div>
                
                <div className="absolute -top-8 right-1/4 bg-yellow-200 text-green-800 rounded-full px-6 py-4 font-bold text-center z-10 transform rotate-12">
                  <div className="text-sm">JAMESON</div>
                  <div className="text-sm">HOLDS</div>
                  <div className="text-xl">74.0%</div>
                  <div className="text-xs">VALUE SHARE</div>
                  <div className="text-xs">OF THE IRISH</div>
                  <div className="text-xs">WHISKY</div>
                  <div className="text-xs">CATEGORY</div>
                </div>
                
                {/* Product showcase */}
                <div className="bg-white bg-opacity-20 rounded-lg p-8 backdrop-blur-sm">
                  <div className="text-center text-white">
                    <i className="fas fa-wine-bottle text-6xl mb-4"></i>
                    <p className="text-lg font-semibold">Jameson Irish Whiskey</p>
                    <p className="text-sm">Premium Collection</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white bg-opacity-20 rounded-lg p-8 backdrop-blur-sm">
                <div className="text-center text-white">
                  <i className="fas fa-box text-6xl mb-4"></i>
                  <p className="text-lg font-semibold">{currentSlideData.title}</p>
                  <p className="text-sm">{currentSlideData.subtitle}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Navigation arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      
      {/* Carousel indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((slide) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(slide.id)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentSlide === slide.id
                ? "bg-brand-red"
                : "bg-white bg-opacity-50 hover:bg-opacity-75"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
