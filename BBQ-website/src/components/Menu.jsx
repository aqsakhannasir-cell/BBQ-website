import React from 'react';

const menuItems = [
  { 
    name: 'Signature Seekh Kebab', 
    desc: 'Minced lamb spiced with traditional herbs and charcoal grilled.', 
    price: '$18', 
    img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
  { 
    name: 'Smoky Chicken Tikka', 
    desc: 'Juicy chunks marinated in yogurt, garlic, and fiery chili spices.', 
    price: '$22', 
    img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
  { 
    name: 'Hickory Smoked Ribs', 
    desc: 'Fall-off-the-bone pork ribs glazed in our secret BBQ sauce.', 
    price: '$28', 
    img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
  { 
    name: 'Charcoal Lamb Chops', 
    desc: 'Tender chops infused with rosemary, garlic, and smoke.', 
    price: '$32', 
    img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
];

export default function Menu({ setShowFullMenu }) {
  return (
    <section id="menu" className="py-24 bg-neutral-900 text-white px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Master Grill Menu</h2>
            <p className="text-neutral-400 text-sm">Hover over our menu cards to feel the heat.</p>
          </div>
          <button 
            onClick={() => setShowFullMenu(true)}
            className="px-5 py-2.5 rounded-xl bg-orange-600/25 hover:bg-orange-600 text-orange-400 hover:text-white border border-orange-500/40 text-xs font-semibold transition-all cursor-pointer shadow-[0_0_15px_rgba(234,88,12,0.25)]"
          >
            View Full 50+ Menu & Deals
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <div 
              key={index} 
              className="p-6 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(234,88,12,0.2)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-full h-40 rounded-xl overflow-hidden bg-neutral-800 border border-white/5">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-semibold group-hover:text-orange-400 transition-colors">{item.name}</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
              <div className="flex justify-between items-center pt-6 mt-4 border-t border-white/5">
                <span className="text-orange-400 font-bold">{item.price}</span>
                <span className="text-xs font-medium px-3 py-1 rounded-lg bg-orange-600/20 text-orange-300 border border-orange-500/35 cursor-pointer">Order Now</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}