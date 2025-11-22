
import React, { useState, useEffect } from 'react';
import { getMenu } from '../../services/storage';
import { useStore } from '../../context/StoreContext';
import { Pizza } from '../../types';
import { Plus, Heart, Search, Flame, Leaf, Star, Filter, X, Eye, Info, ChevronDown, ArrowUpDown } from 'lucide-react';

const HighlightText = ({ text, highlight }: { text: string, highlight: string }) => {
  if (!highlight.trim()) return <>{text}</>;
  const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
  return (
    <span>
      {parts.map((part, i) => 
        part.toLowerCase() === highlight.toLowerCase() 
        ? <span key={i} className="bg-yellow-200 text-gray-900 font-bold px-1 rounded mx-0.5">{part}</span> 
        : part
      )}
    </span>
  );
};

const Menu = () => {
  const [items, setItems] = useState<Pizza[]>([]);
  const [search, setSearch] = useState('');
  const { addToCart, favorites, toggleFav, currentUserPhone, canMakePizza, inventory } = useStore();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name-asc'>('default');
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'info' } | null>(null);

  useEffect(() => {
    setItems(getMenu());
  }, [inventory]);

  // Helper to get ingredient name from ID
  const getIngredientName = (id: string) => {
      const ing = inventory.find(i => i.id === id);
      return ing ? ing.name : id;
  };

  const categories = [
    { id: 'all', label: 'All', icon: <Filter size={14} /> },
    { id: 'classic', label: 'Classics', icon: <Star size={14} /> },
    { id: 'meat', label: 'Meat', icon: <span className="text-xs">🥩</span> },
    { id: 'veggie', label: 'Veggie', icon: <Leaf size={14} /> },
    { id: 'specialty', label: 'Specialty', icon: <Flame size={14} /> },
  ];

  if (currentUserPhone) {
      categories.push({ id: 'favorites', label: 'Favorites', icon: <Heart size={14} /> });
  }

  let filteredItems = items.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory || (activeCategory === 'favorites' && favorites.includes(item.id));
    const term = search.toLowerCase();
    if (!term) return matchesCategory;
    const matchesName = item.name.toLowerCase().includes(term);
    const matchesDesc = item.description.toLowerCase().includes(term);
    const matchesIngredients = item.recipe 
        ? Object.keys(item.recipe).some(id => getIngredientName(id).toLowerCase().includes(term))
        : false;
    return matchesCategory && (matchesName || matchesDesc || matchesIngredients);
  });

  // Sorting Logic
  if (sortBy === 'price-asc') filteredItems.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filteredItems.sort((a, b) => b.price - a.price);
  if (sortBy === 'name-asc') filteredItems.sort((a, b) => a.name.localeCompare(b.name));

  const handleFavToggle = (e: React.MouseEvent, pizza: Pizza) => {
      e.stopPropagation();
      const isAdding = !favorites.includes(pizza.id);
      toggleFav(pizza.id);
      setToast({
          message: isAdding ? `${pizza.name} added to favorites` : `${pizza.name} removed from favorites`,
          type: isAdding ? 'success' : 'info'
      });
      setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20 relative font-sans">
        {/* Toast Notification */}
        {toast && (
            <div className="fixed top-24 right-4 z-50 animate-in slide-in-from-right duration-300 pointer-events-none">
                <div className={`px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border backdrop-blur-md ${toast.type === 'success' ? 'bg-white/90 border-green-200 text-green-800' : 'bg-white/90 border-gray-200 text-gray-800'}`}>
                    {toast.type === 'success' ? <Heart className="fill-red-500 text-red-500" size={16} /> : <Info size={16} />}
                    <span className="font-bold text-sm">{toast.message}</span>
                </div>
            </div>
        )}

        {/* Slim Header */}
        <div className="bg-white border-b border-gray-100 py-8 md:py-12 text-center">
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-2">THE MENU</h1>
            <p className="text-gray-500 max-w-lg mx-auto text-sm md:text-base">Hand-tossed, stone-fired, and made with love.</p>
        </div>

        {/* Sticky Toolbar */}
        <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
                
                {/* Categories */}
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                                activeCategory === cat.id 
                                ? 'bg-black text-white shadow-lg scale-105' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            {cat.icon} {cat.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    {/* Search */}
                    <div className="relative flex-grow md:flex-grow-0 group">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search..." 
                            className="w-full md:w-64 pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-full focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm transition outline-none"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black"><X size={12} /></button>
                        )}
                    </div>

                    {/* Sort Dropdown */}
                    <div className="relative">
                        <select 
                            className="appearance-none bg-gray-100 pl-4 pr-8 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition outline-none"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as any)}
                        >
                            <option value="default">Featured</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="name-asc">Name: A-Z</option>
                        </select>
                        <ArrowUpDown size={12} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
                    </div>
                </div>
            </div>
        </div>

        {/* Menu Grid */}
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-4 text-xs font-bold text-gray-400 uppercase tracking-wider flex justify-between">
                 <span>{filteredItems.length} Items Found</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredItems.map(pizza => {
                    const inStock = canMakePizza(pizza);
                    const isSpicy = pizza.description.toLowerCase().includes('spicy') || pizza.name.toLowerCase().includes('diablo') || pizza.name.toLowerCase().includes('heat');
                    const isFav = favorites.includes(pizza.id);
                    
                    return (
                        <div key={pizza.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden border border-gray-100 relative transform hover:-translate-y-1">
                            {/* Image */}
                            <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => setSelectedPizza(pizza)}>
                                <img 
                                    src={pizza.image} 
                                    alt={pizza.name} 
                                    className={`w-full h-full object-cover transition duration-700 transform group-hover:scale-110 ${!inStock ? 'grayscale opacity-70' : ''}`} 
                                />
                                
                                {/* Top Gradient for Text Visibility */}
                                <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {/* Badges */}
                                <div className="absolute top-3 left-3 flex flex-wrap gap-2 z-10">
                                    {pizza.isPopular && (
                                        <span className="bg-secondary/90 backdrop-blur-md text-black text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1 shadow-sm">
                                            <Star size={10} fill="currentColor" /> Popular
                                        </span>
                                    )}
                                    {isSpicy && (
                                        <span className="bg-red-600/90 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1 shadow-sm">
                                            <Flame size={10} fill="currentColor" /> Spicy
                                        </span>
                                    )}
                                    {pizza.category === 'veggie' && (
                                        <span className="bg-green-600/90 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1 shadow-sm">
                                            <Leaf size={10} fill="currentColor" /> Veggie
                                        </span>
                                    )}
                                </div>

                                {/* Fav Button */}
                                {currentUserPhone && (
                                    <button 
                                        onClick={(e) => handleFavToggle(e, pizza)}
                                        className="absolute top-3 right-3 z-20 bg-white/30 hover:bg-white p-2 rounded-full backdrop-blur-md transition-all duration-300 group-hover:scale-100 md:scale-0 group-hover:opacity-100"
                                    >
                                        <Heart size={18} className={isFav ? "fill-red-500 text-red-500" : "text-white hover:text-red-500"} />
                                    </button>
                                )}

                                {/* Sold Out Overlay */}
                                {!inStock && (
                                    <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/60 backdrop-blur-sm">
                                        <span className="text-red-600 font-black text-xl border-4 border-red-600 px-4 py-2 rounded-lg transform -rotate-12 uppercase">
                                            Sold Out
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-5 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold text-gray-900 leading-tight cursor-pointer hover:text-primary transition" onClick={() => setSelectedPizza(pizza)}>
                                        <HighlightText text={pizza.name} highlight={search} />
                                    </h3>
                                    <span className="font-mono font-bold text-lg text-gray-900">${Math.floor(pizza.price)}<sup className="text-xs">{pizza.price.toFixed(2).split('.')[1]}</sup></span>
                                </div>
                                
                                <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed flex-grow">
                                    <HighlightText text={pizza.description} highlight={search} />
                                </p>
                                
                                <div className="flex gap-3 mt-auto">
                                    <button 
                                        onClick={() => setSelectedPizza(pizza)}
                                        className="p-2.5 rounded-xl bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition"
                                    >
                                        <Eye size={20} />
                                    </button>
                                    <button 
                                        onClick={() => {
                                            addToCart(pizza);
                                            setToast({ message: `Added ${pizza.name} to cart`, type: 'success' });
                                            setTimeout(() => setToast(null), 2000);
                                        }}
                                        disabled={!inStock}
                                        className={`flex-grow py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider transition shadow-sm flex items-center justify-center gap-2 ${
                                            inStock 
                                            ? 'bg-black text-white hover:bg-primary hover:shadow-lg active:transform active:scale-95' 
                                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        }`}
                                    >
                                        {inStock ? <>Add to Order <Plus size={16}/></> : 'Unavailable'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Modal */}
        {selectedPizza && (
             <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col md:flex-row max-h-[85vh]">
                    {/* Image Side */}
                    <div className="w-full md:w-1/2 relative h-64 md:h-auto">
                        <img src={selectedPizza.image} alt={selectedPizza.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="absolute top-4 left-4 flex gap-2">
                             {selectedPizza.isPopular && <span className="bg-secondary text-black text-xs font-bold px-2 py-1 rounded uppercase">Popular</span>}
                        </div>
                    </div>
                    
                    {/* Content Side */}
                    <div className="w-full md:w-1/2 p-8 flex flex-col overflow-y-auto">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 leading-none mb-1">{selectedPizza.name}</h2>
                                <span className="text-primary font-bold text-xl">${selectedPizza.price.toFixed(2)}</span>
                            </div>
                            <button onClick={() => setSelectedPizza(null)} className="text-gray-400 hover:text-black bg-gray-100 p-2 rounded-full transition">
                                <X size={20} />
                            </button>
                        </div>
                        
                        <p className="text-gray-600 leading-relaxed mb-6">{selectedPizza.description}</p>

                        <div className="mb-8">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Info size={12} /> Recipe Profile
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {selectedPizza.recipe ? Object.entries(selectedPizza.recipe).map(([ingId, qty]) => (
                                    <div key={ingId} className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                                        <span className="text-sm font-medium text-gray-700 capitalize">{getIngredientName(ingId)}</span>
                                    </div>
                                )) : (
                                    <p className="text-gray-400 text-sm italic col-span-2">Chef's secret recipe.</p>
                                )}
                            </div>
                        </div>

                        <div className="mt-auto pt-6 border-t border-gray-100 flex gap-4">
                             <button 
                                onClick={() => {
                                    addToCart(selectedPizza);
                                    setSelectedPizza(null);
                                    setToast({ message: `Added ${selectedPizza.name}`, type: 'success' });
                                    setTimeout(() => setToast(null), 2000);
                                }}
                                disabled={!canMakePizza(selectedPizza)}
                                className={`w-full py-4 rounded-xl font-bold text-white transition shadow-lg hover:shadow-xl transform active:scale-95 flex items-center justify-center gap-2 ${canMakePizza(selectedPizza) ? 'bg-black hover:bg-gray-800' : 'bg-gray-300 cursor-not-allowed'}`}
                             >
                                {canMakePizza(selectedPizza) ? 'Add to Cart' : 'Sold Out'}
                             </button>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Menu;
