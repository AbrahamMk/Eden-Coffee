import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, HeartPulse, Coffee, Leaf } from 'lucide-react';
import { useState } from 'react';
import { products } from '../data';
import { Product } from '../types';

interface HomeProps {
  setTab: (tab: string) => void;
  addToCart: (product: Product, quantity: number, options: { [key: string]: string }) => void;
}

export default function Home({ setTab, addToCart }: HomeProps) {
  const [flavorPreference, setFlavorPreference] = useState<'bold' | 'fruity' | 'sweet' | 'pure'>('pure');
  const [addedComboMessage, setAddedComboMessage] = useState<string | null>(null);

  const handleAddCombo = (coffeeId: string, pbId: string) => {
    const coffee = products.find(p => p.id === coffeeId);
    const pb = products.find(p => p.id === pbId);
    
    if (coffee && pb) {
      // Add coffee with default options
      const coffeeOpts: { [key: string]: string } = {};
      coffee.options?.forEach(opt => {
        coffeeOpts[opt.name] = opt.choices[0];
      });
      addToCart(coffee, 1, coffeeOpts);

      // Add peanut butter with default options
      const pbOpts: { [key: string]: string } = {};
      pb.options?.forEach(opt => {
        pbOpts[opt.name] = opt.choices[0];
      });
      addToCart(pb, 1, pbOpts);

      setAddedComboMessage(`Successfully added the perfect pairing to your cart!`);
      setTimeout(() => setAddedComboMessage(null), 3000);
    }
  };

  const getPairingRecommendation = () => {
    switch (flavorPreference) {
      case 'bold':
        return {
          title: 'The Robust Heritage Pairing',
          description: 'A deep, dark-roasted cup balanced with crunchy sea salt peanut butter bits. Ideal for high-energy mornings.',
          coffee: 'oromia-heritage-dark',
          pb: 'artisanal-crunchy-salt',
          coffeeName: 'Oromia Heritage Dark',
          pbName: 'Artisanal Extra Crunchy PB',
          badge: 'Bold & Savory'
        };
      case 'fruity':
        return {
          title: 'The Highlands Aroma Pairing',
          description: 'Luminous jasmine & floral coffee notes paired with decadent forest honey peanut butter. A sensory explosion.',
          coffee: 'gefersa-signature',
          pb: 'honey-infused-creamy',
          coffeeName: 'Gefersa Signature Roast',
          pbName: 'Forest Honey Infused PB',
          badge: 'Elegant & Sweet'
        };
      case 'sweet':
        return {
          title: 'The Honey-Glazed Comfort Pairing',
          description: 'The smooth, sweet profile of Forest Honey PB alongside our Heritage Dark Coffee for a caramelized taste harmony.',
          coffee: 'oromia-heritage-dark',
          pb: 'honey-infused-creamy',
          coffeeName: 'Oromia Heritage Dark',
          pbName: 'Forest Honey Infused PB',
          badge: 'Decadent'
        };
      case 'pure':
      default:
        return {
          title: 'The Pristine Gefersa Pairing',
          description: 'Our award-winning floral Signature roast paired with 100% pure, single-ingredient stone-ground peanut butter.',
          coffee: 'gefersa-signature',
          pb: 'stone-ground-creamy',
          coffeeName: 'Gefersa Signature Roast',
          pbName: 'Stone-Ground Creamy PB',
          badge: 'Artisanal Classics'
        };
    }
  };

  const pairing = getPairingRecommendation();

  return (
    <div className="pt-20">
      {/* Immersive Welcome Hero */}
      <section className="relative bg-surface-container-low border-b border-outline-variant py-20 md:py-32 px-6 md:px-16 overflow-hidden">
        <div className="texture-overlay absolute inset-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Direct from Gefersa, Oromia
            </div>
            
            <h1 className="font-serif text-4xl md:text-6xl text-primary font-bold leading-tight tracking-tight">
              A Taste Rooted in Volcanic Soil &amp; Art
            </h1>
            
            <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed max-w-xl">
              We slow-roast single-origin coffee beans and cold-press stone grind organic peanut butter in Gefersa hills. Uncover flavors untarnished by chemicals or haste.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => setTab('coffee')}
                className="px-8 py-3.5 bg-secondary hover:bg-tertiary text-white rounded-xl font-sans font-semibold text-sm transition-all duration-200 flex items-center gap-2 shadow"
              >
                Explore Coffee Blends <Coffee className="w-4 h-4" />
              </button>
              
              <button 
                onClick={() => setTab('peanut-butter')}
                className="px-8 py-3.5 border border-outline hover:bg-surface-container text-primary rounded-xl font-sans font-semibold text-sm transition-all duration-200 flex items-center gap-2"
              >
                Discover Stone-Ground PB <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-outline-variant">
              <div>
                <p className="font-serif text-2xl font-bold text-primary">100%</p>
                <p className="font-sans text-xs text-on-surface-variant">Traceable &amp; Organic</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-primary">500+</p>
                <p className="font-sans text-xs text-on-surface-variant">Farming Families</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-primary">Zero</p>
                <p className="font-sans text-xs text-on-surface-variant">Additives or Palm Oil</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-12"
          >
            {/* Split Visual Layout */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] border border-outline-variant shadow">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA24_sVExa-8VBeYoKyapV1Dy427t8KO4FzsO_4Q5VEtM4TAnO9CHz3TCaW8Vl4KS0GyoSCvhCjx6L6Wp_iJaTC7W3sG4sp0o51ylHOJfNXHDNQRgyZvK8CRxVD1PlaPbbh3fRi3Lgv6I8-zpiyKG-KCMwK6_lccXudUFXzq0Rf60_dnd_6A7V2-BL0IikIIWmWt0UKvqaQpyB27DE6-MhxvvKPHEqY1KTJzlEhrTgGoM5wTjlmVSoF"
                    alt="Eden Coffee Roaster"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-surface-container rounded-2xl p-4 border border-outline-variant flex items-center gap-3">
                  <Leaf className="w-8 h-8 text-secondary shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-primary">Sun-Dried Cherries</h4>
                    <p className="text-[11px] text-on-surface-variant">Naturally sweetened by Oromia sun</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="bg-primary-container text-on-primary rounded-2xl p-4 border border-outline-variant flex items-center gap-3">
                  <HeartPulse className="w-8 h-8 text-secondary-container shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Pure Stone-Ground</h4>
                    <p className="text-[11px] text-on-primary-container">Preserving natural proteins &amp; oils</p>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[4/5] border border-outline-variant shadow">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSob6qWvl4vig9Al3xxNHoaiMpMtmcZchehD59HqSFp_zU01o1uLxBhXlG2sRFgiNbZLeGzvNTyBY2PiSrj_y3-CcU1RA6XDdaB2haW_rbCt5z2E_lcprU2nRj8f1knhzt5TFAzIRwa-I0o1XrVIeJ6oNKmIaETFDt7AFd3KbeJemmwnFfTCCKpbvRVxcMR1OavIQx1lPFmxXegP75FzmRdT8lKcsSTdS0ByQLf5lRXNVlsY7aEW5b"
                    alt="Gourmet Stone Grinder Peanut Butter"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Pure & Ground Features - Double Showcase */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto space-y-24">
        {/* Coffee Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-secondary uppercase">Premium Coffee Cultivation</span>
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-medium tracking-tight">
              Grown in Volcanic Soil, Perfected in Gefersa
            </h2>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed">
              Oromia’s high altitude (exceeding 2,100 meters) combined with ancient volcanic dirt provides the perfect microclimate for coffee. Our coffee plants grow slowly, locking in complex organic sugars that translate to vibrant floral and sweet honey profiles when slow-roasted in our traditional drum roaster.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-sm text-primary font-semibold">
                <ShieldCheck className="w-5 h-5 text-secondary" /> Single-Origin trace-forward batches
              </div>
              <div className="flex items-center gap-2.5 text-sm text-primary font-semibold">
                <ShieldCheck className="w-5 h-5 text-secondary" /> Direct trade model supporting 500+ local Gefersa growers
              </div>
            </div>
            <button 
              onClick={() => {
                setTab('coffee');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-2 inline-flex items-center gap-2 text-secondary hover:text-primary font-semibold text-sm transition-all"
            >
              Browse Our Roasts <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="aspect-[16/10] md:aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-outline-variant">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUlzGme12ZEmjhuxlZ89G0EaRDRk873DOqCIhvn7GKuWdsnbuBkhAMd8e1b55evPhZKW5j1lLDrIJzcP8ab2y2Gq_R7SDJmTI997Qmwpv5nn85GQQkvZuhwON555AUey3nkFDZhaSg-Vr8yUNUNoLpz30YUYCOIhHPahVGCsPj0Tpi3xlA36oaFcJFC_e78SNgH6eyqH6ha90ekqseQ64zB98ww9hi6RdeaHFyhz0UMmc6Y0hkqGxy"
              alt="Gefersa Hills Coffee Farms"
              className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
            />
          </div>
        </div>

        {/* Peanut Butter Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 aspect-[16/10] md:aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-outline-variant">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSob6qWvl4vig9Al3xxNHoaiMpMtmcZchehD59HqSFp_zU01o1uLxBhXlG2sRFgiNbZLeGzvNTyBY2PiSrj_y3-CcU1RA6XDdaB2haW_rbCt5z2E_lcprU2nRj8f1knhzt5TFAzIRwa-I0o1XrVIeJ6oNKmIaETFDt7AFd3KbeJemmwnFfTCCKpbvRVxcMR1OavIQx1lPFmxXegP75FzmRdT8lKcsSTdS0ByQLf5lRXNVlsY7aEW5b"
              alt="Lush Creamy Stone Ground Peanut Butter Swirls"
              className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <span className="text-xs font-bold tracking-widest text-secondary uppercase">Pure Nutrient Grounding</span>
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-medium tracking-tight">
              Stone-Ground Continuously For 8 Hours
            </h2>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed">
              Unlike industrial high-speed metal blades that heat up and scorch essential nutrient fats in peanuts, our cold-press stone mills turn unhurriedly. By utilizing stone grinders, we ensure that our peanut butter is thick, naturally buttery, free of hydrogenated oil separators, and delightfully pure.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-sm text-primary font-semibold">
                <ShieldCheck className="w-5 h-5 text-secondary" /> Organic peanuts from Gefersa fields
              </div>
              <div className="flex items-center gap-2.5 text-sm text-primary font-semibold">
                <ShieldCheck className="w-5 h-5 text-secondary" /> Absolutely zero palm oils, sugars or synthetic gums
              </div>
            </div>
            <button 
              onClick={() => {
                setTab('peanut-butter');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-2 inline-flex items-center gap-2 text-secondary hover:text-primary font-semibold text-sm transition-all"
            >
              Explore Peanut Butter Varieties <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Flavor & Pairing Assistant */}
      <section className="bg-surface-container py-24 px-6 md:px-16 border-t border-b border-outline-variant relative overflow-hidden">
        <div className="texture-overlay absolute inset-0"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
          
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-widest text-secondary uppercase">Curated Taste Symmetry</span>
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-semibold">
              Find Your Perfect Eden Pairing
            </h2>
            <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-xl mx-auto">
              Select your preferred taste alignment and discover the ultimate harmony of high-altitude Oromia coffee and slow-milled peanut butter.
            </p>
          </div>

          {/* Alignment Selector */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { id: 'pure', label: 'Artisanal Pure & Classic' },
              { id: 'bold', label: 'Bold, Salty & Strong' },
              { id: 'fruity', label: 'Floral, Sweet & Fragrant' },
              { id: 'sweet', label: 'Honey-Glazed Velvet' }
            ].map((pref) => (
              <button
                key={pref.id}
                onClick={() => setFlavorPreference(pref.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  flavorPreference === pref.id
                    ? 'bg-primary text-white shadow-md scale-105'
                    : 'bg-surface border border-outline-variant text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {pref.label}
              </button>
            ))}
          </div>

          {/* Curated Recommendation Card */}
          <motion.div 
            key={flavorPreference}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-surface rounded-2xl p-6 md:p-10 border border-outline-variant shadow-lg text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-8 space-y-4">
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-semibold uppercase tracking-wider">
                {pairing.badge}
              </span>
              <h3 className="font-serif text-2xl text-primary font-semibold">{pairing.title}</h3>
              <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
                {pairing.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <div className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-xs font-bold font-serif">C</div>
                  <div>
                    <p className="text-[10px] text-secondary font-bold tracking-wider uppercase">OROMIA COFFEE</p>
                    <p className="text-sm font-bold text-primary">{pairing.coffeeName}</p>
                  </div>
                </div>
                <div className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-xs font-bold font-serif">P</div>
                  <div>
                    <p className="text-[10px] text-secondary font-bold tracking-wider uppercase">STONE-GROUND PB</p>
                    <p className="text-sm font-bold text-primary">{pairing.pbName}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3 justify-center">
              <button
                onClick={() => handleAddCombo(pairing.coffee, pairing.pb)}
                className="w-full py-3.5 bg-secondary hover:bg-tertiary text-white rounded-xl font-sans font-semibold text-xs tracking-wider uppercase transition-all duration-200 shadow"
              >
                Add Pairing Combo
              </button>
              
              <button
                onClick={() => {
                  setTab('coffee');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 border border-outline hover:bg-surface-container text-primary rounded-xl font-sans font-semibold text-xs tracking-wider uppercase transition-all duration-200 text-center"
              >
                Learn More
              </button>
            </div>
          </motion.div>

          {addedComboMessage && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs font-bold text-secondary animate-bounce"
            >
              {addedComboMessage}
            </motion.p>
          )}

        </div>
      </section>
    </div>
  );
}
