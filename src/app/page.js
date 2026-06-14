"use client";

import { useState, useEffect } from "react";

export default function Home() {
  // Mobile menu open/close state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Catalogue slider state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const [viewMode, setViewMode] = useState("slider"); // 'slider' or 'grid'

  // Selected high-quality processed catalogue images with descriptions
  const cataloguePages = [
    {
      num: 1,
      file: "product_1.png",
      title: "Traditional Masala Box",
      description:
        "A round brass spice container with individual compartments and a beautifully hammered lid.",
    },
    {
      num: 2,
      file: "product_2.png",
      title: "Handcrafted Brass Kadhai",
      description:
        "Heavy-gauge hammered brass wok with sturdy handles, ideal for traditional high-heat cooking.",
    },
    {
      num: 3,
      file: "product_4.png",
      title: "Hammered Brass Cooking Pot",
      description:
        "Flat-bottomed heavy-duty brass cooking vessel designed for even heat distribution.",
    },
    {
      num: 4,
      file: "product_6.png",
      title: "Artisanal Brass Handi",
      description:
        "Deep cooking pot featuring a rustic hand-hammered texture and matching cover lid.",
    },
    {
      num: 5,
      file: "product_7.png",
      title: "Hand-Hammered Serving Platter",
      description:
        "Exquisite round brass serving tray featuring dual integrated helper handles.",
    },
    {
      num: 6,
      file: "product_8.png",
      title: "Golden Hammered Handi",
      description:
        "Heavy-gauge brass cooking pot finished with an elegant hand-turned dome lid.",
    },
    {
      num: 7,
      file: "product_9.png",
      title: "Premium Saucepan",
      description:
        "Polished heavy brass saucepot equipped with a long brass handle and custom lid.",
    },
    {
      num: 8,
      file: "product_11.png",
      title: "Ornate Brass Sigri Bowl",
      description:
        "Exquisitely carved traditional serving bowl raised on decorative metal legs.",
    },
    {
      num: 9,
      file: "product_12.png",
      title: "Traditional Thali Set",
      description:
        "Full brass dining plate set complete with nested katoris (bowls) and a polished tumbler.",
    },
    {
      num: 10,
      file: "product_13.png",
      title: "Brass Serving Handi",
      description:
        "Polished brass serveware dish designed with a sleek flat lid for dinner service.",
    },
    {
      num: 11,
      file: "product_17.png",
      title: "Stacked Cooking Handi Set",
      description:
        "Three nested, hand-hammered brass handi pots topped with a single matching lid.",
    },
    {
      num: 12,
      file: "product_18.png",
      title: "Ghee Pot",
      description:
        "A traditional brass ghee pot complete with a matching lid and serving spoon.",
    },
    {
      num: 13,
      file: "product_16.png",
      title: "Flower Vase",
      description:
        "An elegant, hand-polished brass flower vase with a slender neck.",
    },
    {
      num: 14,
      file: "product_19.png",
      title: "Slender Flower Vases Set",
      description:
        "A set of three polished brass flower vases designed in varying heights.",
    },
    {
      num: 15,
      file: "product_20.png",
      title: "Hammered Brass Bucket",
      description:
        "A deep golden ice or decorative bucket featuring dual side ring handles.",
    },
    {
      num: 16,
      file: "product_21.png",
      title: "Multi-Tier Diya Stand",
      description:
        "Intricately detailed brass oil lamp stand designed for traditional lighting.",
    },
    {
      num: 17,
      file: "product_22.png",
      title: "Matching Brass Vases",
      description:
        "A pair of two elegant, hand-polished brass flower vases with classic contours.",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === cataloguePages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? cataloguePages.length - 1 : prev - 1,
    );
  };

  const openLightbox = (imageSrc) => {
    setLightboxImage(imageSrc);
    setIsLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  // Close mobile menu on click
  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-accent-gold selection:text-primary">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#0F1214]/90 backdrop-blur-md border-b border-[#CFA15C]/25 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#home" className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Shree Sai Anand Enterprises Logo"
                  className="h-16 w-auto object-contain py-1"
                />
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => handleNavClick("home")}
                className="text-gray-300 hover:text-accent-gold transition-colors font-medium text-sm tracking-wide cursor-pointer font-sans"
              >
                HOME
              </button>
              <button
                onClick={() => handleNavClick("catalogue")}
                className="text-gray-300 hover:text-accent-gold transition-colors font-medium text-sm tracking-wide cursor-pointer font-sans"
              >
                CATALOGUES
              </button>
              <button
                onClick={() => handleNavClick("about")}
                className="text-gray-300 hover:text-accent-gold transition-colors font-medium text-sm tracking-wide cursor-pointer font-sans"
              >
                ABOUT US
              </button>
              <button
                onClick={() => handleNavClick("contact")}
                className="text-gray-300 hover:text-accent-gold transition-colors font-medium text-sm tracking-wide cursor-pointer font-sans"
              >
                CONTACT US
              </button>
            </nav>

            {/* Contact CTA */}
            <div className="hidden md:block">
              <a
                href="tel:+919897583899"
                className="inline-flex items-center justify-center px-5 py-2.5 border border-accent-gold text-xs font-semibold tracking-wider text-accent-gold rounded-md hover:bg-accent-gold hover:text-primary transition-all duration-300 cursor-pointer font-sans"
              >
                CALL +91 98975 83899
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-accent-gold focus:outline-none cursor-pointer"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <svg
                    className="block h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="block h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0F1214] border-b border-[#CFA15C]/25 transition-all">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              <button
                onClick={() => handleNavClick("home")}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-[#1E2522] hover:text-accent-gold transition-all cursor-pointer font-sans"
              >
                HOME
              </button>
              <button
                onClick={() => handleNavClick("catalogue")}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-[#1E2522] hover:text-accent-gold transition-all cursor-pointer font-sans"
              >
                CATALOGUES
              </button>
              <button
                onClick={() => handleNavClick("about")}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-[#1E2522] hover:text-accent-gold transition-all cursor-pointer font-sans"
              >
                ABOUT US
              </button>
              <button
                onClick={() => handleNavClick("contact")}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-[#1E2522] hover:text-accent-gold transition-all cursor-pointer font-sans"
              >
                CONTACT US
              </button>
              <div className="pt-4 px-3">
                <a
                  href="tel:+919897583899"
                  className="block w-full text-center py-3 border border-accent-gold text-accent-gold font-semibold rounded-md hover:bg-accent-gold hover:text-primary transition-all cursor-pointer font-sans"
                >
                  CALL NOW: +91 98975 83899
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-[#0F1214] py-24 md:py-36 overflow-hidden flex items-center border-b border-[#CFA15C]/10"
      >
        {/* Subtle decorative background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/15 via-[#0F1214]/60 to-[#0F1214]" />

        {/* Abstract brass overlay */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-[#CFA15C] to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Wording */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#CFA15C]/35 bg-[#CFA15C]/10 text-xs font-semibold tracking-widest text-accent-gold">
              <svg
                className="w-3 h-3 fill-accent-gold animate-pulse"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="12" />
              </svg>
              ESTABLISHED IN 1999 | 25+ YEARS OF METALLURGY
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white leading-tight tracking-tight">
              Handcrafted Purity: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-amber-400 to-accent-copper">
                Tin-Coated Brass
              </span>{" "}
              <br />
              Cookware & Decor
            </h1>
            <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Reviving India&apos;s ancient science of healthy culinary craft.
              We manufacture premium-grade brass utensils finished with
              traditional tin coating (
              <span className="text-accent-gold font-medium">Kalai</span>),
              shielding your health from modern non-stick chemicals.
            </p>

            {/* Direct Supplier Wording */}
            <div className="pt-4 border-t border-gray-800/80 max-w-xl text-xs text-gray-400 font-light tracking-wide leading-relaxed text-center lg:text-left">
              <span className="text-[#CFA15C] font-semibold uppercase tracking-wider block mb-1">
                Trusted Industry Supplier
              </span>
              We supply high-volume orders to leading cookware brands.
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => handleNavClick("catalogue")}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-semibold rounded-md text-[#1E2522] bg-accent-gold hover:bg-white hover:text-[#1E2522] shadow-lg hover:shadow-accent-gold/20 transition-all duration-300 cursor-pointer"
              >
                EXPLORE CATALOGUE
              </button>
              <button
                onClick={() => handleNavClick("contact")}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-gray-600 hover:border-accent-gold text-base font-semibold rounded-md text-white hover:text-accent-gold bg-transparent transition-all duration-300 cursor-pointer"
              >
                GET IN TOUCH
              </button>
            </div>
          </div>

          {/* Hero Featured Image (Logo representation) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-md lg:max-w-full">
              {/* Outer decorative golden border frame */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-accent-gold to-accent-copper opacity-30 blur-lg group-hover:opacity-50 transition duration-1000" />
              <div className="relative bg-[#13171A] p-6 rounded-2xl border border-accent-gold/30 shadow-2xl flex flex-col items-center justify-center">
                <img
                  src="/logo.png"
                  alt="Shree Sai Anand Premium Logo"
                  className="w-full h-auto max-h-[360px] object-contain rounded-lg shadow-inner group-hover:scale-[1.02] transition duration-500"
                />
                <div className="mt-6 text-center">
                  <h3 className="text-[#CFA15C] font-serif text-lg tracking-wider">
                    SHREE SAI ANAND ENTERPRISES
                  </h3>
                  <p className="text-gray-400 text-xs mt-1 uppercase tracking-widest font-sans font-medium">
                    Moradabad&apos;s Finest Metallurgy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Benefits Section */}
      <section
        id="health"
        className="bg-[#F3EFF8] py-20 border-b border-[#4A5D4E]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Health Info Details */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-accent-copper text-xs font-bold uppercase tracking-widest">
                Medical & Health Grade Cookware
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-primary leading-tight">
                Why Doctors Recommend Tin-Coated Brass
              </h2>
              <p className="text-gray-600 font-light leading-relaxed">
                Modern cooking relies heavily on synthetic non-stick coatings.
                When heated, these coatings release chemicals and microplastics
                into your ingredients.
              </p>
              <p className="text-gray-600 font-light leading-relaxed">
                By combining pure brass with a traditional layer of hand-applied
                tin (<span className="text-[#B87333] font-semibold">Kalai</span>
                ), we create a non-reactive, safe, and mineral-enriching surface
                that is naturally organic.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center flex-shrink-0 text-accent-copper font-serif font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-primary">
                      Eliminates Toxic PFOA/PFTE
                    </h4>
                    <p className="text-sm text-gray-500">
                      Zero synthetic chemical layers that can peel off or
                      vaporize at high temperatures.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center flex-shrink-0 text-accent-copper font-serif font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-primary">
                      Traditional Tin Lining (Kalai)
                    </h4>
                    <p className="text-sm text-gray-500">
                      Prevents acidic reactions with tamarind, tomato, or lemon,
                      while preserving raw copper benefits.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center flex-shrink-0 text-accent-copper font-serif font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-primary">
                      Mineral Infusion
                    </h4>
                    <p className="text-sm text-gray-500">
                      Cookware slowly infuses vital zinc and copper minerals
                      essential for metabolism and immunity.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Grid (Teflon vs Tin-Coated Brass) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Teflon card */}
              <div className="p-8 bg-white rounded-2xl border border-red-200/50 shadow-md flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-bold text-lg">
                    ✗
                  </div>
                  <h3 className="font-serif font-bold text-red-800 text-xl">
                    Non-Stick & Teflon
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-500 font-light">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>Coated with PTFE/PFOA plastics.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>
                        Degrades at high heat, releasing toxic chemical fumes.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>
                        Releases millions of microplastics into your food when
                        scratched.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>Short lifespan, discarded within 1-2 years.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8 text-xs font-semibold text-red-600 uppercase tracking-widest bg-red-50 py-2 px-4 rounded text-center">
                  Health Risk Warned By Doctors
                </div>
              </div>

              {/* Tin Coated Brass Card */}
              <div className="p-8 bg-gradient-to-b from-[#1E2522] to-[#121614] rounded-2xl border border-accent-gold/45 shadow-xl flex flex-col justify-between text-white relative overflow-hidden">
                {/* Gold background flare */}
                <div className="absolute -right-8 -top-8 w-24 h-24 bg-accent-gold/10 rounded-full blur-xl" />
                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-accent-gold text-[#1e2522] flex items-center justify-center font-bold text-lg">
                    ✓
                  </div>
                  <h3 className="font-serif font-bold text-[#CFA15C] text-xl">
                    Brass + Tin Coating
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-300 font-light">
                    <li className="flex items-start gap-2">
                      <span className="text-accent-gold font-bold">•</span>
                      <span>100% natural and chemical-free.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent-gold font-bold">•</span>
                      <span>
                        Tin lining (Kalai) protects against acid reactivity.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent-gold font-bold">•</span>
                      <span>
                        Promotes digestion and improves immune system health.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent-gold font-bold">•</span>
                      <span>
                        Heirloom quality, lasts generations with simple
                        re-tinning.
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8 text-xs font-semibold text-accent-gold uppercase tracking-widest bg-accent-gold/15 border border-accent-gold/30 py-2 px-4 rounded text-center relative z-10">
                  Highly Recommended by Health Experts
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Catalogue Section */}
      <section
        id="catalogue"
        className="bg-white py-20 border-b border-[#4A5D4E]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-4">
              <span className="text-accent-copper text-xs font-bold uppercase tracking-widest font-sans">
                Handcrafted Products
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-primary tracking-tight">
                Explore Our Product Range
              </h2>
              <p className="text-gray-500 font-light max-w-2xl text-sm">
                Browse our premium collection of hand-hammered brass
                kitchenware, serveware, and home decor items below. View the
                items in a slideshow or all together in a grid layout.
              </p>
            </div>

            {/* Layout switch controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setViewMode("slider")}
                className={`px-4 py-2 text-xs font-semibold tracking-wider rounded-md border cursor-pointer transition-all ${viewMode === "slider" ? "bg-accent-gold text-primary border-accent-gold" : "bg-transparent text-gray-500 border-gray-200 hover:text-primary"}`}
              >
                SLIDESHOW
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`px-4 py-2 text-xs font-semibold tracking-wider rounded-md border cursor-pointer transition-all ${viewMode === "grid" ? "bg-accent-gold text-primary border-accent-gold" : "bg-transparent text-gray-500 border-gray-200 hover:text-primary"}`}
              >
                GRID VIEW
              </button>
            </div>
          </div>

          {/* Slider Layout */}
          {viewMode === "slider" && (
            <div className="relative bg-[#FAF8F5] p-6 sm:p-12 rounded-3xl border border-gray-100 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Text descriptor */}
                <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
                  <div className="space-y-2">
                    <span className="text-[#CFA15C] font-semibold text-sm tracking-widest font-mono uppercase">
                      PRODUCT {cataloguePages[currentSlide].num} OF{" "}
                      {cataloguePages.length}
                    </span>
                    <h3 className="text-2xl font-serif text-primary font-bold">
                      {cataloguePages[currentSlide].title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm font-normal leading-relaxed">
                    {cataloguePages[currentSlide].description}
                  </p>
                  <p className="text-gray-400 text-xs font-light">
                    Click the product image to view a larger high-res zoom.
                  </p>
                  <div className="flex items-center justify-center lg:justify-start gap-4">
                    <button
                      onClick={prevSlide}
                      className="w-12 h-12 rounded-full border border-gray-200 hover:border-accent-gold flex items-center justify-center bg-white text-primary hover:text-accent-gold shadow-sm hover:shadow-md transition-all cursor-pointer"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={nextSlide}
                      className="w-12 h-12 rounded-full border border-gray-200 hover:border-accent-gold flex items-center justify-center bg-white text-primary hover:text-accent-gold shadow-sm hover:shadow-md transition-all cursor-pointer"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Catalog Image Showcase */}
                <div className="lg:col-span-7 flex justify-center">
                  <div
                    onClick={() =>
                      openLightbox(
                        `/processed_catalogue/${cataloguePages[currentSlide].file}`,
                      )
                    }
                    className="relative group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md cursor-zoom-in max-h-[500px] aspect-[4/5] flex items-center justify-center w-full max-w-sm"
                  >
                    <img
                      src={`/processed_catalogue/${cataloguePages[currentSlide].file}`}
                      alt={cataloguePages[currentSlide].title}
                      className="w-full h-full object-contain p-6 group-hover:scale-[1.03] transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                      <span className="text-white text-xs font-semibold tracking-wider border border-white/50 px-4 py-2 rounded-md bg-black/30 backdrop-blur-sm">
                        CLICK TO ZOOM PRODUCT
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid Layout */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {cataloguePages.map((page, idx) => (
                <div
                  key={idx}
                  onClick={() =>
                    openLightbox(`/processed_catalogue/${page.file}`)
                  }
                  className="group bg-[#FAF8F5] p-3 rounded-2xl border border-gray-200 hover:border-accent-gold shadow-sm hover:shadow-xl transition-all duration-300 cursor-zoom-in"
                >
                  <div className="aspect-[4/5] bg-white rounded-lg overflow-hidden border border-gray-100 flex items-center justify-center relative">
                    <img
                      src={`/processed_catalogue/${page.file}`}
                      alt={page.title}
                      className="w-full h-full object-contain p-4 group-hover:scale-[1.05] transition duration-500"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#1E2522]/90 backdrop-blur-sm text-accent-gold text-[10px] font-bold px-2 py-0.5 rounded border border-accent-gold/20">
                      NO. {page.num}
                    </div>
                  </div>
                  <div className="mt-3 text-center">
                    <h4 className="text-xs font-bold text-primary font-serif truncate">
                      {page.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        className="bg-[#FAF8F5] py-20 border-b border-[#4A5D4E]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story Image Panel */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex justify-center">
              <div className="relative max-w-md w-full">
                {/* Background frame decoration */}
                <div className="absolute -bottom-6 -left-6 w-full h-full border-4 border-accent-gold rounded-2xl -z-10" />
                <div className="relative bg-[#1E2522] rounded-2xl overflow-hidden shadow-2xl p-6 border border-[#CFA15C]/20 text-white space-y-6">
                  <h4 className="font-serif text-accent-gold text-2xl border-b border-accent-gold/30 pb-4">
                    Our Manufacturing Philosophy
                  </h4>
                  <ul className="space-y-4 font-light text-sm text-gray-300">
                    <li className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-accent-gold flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>
                        **25+ Years of Tradition:** Handcrafting cookware in
                        Moradabad (the legendary Metal City) using ancient
                        smithing techniques.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-accent-gold flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>
                        **Hand-applied Tin Lining:** Each vessel undergoes
                        custom *Kalai* coating by local artisans using pure
                        element tin.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-accent-gold flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>
                        **Premium Brass Alloy:** Sourcing high-purity copper and
                        zinc alloys, creating pieces designed to last a
                        lifetime.
                      </span>
                    </li>
                  </ul>
                  <div className="pt-2 flex justify-between items-center text-xs font-bold text-accent-gold">
                    <span>SHREE SAI ANAND ENTERPRISES</span>
                    <span>SINCE 1999</span>
                  </div>
                </div>
              </div>
            </div>

            {/* About Wording */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <span className="text-accent-copper text-xs font-bold uppercase tracking-widest font-sans">
                Crafting Heritage
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-primary tracking-tight">
                Over 25 Years of Metal Excellence in Moradabad
              </h2>
              <p className="text-gray-600 font-light leading-relaxed">
                Founded in 1999 in Moradabad, Uttar Pradesh, **Shree Sai Anand
                Enterprises** began with a mission to preserve India&apos;s rich
                traditional metal craft while meeting modern safety needs.
              </p>
              <p className="text-gray-600 font-light leading-relaxed">
                As specialized manufacturers of tin-coated brass cookware,
                hammered handis, copper utensils, and luxury home decor
                products, we combine heavy-gauge metal bases with expert
                tinning. This protects families from chemical coatings while
                infusing daily meals with healthy copper and zinc
                micro-nutrients.
              </p>

              {/* Stat box grid */}
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-200">
                <div className="space-y-1">
                  <h3 className="text-3xl font-serif font-bold text-accent-copper">
                    25+
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                    Years Legacy
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-serif font-bold text-accent-copper">
                    100%
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                    Safe Metals
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-serif font-bold text-accent-copper">
                    Lakhs
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                    Bulk Value
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us & Map Section */}
      <section
        id="contact"
        className="bg-[#1E2522] text-white py-20 relative overflow-hidden"
      >
        {/* Decorative background shapes */}
        <div className="absolute left-0 bottom-0 w-1/3 h-1/2 bg-[#CFA15C]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <span className="text-accent-gold text-xs font-bold uppercase tracking-widest font-sans">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white tracking-tight">
              Partner With Us
            </h2>
            <p className="text-gray-300 font-light text-sm">
              Have questions about bulk orders, custom sizing, or tin-plating
              services? Send us a message or request a callback, and our team
              will assist you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Contact Details (Left Column) */}
            <div className="lg:col-span-5 bg-[#171D1B] p-8 sm:p-10 rounded-2xl border border-gray-700/80 shadow-2xl flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <h3 className="font-serif text-accent-gold text-2xl font-bold border-b border-gray-700 pb-3 font-serif">
                  Get in Touch
                </h3>

                {/* Phone Card */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-gray-800 text-accent-gold flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-xs uppercase tracking-wider text-gray-400 font-bold font-sans">
                      Call / WhatsApp
                    </h5>
                    <p className="text-lg text-white font-medium mt-1 font-sans">
                      +91 98975 83899
                    </p>
                    <p className="text-xs text-gray-400 mt-1 font-sans">
                      Alternative B2B Lines: +91 80444 57178, +91 80477 82280
                    </p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-gray-800 text-accent-gold flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-xs uppercase tracking-wider text-gray-400 font-bold font-sans">
                      Email Address
                    </h5>
                    <p className="text-base text-white font-medium mt-1 font-sans">
                      ravikuma376@gmail.com
                    </p>
                  </div>
                </div>

                {/* Registered Office Address Card */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-gray-800 text-accent-gold flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-xs uppercase tracking-wider text-gray-400 font-bold font-sans">
                      Registered Office Address
                    </h5>
                    <p className="text-xs text-gray-300 font-light mt-1 leading-relaxed font-sans">
                      Near Abdhulla Market, Bhatti Street, Moradabad,
                      <br />
                      Uttar Pradesh - 244001, India
                    </p>
                  </div>
                </div>

                {/* Actual Manufacturing Unit Address Card */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-gray-800 text-accent-gold flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-xs uppercase tracking-wider text-accent-gold font-bold font-sans">
                      Actual Manufacturing Unit Address
                    </h5>
                    <p className="text-sm text-white font-medium mt-1 leading-relaxed font-sans">
                      Near Chamunda mandir, Vijay nagar Rampur road, Moradabad,
                      <br />
                      Uttar Pradesh - 244001, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-700/60">
                <a
                  href="tel:+919897583899"
                  className="w-full inline-flex items-center justify-center px-6 py-4 border border-transparent text-sm font-bold tracking-wider rounded-md text-[#1E2522] bg-accent-gold hover:bg-white hover:text-primary transition-all duration-300 cursor-pointer font-sans"
                >
                  CALL NOW FOR DISCUSSIONS
                </a>
              </div>
            </div>

            {/* Map (Right Column) */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-gray-700/80 shadow-2xl bg-gray-900 min-h-[400px]">
              <iframe
                title="Shree Sai Anand Enterprises Factory Location"
                src="https://maps.google.com/maps?q=Chamunda%20mandir%2C%20Vijay%20nagar%20Rampur%20road%2C%20Moradabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 min-h-[400px]"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox / Fullscreen Image Zoom Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 transition-all p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-accent-gold focus:outline-none p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
          >
            <svg
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex items-center justify-center relative">
            <img
              src={lightboxImage}
              alt="Fullscreen Zoomed Catalogue Page"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0F1214] text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-gray-800 pb-12">
          {/* Logo Brand Info (Col 1-5) */}
          <div className="md:col-span-5 space-y-4 text-center md:text-left">
            <img
              src="/logo.png"
              alt="Shree Sai Anand Premium Logo"
              className="h-20 w-auto object-contain mx-auto md:mx-0 opacity-90"
            />
            <p className="text-sm text-gray-400 font-light max-w-sm leading-relaxed">
              Moradabad&apos;s leading metallurgy manufacturer. Crafting
              non-reactive, tin-coated brass cookware sets and elite home decor
              creations since 1999.
            </p>
            <div className="pt-2 flex justify-center md:justify-start">
              <a
                href="https://www.indiamart.com/shree-sai-anand-enterprises/?srsltid=AfmBOopUuNOCoKfYMZzRsATGnqQ1nO1D6YRXnr8EeuLRd-dUVI8yWROV"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-accent-gold/30 rounded-lg text-accent-gold hover:bg-accent-gold hover:text-primary transition-all duration-300 text-xs font-semibold tracking-wider cursor-pointer"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                Verified IndiaMART Seller
              </a>
            </div>
          </div>

          {/* Quick Links (Col 6-8) */}
          <div className="md:col-span-3 space-y-4 text-center md:text-left">
            <h4 className="font-serif text-white text-base tracking-wider uppercase font-semibold">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNavClick("home")}
                  className="hover:text-accent-gold transition-colors cursor-pointer"
                >
                  Back to Top
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick("catalogue")}
                  className="hover:text-accent-gold transition-colors cursor-pointer"
                >
                  Product Catalogue
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick("about")}
                  className="hover:text-accent-gold transition-colors cursor-pointer"
                >
                  About Our Legacy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick("contact")}
                  className="hover:text-accent-gold transition-colors cursor-pointer"
                >
                  Factory Contact
                </button>
              </li>
              <li>
                <a
                  href="https://www.indiamart.com/shree-sai-anand-enterprises/?srsltid=AfmBOopUuNOCoKfYMZzRsATGnqQ1nO1D6YRXnr8EeuLRd-dUVI8yWROV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent-gold transition-colors inline-flex items-center gap-1 cursor-pointer font-sans"
                >
                  IndiaMART Store ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (Col 9-12) */}
          <div className="md:col-span-4 space-y-4 text-center md:text-left">
            <h4 className="font-serif text-white text-base tracking-wider uppercase font-semibold">
              Office Contacts
            </h4>
            <div className="space-y-2 text-xs font-light">
              <p className="text-sm text-gray-300 font-sans">
                📞 +91-9897583899
              </p>
              <p className="text-sm text-gray-300 font-sans">
                ✉️ ravikuma376@gmail.com
              </p>
              <p className="leading-relaxed mt-2 text-gray-400 font-sans">
                <span className="font-bold text-accent-gold uppercase tracking-wider block text-[10px]">
                  Registered Office:
                </span>
                Near Abdhulla Market, Bhatti Street, Moradabad, UP - 244001
              </p>
              <p className="leading-relaxed mt-2 text-gray-300 font-sans">
                <span className="font-bold text-accent-gold uppercase tracking-wider block text-[10px]">
                  Manufacturing Unit:
                </span>
                Near Chamunda mandir, Vijay nagar Rampur road, Moradabad, UP -
                244001
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} Shree Sai Anand Enterprises. All
            Rights Reserved. Moradabad.
          </p>
          <p className="text-gray-500">Estd. 1999 | Handcrafted in India.</p>
        </div>
      </footer>
    </div>
  );
}
