import React, { useState } from 'react';

// ==========================================
// DATA ARRAY: BBQ & DEALS ITEMS
// ==========================================
const fullDatabase = [
  { id: 1, category: 'bbq', name: 'Signature Seekh Kebab', price: '$18', desc: 'Minced lamb spiced with traditional herbs and charcoal grilled.', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { id: 2, category: 'bbq', name: 'Smoky Chicken Tikka', price: '$22', desc: 'Juicy chunks marinated in yogurt, garlic, and fiery chili spices.', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { id: 3, category: 'bbq', name: 'Hickory Smoked Ribs', price: '$28', desc: 'Fall-off-the-bone pork ribs glazed in our secret BBQ sauce.', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { id: 4, category: 'bbq', name: 'Charcoal Lamb Chops', price: '$32', desc: 'Tender chops infused with rosemary, garlic, and smoke.', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { id: 5, category: 'deals', name: 'Mega Combo Family Deal', price: '$40', desc: 'Perfect family platter serving 4-5 people with assorted kebabs.', img: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { id: 6, category: 'deals', name: 'Couples Grill Feast', price: '$41', desc: 'Special platter designed for two with drinks included.', img: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { id: 7, category: 'deals', name: 'Weekend Carnivore Platter', price: '$42', desc: 'Ultimate heavy meat platter for weekend feast.', img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500' },
  { id: 8, category: 'deals', name: 'Super Saver Kebab Box', price: '$43', desc: 'Budget-friendly mix box of our best-selling kebabs.', img: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500' }
];

export default function CompleteBBQSite() {
  const [isExtended, setIsExtended] = useState(false);
  const [bookingMode, setBookingMode] = useState('table');
  const [isNavOpen, setIsNavOpen] = useState(false); // Mobile Menu State
  const [tableData, setTableData] = useState({ name: '', email: '', date: '', guests: '', requests: '' });
  
  // Removed 'contact' from orderData state, keeping only 'email'
  const [orderData, setOrderData] = useState({ name: '', email: '', address: '', item: 'Signature Seekh Kebab', quantity: '1' });

  // 1. Table Reservation Backend Integration Function
  const handleTableSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/reserve-table', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: tableData.name,
          email: tableData.email,
          date: tableData.date,
          guests: parseInt(tableData.guests),
          requests: tableData.requests
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        alert("Table Reserved Successfully! ID: " + data.id);
        setTableData({ name: '', email: '', date: '', guests: '', requests: '' }); // Clear form
      } else {
        alert("Backend Error: " + data.error);
      }
    } catch (error) {
      console.error("Connection error:", error);
      alert("Backend server connected nahi hai ya chal nahi raha!");
    }
  };

  // 2. Online Order Backend Integration Function (Without contact number)
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/place-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: orderData.name,
          email: orderData.email,
          orderDetails: `${orderData.quantity}x ${orderData.item}`,
          address: orderData.address,
          quantity: parseInt(orderData.quantity)
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(`Order Placed Successfully! ID: ${data.id}`);
        setOrderData({ name: '', email: '', address: '', item: 'Signature Seekh Kebab', quantity: '1' }); // Clear form
      } else {
        alert("Backend Error: " + data.error);
      }
    } catch (error) {
      console.error("Connection error:", error);
      alert("Backend server connected nahi hai ya chal nahi raha!");
    }
  };

  const currentVisibleItems = isExtended ? fullDatabase : fullDatabase.slice(0, 8);

  return (
    <div className="min-vh-100 p-0 text-start text-white" style={{ backgroundColor: '#050505', fontFamily: 'sans-serif', overflowX: 'hidden' }}>
      
      {/* 1. RESPONSIVE NAVBAR WITH 3-LINE HAMBURGER MENU */}
      <nav className="navbar navbar-expand-lg navbar-dark p-3 p-md-4 border-bottom sticky-top" style={{ borderColor: 'rgba(255,255,255,0.05)', backgroundColor: '#050505', backdropFilter: 'blur(10px)' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Italic Styled Logo */}
          <span className="fw-bold h4 mb-0" style={{ color: '#fb923c', fontStyle: 'italic', fontFamily: 'Georgia, serif', letterSpacing: '0.5px' }}>
            Best BBQ
          </span>
          
          {/* Custom Responsive 3-Line Hamburger Button */}
          <button 
            className="navbar-toggler border-0 p-2 d-lg-none" 
            type="button" 
            onClick={() => setIsNavOpen(!isNavOpen)}
            style={{ boxShadow: 'none' }}
          >
            <span className="navbar-toggler-icon" style={{ filter: 'invert(51%) sepia(91%) saturate(1960%) hue-rotate(345deg) brightness(97%) contrast(94%)' }}></span>
          </button>

          {/* Nav Links Wrapper for Desktop and Mobile (3-line integration) */}
          <div className={`collapse navbar-collapse justify-content-end ${isNavOpen ? 'show d-block mt-3 mt-lg-0' : ''}`} style={{ transition: 'all 0.3s ease' }}>
            <div className="navbar-nav gap-3 gap-md-4 align-items-lg-center fw-medium text-center text-lg-start">
              <a className="nav-link custom-nav-link" href="#home" onClick={() => setIsNavOpen(false)}>Home</a>
              <a className="nav-link custom-nav-link" href="#menu" onClick={() => setIsNavOpen(false)}>Menu</a>
              <a className="nav-link custom-nav-link" href="#heritage" onClick={() => setIsNavOpen(false)}>About</a>
              <a className="nav-link custom-nav-link" href="#booking" onClick={() => setIsNavOpen(false)}>Contact</a>
              
              <button 
                onClick={() => { setBookingMode('table'); setIsNavOpen(false); window.location.href='#booking'; }} 
                className="btn rounded-pill px-4 py-2.5 text-white fw-bold header-btn-glow w-100 w-lg-auto mt-2 mt-lg-0" 
                style={{ 
                  backgroundColor: '#ea580c', 
                  border: 'none', 
                  fontSize: '0.9rem', 
                  boxShadow: '0 0 15px rgba(234, 88, 12, 0.4)',
                  transition: 'all 0.3s ease'
                }}
              >
                Book Table
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header id="home" className="container text-center py-5 my-3 my-md-5 px-3">
        <span className="badge rounded-pill text-uppercase px-3 py-2 mb-3" style={{ backgroundColor: 'rgba(234, 88, 12, 0.1)', color: '#fb923c', fontSize: '0.75rem', letterSpacing: '1px' }}>
          Ultimate Smoked Experience
        </span>
        <h1 className="display-4 fw-black text-white mb-3" style={{ fontWeight: '900', fontSize: 'calc(1.8rem + 1.5vw)' }}>
          Sizzling Flavors,<br />
          <span style={{ color: '#ea580c' }}>Perfect Smoke & Grill</span>
        </h1>
        <p className="mx-auto text-secondary mb-4 pb-2 px-2" style={{ maxWidth: '600px', fontSize: '1rem', opacity: 0.8 }}>
          Experience authentic wood-fired BBQ crafted with passion, premium ingredients, and intense smoky perfection.
        </p>
        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 px-4">
          <a href="#menu" className="btn rounded-pill px-4 py-2.5 fw-bold text-white general-btn-glow" style={{ backgroundColor: '#ea580c', border: 'none', boxShadow: '0 0 15px rgba(234, 88, 12, 0.4)', transition: 'all 0.3s ease' }}>Explore Menu</a>
          <button onClick={() => { setBookingMode('table'); window.location.href='#booking'; }} className="btn rounded-pill px-4 py-2.5 fw-bold btn-outline-light text-opacity-90" style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>Reserve Table</button>
        </div>
      </header>

      {/* 3. MENU LIST BLOCK */}
      <section id="menu" className="container-fluid py-5 px-3 px-md-5" style={{ maxWidth: '1400px', backgroundColor: '#080808' }}>
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-5">
          <div>
            <h2 className="h2 fw-extrabold text-white mb-1" style={{ fontSize: 'calc(1.4rem + 0.6vw)' }}>Our Master Grill Menu</h2>
            <p className="small text-secondary mb-0" style={{ opacity: 0.7 }}>Hover over our menu cards to feel the heat.</p>
          </div>
          <button 
            onClick={() => setIsExtended(!isExtended)}
            className="btn rounded-pill px-4 py-2 fw-bold text-white general-btn-glow" 
            style={{ backgroundColor: '#ea580c', border: 'none', fontSize: '0.75rem', boxShadow: '0 0 10px rgba(234, 88, 12, 0.3)', transition: 'all 0.3s ease' }}
          >
            {isExtended ? 'Hide Extended Menu' : 'View Full Menu & Deals'}
          </button>
        </div>

        <div className="row g-4 justify-content-center">
          {currentVisibleItems.map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-md-6 col-lg-4 col-xl-3">
              <div 
                className="card h-100 p-3 rounded-4 overflow-hidden" 
                style={{ 
                  backgroundColor: '#0f0f0f', 
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.04) translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 0 25px rgba(234, 88, 12, 0.45)';
                  e.currentTarget.style.borderColor = '#ea580c';
                  const img = e.currentTarget.querySelector('.card-zoom-img');
                  if (img) img.style.transform = 'scale(1.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1) translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                  const img = e.currentTarget.querySelector('.card-zoom-img');
                  if (img) img.style.transform = 'scale(1)';
                }}
              >
                <div className="ratio ratio-16x9 rounded-3 overflow-hidden mb-3" style={{ backgroundColor: '#050505' }}>
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="card-zoom-img w-100 h-100 object-fit-cover" 
                    style={{ transition: 'transform 0.4s ease' }} 
                  />
                </div>
                <div className="card-body p-0 d-flex flex-column justify-content-between">
                  <div>
                    <h4 className="h6 fw-bold text-white mb-2">{item.name}</h4>
                    <p className="text-secondary mb-3" style={{ fontSize: '0.75rem', opacity: 0.65 }}>{item.desc}</p>
                  </div>
                  <div className="d-flex justify-content-between align-items-center pt-3 border-top" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                    <span className="fw-bold" style={{ color: '#fb923c' }}>{item.price}</span>
                    <button 
                      onClick={() => {
                        setOrderData(prev => ({ ...prev, item: item.name }));
                        setBookingMode('online');
                        window.location.href = '#booking';
                      }}
                      className="btn btn-sm px-3 py-1.5 rounded-3 fw-bold order-now-btn" 
                      style={{ 
                        backgroundColor: 'rgba(234, 88, 12, 0.1)', 
                        color: '#fdba74', 
                        border: '1px solid #ea580c', 
                        fontSize: '0.7rem',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HERITAGE SECTION */}
      <section id="heritage" className="container-fluid py-5 my-5 px-3 px-md-5" style={{ maxWidth: '1400px' }}>
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-5">
            <span className="text-uppercase small fw-bold" style={{ color: '#ea580c' }}>Our Heritage</span>
            <h2 className="display-5 fw-extrabold text-white mt-2 mb-4" style={{ fontSize: 'calc(1.5rem + 1.2vw)' }}>Tradition Meets Smoke in Every Single Bite</h2>
            <p className="text-secondary mb-4">Founded with a passion for authentic slow-cooked barbecue, Best BBQ brings you wood-fired flavors perfected over decades.</p>
          </div>
          <div className="col-12 col-lg-7">
            <div 
              className="overflow-hidden rounded-4"
              style={{
                cursor: 'pointer',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.03) translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(234, 88, 12, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <img src="https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Heritage" className="w-100 object-fit-cover" style={{ maxHeight: '450px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESERVATION / ONLINE ORDER CARD */}
      <section id="booking" className="container py-5 my-5 px-3 text-center" style={{ maxWidth: '650px' }}>
        
        {/* Toggle Pills Switch */}
        <div className="d-flex justify-content-center gap-2 mb-4 rounded-pill p-1 mx-auto" style={{ maxWidth: '310px', backgroundColor: '#0f0f0f', border: '1px solid rgba(255,255,255,0.05)' }}>
          <button 
            onClick={() => setBookingMode('table')} 
            className="btn btn-sm rounded-pill px-4 py-2 text-white fw-bold transition-all" 
            style={{ 
              backgroundColor: bookingMode === 'table' ? '#ea580c' : 'transparent', 
              border: 'none',
              boxShadow: bookingMode === 'table' ? '0 0 15px rgba(234, 88, 12, 0.6)' : 'none'
            }}
          >
            Book a Table
          </button>
          <button 
            onClick={() => setBookingMode('online')} 
            className="btn btn-sm rounded-pill px-4 py-2 fw-bold transition-all" 
            style={{ 
              backgroundColor: bookingMode === 'online' ? '#ea580c' : 'transparent', 
              color: bookingMode === 'online' ? '#fff' : '#6c757d', 
              border: 'none',
              boxShadow: bookingMode === 'online' ? '0 0 15px rgba(234, 88, 12, 0.6)' : 'none'
            }}
          >
            Order Online
          </button>
        </div>

        {/* FULL CARD WITH HOVER LIGHT EFFECT */}
        <div 
          className="p-4 p-md-5 rounded-4 text-start" 
          style={{ 
            backgroundColor: '#0f0f0f', 
            border: '1px solid rgba(255,255,255,0.05)',
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease',
            cursor: 'default'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.03) translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 0 35px rgba(234, 88, 12, 0.4)';
            e.currentTarget.style.borderColor = 'rgba(234, 88, 12, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1) translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
          }}
        >
          {bookingMode === 'table' ? (
            <div>
              <h3 className="h3 fw-bold text-white text-center mb-2">Book a Table</h3>
              <p className="small text-secondary text-center mb-4 pb-2">Secure your spot for an amazing BBQ dining experience.</p>
              <form onSubmit={handleTableSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6"><input type="text" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" placeholder="Your Name" required value={tableData.name} onChange={(e)=>setTableData({...tableData, name:e.target.value})} /></div>
                  <div className="col-12 col-md-6"><input type="email" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" placeholder="Email Address" required value={tableData.email} onChange={(e)=>setTableData({...tableData, email:e.target.value})} /></div>
                  <div className="col-12 col-md-6"><input type="date" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" style={{ colorScheme: 'dark' }} required value={tableData.date} onChange={(e)=>setTableData({...tableData, date:e.target.value})} /></div>
                  <div className="col-12 col-md-6"><input type="number" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" placeholder="Number of Guests" required value={tableData.guests} onChange={(e)=>setTableData({...tableData, guests:e.target.value})} /></div>
                  <div className="col-12"><textarea className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" rows="3" placeholder="Special Requests" value={tableData.requests} onChange={(e)=>setTableData({...tableData, requests:e.target.value})}></textarea></div>
                </div>
                <button type="submit" className="btn w-100 rounded-3 p-3 mt-4 fw-bold text-white submit-btn-glow" style={{ backgroundColor: '#ea580c', border: 'none', boxShadow: '0 0 15px rgba(234, 88, 12, 0.5)' }}>Confirm Reservation</button>
              </form>
            </div>
          ) : (
            <div>
              <h3 className="h3 fw-bold text-white text-center mb-2">Order Online</h3>
              <p className="small text-secondary text-center mb-4 pb-2">Hot & sizzling BBQ delivered straight to your doorstep.</p>
              <form onSubmit={handleOrderSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6"><label className="small text-secondary mb-1">Full Name</label><input type="text" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" placeholder="Your Name" required value={orderData.name} onChange={(e)=>setOrderData({...orderData, name:e.target.value})} /></div>
                  <div className="col-12 col-md-6"><label className="small text-secondary mb-1">Email Address</label><input type="email" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" placeholder="Email Address" required value={orderData.email} onChange={(e)=>setOrderData({...orderData, email:e.target.value})} /></div>
                  <div className="col-12"><label className="small text-secondary mb-1">Delivery Address</label><input type="text" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" placeholder="Street, Apartment, Block/City" required value={orderData.address} onChange={(e)=>setOrderData({...orderData, address:e.target.value})} /></div>
                  <div className="col-12 col-md-8"><label className="small text-secondary mb-1">Selected BBQ Item</label><select className="form-select p-3 bg-black text-white border-secondary border-opacity-25 animate-input" value={orderData.item} onChange={(e)=>setOrderData({...orderData, item:e.target.value})}>{fullDatabase.map(x => <option key={x.id} value={x.name}>{x.name} ({x.price})</option>)}</select></div>
                  <div className="col-12 col-md-4"><label className="small text-secondary mb-1">Quantity</label><input type="number" min="1" className="form-control p-3 bg-black text-white border-secondary border-opacity-25 animate-input" required value={orderData.quantity} onChange={(e)=>setOrderData({...orderData, quantity:e.target.value})} /></div>
                </div>
                <button type="submit" className="btn w-100 rounded-3 p-3 mt-4 fw-bold text-white submit-btn-glow" style={{ backgroundColor: '#ea580c', border: 'none', boxShadow: '0 0 15px rgba(234, 88, 12, 0.5)' }}>Place Food Order</button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Global Style Rules Injection */}
      <style>{`
        /* Fixed Navbar Link Hover Glow Effects */
        .custom-nav-link {
          color: rgba(255, 255, 255, 0.75) !important;
          transition: all 0.3s ease-in-out !important;
        }
        .custom-nav-link:hover {
          color: #ea580c !important;
          text-shadow: 0 0 15px rgba(234, 88, 12, 0.9);
          transform: translateY(-2px);
        }
        
        .animate-input {
          transition: all 0.3s ease;
        }
        .animate-input:focus {
          background-color: #000 !important;
          border-color: #ea580c !important;
          box-shadow: 0 0 10px rgba(234, 88, 12, 0.4) !important;
        }
        /* Top Navbar Button Glow style */
        .header-btn-glow:hover {
          box-shadow: 0 0 25px rgba(234, 88, 12, 0.85) !important;
          transform: scale(1.03);
        }
        /* General Orange Button Glow styles */
        .general-btn-glow:hover, .submit-btn-glow:hover {
          box-shadow: 0 0 25px rgba(234, 88, 12, 0.8) !important;
          transform: translateY(-1px);
        }
        /* Card Order Now Button hover glow effect */
        .order-now-btn:hover {
          background-color: #ea580c !important;
          color: #fff !important;
          box-shadow: 0 0 15px rgba(234, 88, 12, 0.75) !important;
        }
      `}</style>

      {/* 6. FOOTER */}
      <footer className="py-5 border-top" style={{ borderColor: 'rgba(255,255,255,0.05)', backgroundColor: '#020202' }}>
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-4 text-center text-md-start">
          <div>
            <h4 className="h6 fw-bold text-white mb-1">Best BBQ</h4>
            <span className="text-secondary small">&copy; 2026 Best BBQ. All rights reserved.</span>
          </div>
          <span className="small text-secondary">Contact: <span style={{ color: '#fb923c' }}>aqsakhannasir@gmail.com</span></span>
        </div>
      </footer>

    </div>
  );
}