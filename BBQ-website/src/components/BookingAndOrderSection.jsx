import React, { useState } from 'react';

export default function BookingAndOrderSection() {
  const [activeForm, setActiveForm] = useState('table'); // 'table' or 'order'

  // States for Table Reservation
  const [tableData, setTableData] = useState({
    name: '',
    email: '',
    date: '',
    guests: '',
    requests: ''
  });

  // States for Online Order
  const [orderData, setOrderData] = useState({
    name: '',
    phone: '',
    orderDetails: '',
    address: ''
  });

  // Handle Table Reservation Submit
  const handleTableSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/reserve-table', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tableData)
      });
      const data = await response.json();
      if (data.success) {
        alert('Table reserved successfully in MySQL database!');
        setTableData({ name: '', email: '', date: '', guests: '', requests: '' });
      } else {
        alert('Failed: ' + data.error);
      }
    } catch (error) {
      console.error('Error connecting to backend:', error);
      alert('Backend server is not running or unreachable.');
    }
  };

  // Handle Online Order Submit
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/place-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const data = await response.json();
      if (data.success) {
        alert('Order placed successfully in MySQL database!');
        setOrderData({ name: '', phone: '', orderDetails: '', address: '' });
      } else {
        alert('Failed: ' + data.error);
      }
    } catch (error) {
      console.error('Error connecting to backend:', error);
      alert('Backend server is not running or unreachable.');
    }
  };

  return (
    <section className="py-16 px-4 bg-neutral-950 text-white flex flex-col items-center justify-center">
      
      {/* Switcher Tabs */}
      <div className="flex gap-4 mb-8 bg-white/5 p-1.5 rounded-2xl border border-white/10">
        <button
          onClick={() => setActiveForm('table')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
            activeForm === 'table'
              ? 'bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.4)] text-white'
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          Book a Table
        </button>
        <button
          onClick={() => setActiveForm('order')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
            activeForm === 'order'
              ? 'bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.4)] text-white'
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          Order Online
        </button>
      </div>

      {/* Card Container */}
      <div className="relative w-full max-w-xl bg-neutral-900/90 border border-white/10 rounded-3xl p-6 md:p-8 shadow-[0_0_50px_rgba(234,88,12,0.15)] backdrop-blur-xl">
        
        {activeForm === 'table' ? (
          /* Book a Table Form */
          <div>
            <div className="text-center mb-6">
              <h3 className="text-2xl md:text-3xl font-extrabold">Book a Table</h3>
              <p className="text-neutral-400 text-xs md:text-sm mt-1">Secure your spot for an amazing BBQ dining experience.</p>
            </div>
            
            <form onSubmit={handleTableSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={tableData.name}
                  onChange={(e) => setTableData({...tableData, name: e.target.value})}
                  required 
                  className="bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500" 
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={tableData.email}
                  onChange={(e) => setTableData({...tableData, email: e.target.value})}
                  required 
                  className="bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500" 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="date" 
                  value={tableData.date}
                  onChange={(e) => setTableData({...tableData, date: e.target.value})}
                  required 
                  className="bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-neutral-400" 
                />
                <input 
                  type="number" 
                  placeholder="Number of Guests" 
                  min="1" 
                  value={tableData.guests}
                  onChange={(e) => setTableData({...tableData, guests: e.target.value})}
                  required 
                  className="bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500" 
                />
              </div>
              <textarea 
                placeholder="Special Requests" 
                rows="3" 
                value={tableData.requests}
                onChange={(e) => setTableData({...tableData, requests: e.target.value})}
                className="w-full bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500 resize-none"
              ></textarea>
              
              <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 rounded-xl font-bold tracking-wide shadow-[0_0_20px_rgba(234,88,12,0.4)] cursor-pointer transition-all">
                Confirm Reservation
              </button>
            </form>
          </div>
        ) : (
          /* Order Online Form */
          <div>
            <div className="text-center mb-6">
              <h3 className="text-2xl md:text-3xl font-extrabold">Order Online</h3>
              <p className="text-neutral-400 text-xs md:text-sm mt-1">Get your favorite hot BBQ delivered fresh to your doorstep.</p>
            </div>
            
            <form onSubmit={handleOrderSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={orderData.name}
                  onChange={(e) => setOrderData({...orderData, name: e.target.value})}
                  required 
                  className="bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500" 
                />
                <input 
                  type="text" 
                  placeholder="Phone Number" 
                  value={orderData.phone}
                  onChange={(e) => setOrderData({...orderData, phone: e.target.value})}
                  required 
                  className="bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500" 
                />
              </div>
              <input 
                type="text" 
                placeholder="Item Name / Order Details" 
                value={orderData.orderDetails}
                onChange={(e) => setOrderData({...orderData, orderDetails: e.target.value})}
                required 
                className="w-full bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500" 
              />
              <textarea 
                placeholder="Delivery Address & Instructions" 
                rows="3" 
                value={orderData.address}
                onChange={(e) => setOrderData({...orderData, address: e.target.value})}
                required 
                className="w-full bg-neutral-950/60 border border-white/10 rounded-xl p-3 text-sm focus:border-orange-500 outline-none text-white placeholder-neutral-500 resize-none"
              ></textarea>
              
              <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 rounded-xl font-bold tracking-wide shadow-[0_0_20px_rgba(234,88,12,0.4)] cursor-pointer transition-all">
                Place Online Order
              </button>
            </form>
          </div>
        )}

      </div>
    </section>
  );
}