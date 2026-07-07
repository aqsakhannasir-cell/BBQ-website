import React, { useState } from 'react';

const bbqList = [
  { name: 'Signature Seekh Kebab', price: '$15', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Charcoal BBQ Skewer', price: '$16', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Smoky Chicken Tikka', price: '$17', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Flame Grilled Wings', price: '$18', img: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Rosemary Lamb Chops', price: '$19', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Mughlai Reshmi Kebab', price: '$20', img: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Afghani Tikka Boti', price: '$18', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Garlic Butter Prawns', price: '$24', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Grill Fish Tikka', price: '$22', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Beef Boti Master Grill', price: '$21', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Spicy Malai Boti', price: '$19', img: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Jumbo Beef Ribs', price: '$29', img: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Honey Glazed Duck Skewer', price: '$26', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Tandoori Mixed Grill', price: '$35', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Classic Shish Kebab', price: '$17', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Peri Peri Chicken Skewer', price: '$20', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Hickory Smoked Brisket', price: '$28', img: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Wild Boar Sausage Grill', price: '$23', img: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Teriyaki Beef Skewers', price: '$22', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Supreme Chef Special Grill', price: '$38', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' }
];

const dealsList = [
  { name: 'Mega Combo Family Deal', price: '$40', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Couples Grill Feast', price: '$41', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Weekend Carnivore Platter', price: '$42', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Super Saver Kebab Box', price: '$43', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Midnight BBQ Special', price: '$44', img: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Ultimate Feast Package', price: '$45', img: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Party Starter Box', price: '$32', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Trio Chicken Bonanza', price: '$36', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Grill & Chill Meal for 4', price: '$55', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Midnight Munchies Deal', price: '$25', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Master Grill Grand Combo', price: '$75', img: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Solo Meat Lover Box', price: '$22', img: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Double Trouble Ribs Deal', price: '$48', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Seafood Lovers Platter', price: '$58', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Quick Bite Lunch Combo', price: '$18', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Sizzling Skewer Pack', price: '$34', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' }
];

const drinksList = [
  { name: 'Classic Cola', price: '$3', img: 'https://images.pexels.com/photos/4113617/pexels-photo-4113617.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Smoky Lemon Mint Cooler', price: '$4', img: 'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Iced Peach Soda', price: '$5', img: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Fresh Mint Margarita', price: '$3', img: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Pina Colada Chill', price: '$4', img: 'https://images.pexels.com/photos/28575243/pexels-photo-28575243.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Tropical Sunset Punch', price: '$5', img: 'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Classic Diet Cola', price: '$3', img: 'https://images.pexels.com/photos/4113617/pexels-photo-4113617.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Sparkling Berry Blast', price: '$5', img: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Zesty Lime Sparkle', price: '$4', img: 'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Virgin Mojito Chill', price: '$5', img: 'https://images.pexels.com/photos/28575243/pexels-photo-28575243.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Chilled Ice Tea Peach', price: '$4', img: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Chilled Ice Tea Lemon', price: '$4', img: 'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Energy Rush Drink', price: '$6', img: 'https://images.pexels.com/photos/4113617/pexels-photo-4113617.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Sparkling Mineral Water', price: '$2', img: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Blue Lagoon Mocktail', price: '$6', img: 'https://images.pexels.com/photos/28575243/pexels-photo-28575243.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { name: 'Signature Fruit Punch', price: '$5', img: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=500' }
];

export default function FullMenuModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('bbq');

  if (!isOpen) return null;

  const currentItems = activeTab === 'bbq' ? bbqList : activeTab === 'deals' ? dealsList : drinksList;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-neutral-900 border border-white/10 rounded-3xl p-6 md:p-10 overflow-y-auto shadow-[0_0_50px_rgba(234,88,12,0.25)] text-white">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
          <div>
            <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Complete Catalog</span>
            <h2 className="text-2xl md:text-4xl font-extrabold mt-1">Best BBQ Full Menu (50+ Items)</h2>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-orange-600 flex items-center justify-center text-white transition-colors cursor-pointer text-lg font-bold"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <button 
            onClick={() => setActiveTab('bbq')}
            className={`px-6 py-2.5 rounded-xl font-medium text-xs md:text-sm transition-all cursor-pointer ${activeTab === 'bbq' ? 'bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.4)] text-white' : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white'}`}
          >
            BBQ Specials ({bbqList.length}+)
          </button>
          <button 
            onClick={() => setActiveTab('deals')}
            className={`px-6 py-2.5 rounded-xl font-medium text-xs md:text-sm transition-all cursor-pointer ${activeTab === 'deals' ? 'bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.4)] text-white' : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white'}`}
          >
            Mega Deals ({dealsList.length}+)
          </button>
          <button 
            onClick={() => setActiveTab('drinks')}
            className={`px-6 py-2.5 rounded-xl font-medium text-xs md:text-sm transition-all cursor-pointer ${activeTab === 'drinks' ? 'bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.4)] text-white' : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white'}`}
          >
            Cold Drinks & Beverages ({drinksList.length}+)
          </button>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentItems.map((item, index) => (
            <div key={index} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-orange-500/50 transition-all flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-full h-40 rounded-xl overflow-hidden bg-neutral-950 border border-white/5">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h4 className="font-semibold text-base group-hover:text-orange-400 transition-colors">{item.name}</h4>
                <p className="text-neutral-400 text-xs leading-relaxed">Freshly prepared delicious item with authentic rich flavoring and supreme quality ingredients.</p>
              </div>
              <div className="flex justify-between items-center pt-4 mt-4 border-t border-white/5">
                <span className="text-orange-400 font-bold">{item.price}</span>
                <button className="px-3.5 py-1.5 rounded-lg bg-orange-600/20 hover:bg-orange-600 text-orange-300 hover:text-white text-xs font-semibold transition-all cursor-pointer">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}