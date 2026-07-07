import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Heart, Shield, Sparkles } from 'lucide-react';

export default function AboutUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[650px] md:h-[819px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center scale-105" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAUlzGme12ZEmjhuxlZ89G0EaRDRk873DOqCIhvn7GKuWdsnbuBkhAMd8e1b55evPhZKW5j1lLDrIJzcP8ab2y2Gq_R7SDJmTI997Qmwpv5nn85GQQkvZuhwON555AUey3nkFDZhaSg-Vr8yUNUNoLpz30YUYCOIhHPahVGCsPj0Tpi3xlA36oaFcJFC_e78SNgH6eyqH6ha90ekqseQ64zB98ww9hi6RdeaHFyhz0UMmc6Y0hkqGxy')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-black/35"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 text-white w-full">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl"
          >
            <h1 className="font-serif text-5xl md:text-[56px] font-semibold mb-6 leading-tight tracking-tight text-shadow-sm">
              Crafting the Essence of Oromia
            </h1>
            <p className="font-sans text-lg md:text-xl text-surface-container opacity-90 max-w-lg leading-relaxed">
              From the volcanic soil of Gefersa to your table, we preserve the traditional artisanal techniques that define our heritage.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center cursor-pointer" onClick={() => {
          const nextSec = document.getElementById('legacy-section');
          nextSec?.scrollIntoView({ behavior: 'smooth' });
        }}>
          <span className="text-white text-xs font-semibold uppercase tracking-wider mb-2 opacity-75">Explore Our Heritage</span>
          <span className="material-symbols-outlined text-white text-3xl">expand_more</span>
        </div>
      </section>

      {/* Our Story / Heritage */}
      <motion.section 
        id="legacy-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 px-6 md:px-16 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <motion.div variants={itemVariants} className="md:col-span-5 order-2 md:order-1">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl text-primary font-medium tracking-tight">
                A Legacy Written in Soil
              </h2>
              <div className="w-20 h-1 bg-secondary rounded-full"></div>
              
              <p className="font-sans text-base md:text-md text-on-surface-variant leading-relaxed">
                Eden Coffee &amp; Peanut Butter Manufacturing was born in the heart of Gefersa, Oromia—a region world-renowned for its exceptional agricultural bounty. Our journey began generations ago, rooted in a deep respect for the land and the hands that tend to it.
              </p>
              
              <p className="font-sans text-base md:text-md text-on-surface-variant leading-relaxed">
                We don't just manufacture; we curate. Every bean is hand-selected, every peanut is slow-roasted to perfection using methods passed down through families, ensuring the soul of the Oromia landscape is captured in every jar and bag.
              </p>
              
              <div className="pt-4 flex items-center gap-4 text-tertiary">
                <span className="material-symbols-outlined text-4xl text-secondary">history_edu</span>
                <div>
                  <p className="font-sans text-[12px] font-bold tracking-widest text-secondary uppercase">ESTABLISHED SINCE</p>
                  <p className="font-serif text-2xl md:text-3xl font-bold">1988</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-7 order-1 md:order-2">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-outline-variant">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  alt="A close-up shot of an Ethiopian farmer's weathered hands holding freshly harvested, bright red coffee cherries" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhh0w5W_zkSk6CNOPVy-CPQD5CFRHtyfra93vCCyHQ3hG_Kpk5Wn8UiURH6tgFxehqO4n7zSL9KLBHnxy0Ibpz5F1x-_DwM7gUjHjgIrssFGM10Iw4eyG20GqwBkZxgbJcdcQQ6MVS7ctcnnFaNlDhzGCIRLV6tKcfebpLu-JDw1TzPgdPRRsNeTDFztmVQMLBHbPcRhNfbQds2vWt2p3fGbtcKvnoVmNjD-ssaVLcDBrhZ3dsp7PV"
                />
              </div>
              
              {/* Badge */}
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-surface-container-highest rounded-2xl border-4 border-surface p-4 hidden lg:block shadow-lg">
                <div className="w-full h-full border border-outline-variant rounded-xl flex flex-col items-center justify-center text-center p-2">
                  <span className="font-serif text-2xl text-primary font-bold">100%</span>
                  <span className="font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Organic</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Bento Grid: Artisanal Process */}
      <section className="bg-surface-container-low py-24 relative overflow-hidden">
        <div className="texture-overlay absolute inset-0"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-medium mb-4">The Art of Slow Manufacturing</h2>
            <p className="font-sans text-base md:text-md text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Precision meets patience. Our manufacturing facility in Gefersa combines modern quality standards with the unhurried rhythms of traditional craft.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
            {/* Roast Master Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 md:row-span-2 relative group rounded-2xl overflow-hidden border border-outline-variant shadow-md"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Traditional drum roaster filled with dark, oily coffee beans" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA24_sVExa-8VBeYoKyapV1Dy427t8KO4FzsO_4Q5VEtM4TAnO9CHz3TCaW8Vl4KS0GyoSCvhCjx6L6Wp_iJaTC7W3sG4sp0o51ylHOJfNXHDNQRgyZvK8CRxVD1PlaPbbh3fRi3Lgv6I8-zpiyKG-KCMwK6_lccXudUFXzq0Rf60_dnd_6A7V2-BL0IikIIWmWt0UKvqaQpyB27DE6-MhxvvKPHEqY1KTJzlEhrTgGoM5wTjlmVSoF"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-8 text-white">
                <span className="material-symbols-outlined text-secondary-fixed text-4xl mb-3">coffee_maker</span>
                <h3 className="font-serif text-xl md:text-2xl mb-2 font-semibold">Signature Roasting</h3>
                <p className="font-sans text-sm md:text-base opacity-90 leading-relaxed">
                  Our coffee is roasted in small batches to preserve the delicate floral notes characteristic of high-altitude Oromia beans.
                </p>
              </div>
            </motion.div>

            {/* Peanut Butter Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 relative group rounded-2xl overflow-hidden border border-outline-variant shadow-md min-h-[250px] md:min-h-0"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Smooth, creamy peanut butter swirling in a stone grinder" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSob6qWvl4vig9Al3xxNHoaiMpMtmcZchehD59HqSFp_zU01o1uLxBhXlG2sRFgiNbZLeGzvNTyBY2PiSrj_y3-CcU1RA6XDdaB2haW_rbCt5z2E_lcprU2nRj8f1knhzt5TFAzIRwa-I0o1XrVIeJ6oNKmIaETFDt7AFd3KbeJemmwnFfTCCKpbvRVxcMR1OavIQx1lPFmxXegP75FzmRdT8lKcsSTdS0ByQLf5lRXNVlsY7aEW5b"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-8 text-white">
                <h3 className="font-serif text-xl md:text-2xl mb-2 font-semibold">Stone-Ground Purity</h3>
                <p className="font-sans text-sm md:text-base opacity-90 leading-relaxed">
                  We use cold-press stone grinding for our peanut butter to retain natural oils and intense nutty flavor.
                </p>
              </div>
            </motion.div>

            {/* Quality Control Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-outline-variant bg-surface-container p-8 flex flex-col justify-between shadow-sm min-h-[180px] md:min-h-0"
            >
              <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <div>
                <h4 className="font-sans text-xs font-bold text-secondary mb-1 tracking-wider uppercase">QUALITY FIRST</h4>
                <p className="font-sans text-sm md:text-md font-bold text-primary leading-snug">
                  Every batch is tested for moisture, roast consistency, and flavor profile.
                </p>
              </div>
            </motion.div>

            {/* Local Impact Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-outline-variant bg-primary-container p-8 flex flex-col justify-between text-on-primary shadow-sm min-h-[180px] md:min-h-0"
            >
              <span className="material-symbols-outlined text-4xl text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
              <div>
                <h4 className="font-sans text-xs font-bold text-secondary-fixed mb-1 tracking-wider uppercase">LOCAL EMPOWERMENT</h4>
                <p className="font-sans text-sm md:text-md font-bold leading-snug">
                  Supporting over 500 smallholder farming families in the Gefersa region.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/3">
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-medium sticky top-28 leading-tight">
              Our Mission &amp; Fundamental Values
            </h2>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-8 border border-outline-variant rounded-2xl hover:border-secondary transition-all duration-300 group bg-surface-container-low shadow-sm hover:shadow">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary-container transition-colors">
                <span className="material-symbols-outlined text-primary group-hover:text-secondary text-2xl">eco</span>
              </div>
              <h3 className="font-serif text-xl text-primary mb-3 font-medium">Sustainability</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                We prioritize eco-friendly farming and manufacturing processes that protect the Oromia ecosystem for future generations.
              </p>
            </div>

            <div className="p-8 border border-outline-variant rounded-2xl hover:border-secondary transition-all duration-300 group bg-surface-container-low shadow-sm hover:shadow">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary-container transition-colors">
                <span className="material-symbols-outlined text-primary group-hover:text-secondary text-2xl">handshake</span>
              </div>
              <h3 className="font-serif text-xl text-primary mb-3 font-medium">Fair Trade</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                We ensure our farmers receive premium prices for their harvest, fostering economic stability within the Gefersa community.
              </p>
            </div>

            <div className="p-8 border border-outline-variant rounded-2xl hover:border-secondary transition-all duration-300 group bg-surface-container-low shadow-sm hover:shadow">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary-container transition-colors">
                <span className="material-symbols-outlined text-primary group-hover:text-secondary text-2xl">nutrition</span>
              </div>
              <h3 className="font-serif text-xl text-primary mb-3 font-medium">Purity</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                Zero additives, zero preservatives. Our peanut butter and coffee are 100% natural, just as nature intended.
              </p>
            </div>

            <div className="p-8 border border-outline-variant rounded-2xl hover:border-secondary transition-all duration-300 group bg-surface-container-low shadow-sm hover:shadow">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary-container transition-colors">
                <span className="material-symbols-outlined text-primary group-hover:text-secondary text-2xl">precision_manufacturing</span>
              </div>
              <h3 className="font-serif text-xl text-primary mb-3 font-medium">Excellence</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                We hold ourselves to the highest global standards of manufacturing while maintaining local artisanal heart.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Widget */}
      <section className="mb-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="bg-surface-container-highest rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-lg border border-outline-variant">
          <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <h3 className="font-serif text-3xl text-primary font-medium mb-4">Visit Our Facility</h3>
            <p className="font-sans text-base text-on-surface-variant mb-8 leading-relaxed">
              Located in the scenic Gefersa hills, our manufacturing plant is open for professional tours, sensory tastings, and wholesale inquiries.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary">location_on</span>
                <p className="font-sans text-sm font-semibold text-primary">Gefersa, Oromia, Ethiopia</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary">call</span>
                <p className="font-sans text-sm font-semibold text-primary">0911251346 / 0930105515</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary">mail</span>
                <p className="font-sans text-sm font-semibold text-primary">info@edencoffeepeanut.com</p>
              </div>
            </div>

            <a 
              href="https://maps.google.com/?q=Gefersa+Ethiopia" 
              target="_blank" 
              rel="noreferrer"
              className="mt-10 w-fit px-8 py-3 bg-secondary hover:bg-tertiary text-white rounded-full font-sans font-semibold text-sm transition-all duration-200 text-center shadow-sm"
            >
              Get Directions
            </a>
          </div>
          
          <div className="md:w-1/2 h-[350px] md:h-auto grayscale hover:grayscale-0 transition-all duration-700 relative">
            <img 
              className="w-full h-full object-cover" 
              alt="A stylized map rendering of the Gefersa region in Oromia, Ethiopia" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHw1XEXG5RLRQQk-YD8ADkQ6G-YZhzrhc2SQ9QesT1PnEDsc1sbVD74GcpInXfkUc3sltcSLJS5PoDuQ4UDpIdbJ1KYZZQQwpxsZ3yfJzqs4LaPQzWI_YS73jLcqzgU-gYfpBV2hM-laT55kzGGkx2DLTlZj42HvtxrWNxxxBcbeORPKS08UEr0f8jZNOxH50IvcpiwriPeKHIUjy-JBW5c5I9VTJP6fV5U6yabtD5ZdkOD_wa3Fwk"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
