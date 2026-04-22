/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  List, 
  Plant, 
  PenNib, 
  Wall, 
  Snowflake, 
  CaretRight, 
  Star, 
  Phone, 
  EnvelopeSimple, 
  MapPin 
} from "@phosphor-icons/react";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const appRef = useRef(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time)=>{
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (lenisRef.current) {
      if (targetId === '#') {
        lenisRef.current.scrollTo(0, { offset: 0, duration: 1.5 });
      } else {
        lenisRef.current.scrollTo(`#${targetId}`, { offset: -80, duration: 1.5 });
      }
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar animation
      gsap.fromTo('.navbar-animate',
        { yPercent: -100 },
        { yPercent: 0, duration: 1.8, ease: "expo.out", delay: 1 }
      );
      
      gsap.fromTo('.nav-link-item',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: 1.5 }
      );

      // Hero specific silky animations
      gsap.fromTo('.hero-bg',
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 2.5, ease: "power2.out", delay: 0.5 }
      );
      gsap.fromTo('.hero-title', 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 2, ease: "expo.out", delay: 1 }
      );
      gsap.fromTo('.hero-subtitle', 
        { opacity: 0, y: 40 }, 
        { opacity: 1, y: 0, duration: 2, ease: "expo.out", delay: 1.3 } // 0.3s delay relative to the title
      );
      gsap.fromTo('.hero-buttons', 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 2, ease: "expo.out", delay: 1.6 } // another 0.3s delay
      );

      gsap.utils.toArray('.animate-on-scroll').forEach((elem: any) => {
        gsap.fromTo(elem,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: elem,
              start: "top 85%",
            }
          }
        );
      });
      
      gsap.utils.toArray('.stagger-grid').forEach((grid: any) => {
        gsap.fromTo(grid.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 85%",
            }
          }
        );
      });
    }, appRef);

    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        // Offset by a third of the window height for better highlight switching
        if (sectionTop <= window.innerHeight / 3) {
          current = section.getAttribute("id") || "home";
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "Portfolio", id: "portfolio" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <div ref={appRef} className="bg-background text-on-background font-body-lg antialiased min-h-screen overflow-x-hidden">
      {/* TopAppBar */}
      <header className="navbar-animate fixed top-0 left-0 w-full z-50 bg-primary/95 backdrop-blur-md border-b border-white/10 shadow-sm">
        <div className="flex items-center h-20 max-w-7xl mx-auto px-4 md:px-8 w-full relative">
          <div className="flex-1 flex justify-start items-center">
            {/* Logo Wrapper */}
            <a
              className="flex items-center z-10 hover:opacity-80 transition-opacity duration-300 -translate-y-2"
              href="#"
              onClick={(e) => handleNavClick(e, '#')}
            >
              <img 
                src="https://i.ibb.co/ksFtnvth/Untitled.png" 
                alt="Heritage Landscapes Full Logo"
                className="h-8 md:h-12 w-auto object-contain drop-shadow-md"
              />
            </a>
          </div>
          <nav className="hidden md:flex items-center justify-center space-x-6 absolute left-1/2 transform -translate-x-1/2 w-full max-w-max">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`nav-link-item opacity-0 font-sans tracking-tight text-xs font-semibold uppercase pb-1 transition-all duration-300 border-b-2
                  ${activeSection === item.id 
                    ? "text-white border-white" 
                    : "text-white/60 border-transparent hover:text-white hover:border-white/50"}
                `}
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="flex-1 flex justify-end items-center">
            <a
              className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-emerald-600 text-white font-label-sm text-xs uppercase hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 rounded-full"
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Request Quote
            </a>
            {/* Mobile Menu Toggle */}
            <button className="md:hidden text-white p-2 hover:opacity-80 transition-opacity z-10">
              <List className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="home">
          <div className="absolute inset-0 z-0 hero-bg opacity-0">
            <img
              alt="Hero Background"
              className="w-full h-full object-cover object-center"
              src="https://i.ibb.co/8DDy2RGP/pexels-artbovich-7174105.webp"
            />
            <div className="absolute inset-0 bg-primary/70"></div>
          </div>
          <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-gutter text-center">
            <h1 className="font-display-xl text-display-xl text-on-primary mb-6 max-w-4xl mx-auto tracking-tight hero-title opacity-0">
              Nature. <span className="font-serif italic font-normal text-white">Perfected.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-surface-container-highest mb-10 max-w-2xl mx-auto font-light hero-subtitle shadow-black opacity-0">
              The ultimate outdoor experience. Designed for your estate. Crafted to last.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 hero-buttons opacity-0">
              <a
                className="inline-flex items-center justify-center px-8 py-4 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase hover:bg-secondary-fixed transition-colors w-full sm:w-auto rounded"
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
              >
                Request a Quote
              </a>
              <a
                className="inline-flex items-center justify-center px-8 py-4 border border-outline text-on-primary font-label-sm text-label-sm uppercase hover:bg-surface/10 transition-colors w-full sm:w-auto rounded"
                href="#portfolio"
                onClick={(e) => handleNavClick(e, 'portfolio')}
              >
                View Portfolio
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-section-padding bg-surface" id="services">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <div className="text-center mb-16 animate-on-scroll">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                Our Services
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
                Comprehensive landscape solutions tailored for estates that demand
                perfection.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 stagger-grid pt-4">
              {/* Service 1 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(0,56,31,0.08)] transition-all duration-500 ease-out group cursor-default">
                <div className="text-emerald-700 mb-6 group-hover:scale-110 group-hover:text-emerald-500 transform transition-all duration-500 origin-left">
                  <Plant weight="duotone" className="w-12 h-12" />
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3 text-2xl">
                  Lawn Maintenance
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Meticulous turf care, precision mowing, and advanced aeration
                  protocols ensuring pristine vitality year-round.
                </p>
              </div>

              {/* Service 2 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(0,56,31,0.08)] transition-all duration-500 ease-out group cursor-default">
                <div className="text-emerald-700 mb-6 group-hover:scale-110 group-hover:text-emerald-500 transform transition-all duration-500 origin-left">
                  <PenNib weight="duotone" className="w-12 h-12" />
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3 text-2xl">
                  Landscape Design
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Architecturally sound spatial planning that harmonizes native flora
                  with elegant structural elements.
                </p>
              </div>

              {/* Service 3 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(0,56,31,0.08)] transition-all duration-500 ease-out group cursor-default">
                <div className="text-emerald-700 mb-6 group-hover:scale-110 group-hover:text-emerald-500 transform transition-all duration-500 origin-left">
                  <Wall weight="duotone" className="w-12 h-12" />
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3 text-2xl">
                  Hardscaping
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Expert masonry, bespoke terracing, and custom water features crafted
                  from premium natural stone materials.
                </p>
              </div>

              {/* Service 4 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(0,56,31,0.08)] transition-all duration-500 ease-out group cursor-default">
                <div className="text-emerald-700 mb-6 group-hover:scale-110 group-hover:text-emerald-500 transform transition-all duration-500 origin-left">
                  <Snowflake weight="duotone" className="w-12 h-12" />
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3 text-2xl">
                  Seasonal Care
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Proactive estate transitions, including winterization, spring
                  revitalization, and strategic pruning schedules.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us / Trust Bar equivalent */}
        <section className="py-20 bg-primary text-on-primary border-y border-outline/30">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-outline/30 stagger-grid">
              <div className="pt-8 md:pt-0">
                <p className="font-display-xl text-display-xl text-secondary-container mb-2">
                  20+
                </p>
                <p className="font-label-sm text-label-sm uppercase tracking-widest text-surface-container-highest">
                  Years of Excellence
                </p>
              </div>
              <div className="pt-8 md:pt-0">
                <p className="font-display-xl text-display-xl text-secondary-container mb-2">
                  400+
                </p>
                <p className="font-label-sm text-label-sm uppercase tracking-widest text-surface-container-highest">
                  Estates Managed
                </p>
              </div>
              <div className="pt-8 md:pt-0">
                <p className="font-display-xl text-display-xl text-secondary-container mb-2">
                  100%
                </p>
                <p className="font-label-sm text-label-sm uppercase tracking-widest text-surface-container-highest">
                  Licensed Professionals
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="py-section-padding bg-surface-bright" id="portfolio">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 animate-on-scroll">
              <div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                  Featured Projects
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                  A curated gallery showcasing our dedication to luxury landscape
                  architecture.
                </p>
              </div>
              <a
                className="inline-flex items-center text-primary-container font-label-sm text-label-sm uppercase hover:opacity-80 transition-opacity"
                href="#"
              >
                View All Projects <CaretRight weight="bold" className="w-5 h-5 ml-2" />
              </a>
            </div>

            {/* Bento Grid Portfolio */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px] stagger-grid">
              <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-surface-container">
                <img
                  alt="Modern Estate Garden"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD15ZnJ5UBSig7lgBiguDmhxEepuoi0ee5i8lIu-QyDLT5dxQsDLwm83zIy0CPpwix5VbBmvS7jnAeSut_wedIWSoWXbuYxkxfg1bWOJlsrn0Ljlg9pq4XmHrAeCacN-nvTOsdyVgffp3BEMf9n2fAHKjjK7WIr9msNAqUN2421Rv8eKPNvkXt15f4bZf4zcXuCpIHYzAtCggEPlskbv03LIRyvVG9lAJC1r7dVYBlTFIM5kljMTNa8vT2_EOGTQqcn9fDen_ibbKw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-sm text-on-primary border border-on-primary/20 font-label-sm text-[10px] uppercase mb-3 rounded">
                    Estate Renovation
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-primary">
                    The Wellington Estate
                  </h3>
                </div>
              </div>
              <div className="relative group overflow-hidden bg-surface-container">
                <img
                  alt="Luxury Pool Deck"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpdKBXTvbqHs7WOIt-_0EjGajq6-xz2FJyBe891QAH6OGI1TAPpNciQgrqtOfx8KwefCGEzDUmLIOG7vBpVnUOl7k0ZKWu6UZaY0yXcNCE2iJcN9VXMWphWSGlIDkjUiYmOw_GrO33BdyTXt2EszlGzFasEnCooOS7UvOyLvd4H-RxOKi9OoCp96cyfmMt5wTv8AtoAmBiATnVqGT-ByN72tvS3cNrmuLJlBQsI3YJAZ7MAeYRFbcWcGNusqKhkn_a9GV9pk7t-Co"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-headline-md text-xl font-semibold text-on-primary">
                    Azure Terrace
                  </h3>
                </div>
              </div>
              <div className="relative group overflow-hidden bg-surface-container">
                <img
                  alt="Formal Garden"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9qjj-7ti2cDaOKfGbCiax_ljvbM9FYsl9B4HD7K99iSpV8gklwpiOn65TgLOXzJ2e3NrDhtM1zGodNU34kWhzvQT602VWu6tHupqLQYUHP2nsZBQqYTQSv_cxPNusuIAlNr8S25gXelRq5bp_tz_qq4KuuGxDK9Uyr7Qr6xqDN9jS6GcCJ2tkiSm5e5cO5GbApkA1d-bkDegaifEm895eZLCNJg4zSPQBXADJ3gX61uuNJbCfIlPMAxD8PLqUx0c9k8WQIA0dmkI"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-headline-md text-xl font-semibold text-on-primary">
                    Heritage Gardens
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-section-padding bg-surface-container-low" id="about">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-16 animate-on-scroll">
              Client Perspectives
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-grid">
              {/* Testimonial 1 */}
              <div className="bg-surface-container-lowest p-10 border border-outline/10">
                <div className="flex text-secondary-container mb-6 gap-1">
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-8">
                  "Heritage Landscapes completely reimagined our grounds. Their
                  attention to architectural detail and plant selection transformed our
                  property into a true sanctuary. Highly professional and consistently
                  reliable."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface-container rounded-full overflow-hidden">
                    <img
                      alt="Client portrait"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnHRkWHV2YdWaYF5vTI9lzgRwccXBZRxjXFZwQc_EDR4FuAV12JvG0VoCR19-GKs_R14x8Klo9apSi-RxAJsIISi7p-gdgQraqaH02HSz5h_SiH1CsemzVNiGVB4mtkqCe-0HimvEXBagMJq5_Mr_9GrX9LBAmZZwKGLrEwPZ9PZBM3qOMlG7V2520fehrd1stmVUuDWyWlP55UoXfIMLZBn1qDnBLBQZnTY-PhoN-dfHSXNZEEaWVTaLFA7o_0cXvQcs86rk2jhE"
                    />
                  </div>
                  <div>
                    <p className="font-headline-md text-lg text-on-surface">
                      Eleanor Vance
                    </p>
                    <p className="font-label-sm text-[12px] text-on-surface-variant uppercase">
                      Estate Owner, Hillcrest
                    </p>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-surface-container-lowest p-10 border border-outline/10">
                <div className="flex text-secondary-container mb-6 gap-1">
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                  <Star weight="fill" className="w-6 h-6 text-emerald-500" />
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-8">
                  "The level of service provided by Heritage is unmatched. Their
                  maintenance team is invisible yet the results are profoundly visible.
                  They treat our property with the reverence of a historic site."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface-container rounded-full overflow-hidden">
                    <img
                      alt="Client portrait"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkS5OUT8vbmnPZU-TsLTBzD_BqcirXaT2oHTaW3grN_TRWzx2SBmNkNFqTJMp22p-jasS8ZatH4A3pnqRKxyQouEeypYBNshOsFLCwHfsK0eImLA-Zp74L4Xf-XJUX4kc8uPstnpDJt6ZoECYj8H3kwIKOxA1wUYew2vm3ppN-iVeLOf5NrLiE7FXF_X5MHlXjb_G0drtdMu6G4mwLuR_Ix5tybvhS6Aj7m1E4PRZJ3WfcspP5m-goT3cFFrlieLJ28YNeQmnjruU"
                    />
                  </div>
                  <div>
                    <p className="font-headline-md text-lg text-on-surface">
                      Jonathan Sterling
                    </p>
                    <p className="font-label-sm text-[12px] text-on-surface-variant uppercase">
                      Director, Sterling Properties
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-section-padding bg-surface" id="contact">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className="animate-on-scroll">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">
                  Begin the Transformation
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
                  Contact our design concierges to schedule a private consultation and
                  property assessment.
                </p>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <Phone weight="duotone" className="text-emerald-600 w-[30px] h-[30px]" />
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                        Direct Line
                      </p>
                      <p className="font-headline-md text-2xl text-on-surface">
                        +1 (800) 555-0199
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <EnvelopeSimple weight="duotone" className="text-emerald-600 w-[30px] h-[30px]" />
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                        Email
                      </p>
                      <p className="font-headline-md text-xl text-on-surface">
                        inquiries@heritagelandscapes.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin weight="duotone" className="text-emerald-600 w-[30px] h-[30px]" />
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">
                        Office
                      </p>
                      <p className="font-body-md text-body-md text-on-surface">
                        1440 Botanical Way, Suite 200
                        <br />
                        Design District, CA 90210
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-8 md:p-10 border border-outline/10 shadow-sm animate-on-scroll">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block font-label-sm text-label-sm text-on-surface mb-2"
                        htmlFor="first_name"
                      >
                        First Name
                      </label>
                      <input
                        className="w-full bg-surface border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded p-3 text-on-surface font-body-md"
                        id="first_name"
                        type="text"
                      />
                    </div>
                    <div>
                      <label
                        className="block font-label-sm text-label-sm text-on-surface mb-2"
                        htmlFor="last_name"
                      >
                        Last Name
                      </label>
                      <input
                        className="w-full bg-surface border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded p-3 text-on-surface font-body-md"
                        id="last_name"
                        type="text"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-2"
                      htmlFor="email"
                    >
                      Email Address
                    </label>
                    <input
                      className="w-full bg-surface border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded p-3 text-on-surface font-body-md"
                      id="email"
                      type="email"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-2"
                      htmlFor="service"
                    >
                      Area of Interest
                    </label>
                    <select
                      className="w-full bg-surface border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded p-3 text-on-surface font-body-md"
                      id="service"
                    >
                      <option>Landscape Design</option>
                      <option>Estate Maintenance</option>
                      <option>Hardscaping</option>
                      <option>Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block font-label-sm text-label-sm text-on-surface mb-2"
                      htmlFor="message"
                    >
                      Message
                    </label>
                    <textarea
                      className="w-full bg-surface border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded p-3 text-on-surface font-body-md"
                      id="message"
                      rows={4}
                    ></textarea>
                  </div>
                  <button
                    className="w-full py-4 bg-primary text-on-primary font-label-sm text-label-sm uppercase hover:bg-primary-container transition-colors rounded"
                    type="submit"
                  >
                    Submit Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-neutral-950 transition-all">
        <div className="flex flex-col md:flex-row justify-between items-center py-12 px-8 max-w-7xl mx-auto w-full">
          <div className="text-lg font-bold text-emerald-900 dark:text-emerald-50 mb-6 md:mb-0">
            Heritage Landscapes
          </div>
          <nav className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
            <a
              className="font-sans text-xs tracking-wide text-stone-500 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-sans text-xs tracking-wide text-stone-500 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="font-sans text-xs tracking-wide text-stone-500 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              href="#"
            >
              Career
            </a>
            <a
              className="font-sans text-xs tracking-wide text-stone-500 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              href="#"
            >
              Sustainability
            </a>
          </nav>
          <div className="font-sans text-xs tracking-wide text-stone-500 text-center md:text-right">
            © 2024 Heritage Landscape Architecture. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

