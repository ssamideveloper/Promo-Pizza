
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Star, Flame, ChevronDown, Utensils, Truck, Award, ChefHat, MapPin } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getFlashSale, getMenu } from '../../services/storage';

const Home = () => {
  const flashSale = getFlashSale();
  const timeLeft = new Date(flashSale.endTime).getTime() - Date.now();
  const isActiveSale = flashSale.active && timeLeft > 0;
  const popularPizzas = getMenu().filter(p => p.isPopular).slice(0, 3);

  return (
    <div className="bg-white font-sans">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Parallax Background */}
        <div 
            className="absolute inset-0 bg-fixed bg-cover bg-center bg-no-repeat transform scale-105"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=2000&auto=format&fit=crop')` }}
        >
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 space-y-8">
          <div className="animate-fade-in-up flex items-center gap-2 px-4 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-orange-100 text-sm font-bold tracking-widest uppercase">
            <Star size={12} className="text-secondary" fill="currentColor" /> Since 1995
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight leading-none drop-shadow-2xl animate-fade-in-up delay-100 max-w-5xl">
            ARTISAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">CRAFT</span><br/>
            <span className="text-4xl md:text-6xl font-light italic font-serif block mt-2">in every slice</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-200 max-w-xl font-light animate-fade-in-up delay-200 leading-relaxed">
            Wood-fired perfection using 100% imported Italian flour and San Marzano tomatoes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-8 animate-fade-in-up delay-300">
            <Link 
              to="/menu" 
              className="px-10 py-4 bg-primary text-white font-bold rounded-full hover:bg-orange-700 transition-all duration-300 shadow-[0_0_30px_rgba(194,65,12,0.4)] hover:shadow-[0_0_40px_rgba(194,65,12,0.6)] flex items-center justify-center gap-3 text-lg group"
            >
              Order Delivery <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/menu" 
              className="px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-2 text-lg"
            >
              View Menu
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce text-white/70">
          <ChevronDown size={32} />
        </div>
      </div>

      {/* 2. BENTO BOX FEATURES */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Why Choose Primo</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900">More Than Just Pizza</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 md:h-[500px]">
            {/* Large Left Block */}
            <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg">
                <img src="https://images.unsplash.com/photo-1574126154517-d1e0d89e7344?q=80&w=1000" alt="Quality" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
                    <h4 className="text-white text-2xl font-bold mb-2">Premium Ingredients</h4>
                    <p className="text-gray-200 text-sm">We import our flour directly from Naples and use only DOP certified San Marzano tomatoes.</p>
                </div>
            </div>

            {/* Top Right Blocks */}
            <div className="md:col-span-2 bg-orange-50 rounded-3xl p-8 flex flex-col justify-center items-start hover:bg-orange-100 transition shadow-sm">
                 <div className="bg-white p-3 rounded-full text-primary mb-4 shadow-sm"><Clock size={24} /></div>
                 <h4 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h4>
                 <p className="text-gray-600 text-sm">Hot and fresh at your door in under 45 minutes, guaranteed.</p>
            </div>

            {/* Bottom Right Split */}
            <div className="bg-gray-900 rounded-3xl p-8 flex flex-col justify-center items-start text-white hover:bg-gray-800 transition shadow-sm">
                 <div className="bg-white/20 p-3 rounded-full text-white mb-4"><ChefHat size={24} /></div>
                 <h4 className="text-xl font-bold mb-2">Master Chefs</h4>
                 <p className="text-gray-400 text-sm">Decades of experience.</p>
            </div>
             <div className="bg-secondary rounded-3xl p-8 flex flex-col justify-center items-start hover:bg-yellow-300 transition shadow-sm">
                 <div className="bg-black/10 p-3 rounded-full text-gray-900 mb-4"><Award size={24} /></div>
                 <h4 className="text-xl font-bold text-gray-900 mb-2">Award Winning</h4>
                 <p className="text-gray-800 text-sm">Voted #1 in the city.</p>
            </div>
        </div>
      </div>

      {/* 3. FLASH SALE WIDGET */}
      {isActiveSale && (
        <div className="bg-gray-900 py-12 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
           <div className="max-w-6xl mx-auto px-4 relative z-10">
              <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-1 shadow-[0_0_40px_rgba(220,38,38,0.5)]">
                 <div className="bg-gray-900 rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="bg-red-500/20 p-4 rounded-full text-red-500 animate-pulse">
                            <Flame size={40} />
                        </div>
                        <div>
                            <p className="text-red-500 font-bold uppercase tracking-wider mb-1">Flash Sale Active</p>
                            <h3 className="text-3xl md:text-4xl font-bold text-white">{flashSale.title}</h3>
                            <p className="text-gray-400 mt-2 flex items-center gap-2"><Clock size={16} /> Ends in {Math.floor(timeLeft / 1000 / 60)} mins</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <span className="text-gray-400 text-sm uppercase font-bold">Use Code At Checkout</span>
                        <div className="bg-white/10 border border-white/20 px-6 py-2 rounded-lg text-2xl font-mono font-bold text-white tracking-widest select-all">
                            {flashSale.discountCode}
                        </div>
                        <Link to="/menu" className="mt-2 text-primary font-bold hover:underline flex items-center gap-1">
                            Order Now <ArrowRight size={16} />
                        </Link>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* 4. POPULAR FAVORITES CAROUSEL */}
      <div className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-2">Crowd Favorites</h2>
                    <p className="text-gray-500">The pizzas that made us famous.</p>
                </div>
                <Link to="/menu" className="hidden md:flex items-center gap-2 font-bold text-primary hover:text-orange-800 transition">
                    View Full Menu <ArrowRight size={20} />
                </Link>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
            {popularPizzas.map((pizza, idx) => (
                <Link to="/menu" key={pizza.id} className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl cursor-pointer">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition z-10" />
                    <img 
                        src={pizza.image} 
                        alt={pizza.name} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-in-out"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-20 translate-y-4 group-hover:translate-y-0 transition duration-300">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-secondary transition">{pizza.name}</h3>
                                <p className="text-gray-300 line-clamp-1 text-sm opacity-0 group-hover:opacity-100 transition duration-300 delay-100">{pizza.description}</p>
                            </div>
                            <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full font-bold text-sm">
                                ${Math.floor(pizza.price)}
                            </span>
                        </div>
                    </div>
                </Link>
            ))}
            </div>
            
            <div className="mt-8 text-center md:hidden">
                <Link to="/menu" className="inline-flex items-center gap-2 font-bold text-primary">
                    View Full Menu <ArrowRight size={20} />
                </Link>
            </div>
        </div>
      </div>

      {/* 5. NEWSLETTER */}
      <div className="max-w-5xl mx-auto px-4 py-24">
         <div className="bg-black rounded-[2rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
             <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2000')] bg-cover bg-center blur-sm"></div>
             <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                <Award className="h-16 w-16 mx-auto text-secondary" />
                <h2 className="text-4xl md:text-5xl font-bold">Join the Inner Circle</h2>
                <p className="text-gray-400 text-lg">Unlock secret menu items, priority delivery, and exclusive tasting events.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                   <input type="email" placeholder="Enter your email address" className="flex-grow px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-secondary focus:bg-black/50 transition" />
                   <button className="bg-secondary text-black font-bold px-10 py-4 rounded-full hover:bg-white transition shadow-[0_0_20px_rgba(251,191,36,0.4)]">
                       Subscribe
                   </button>
                </div>
                <p className="text-xs text-gray-500">No spam. Just ham. And cheese.</p>
             </div>
         </div>
      </div>

    </div>
  );
};

export default Home;
