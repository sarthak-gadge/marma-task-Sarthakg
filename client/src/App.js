import React, { useEffect, useState } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [showFilter, setShowFilter] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => {
        // Updated Data: Yellow bag ki jagah White Bag add kiya hai
        setProducts([
          { id: 1, name: "PPW BLACK BACKPACK", image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", alt: "Black backpack" },
          { id: 2, name: "PREMIUM WHITE TOTE", image: "https://images.pexels.com/photos/934673/pexels-photo-934673.jpeg", alt: "Elegant white leather bag" },
          { id: 3, name: "LEATHER TOTE BAG", image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", alt: "Tan leather bag" },
          { id: 4, name: "URBAN SHOULDER BAG", image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", alt: "Grey bag" },
          { id: 5, name: "CLASSIC DARK BAG", image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg", alt: "Black bag" },
          { id: 6, name: "MODERN TRAVEL BAG", image: "https://images.pexels.com/photos/934673/pexels-photo-934673.jpeg", alt: "White travel bag" },
        ]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* NAVBAR */}
      <nav className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-6 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter cursor-pointer">LOGO</div>
          <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest">
            <span className="cursor-pointer hover:opacity-60 transition">Shop</span>
            <span className="cursor-pointer hover:opacity-60 transition">Skills</span>
            <span className="cursor-pointer hover:opacity-60 transition">Stories</span>
            <span className="cursor-pointer hover:opacity-60 transition">About</span>
            <span className="cursor-pointer hover:opacity-60 transition">Contact</span>
          </div>
          <div className="flex gap-5 text-xl cursor-pointer">
            <span>🔍</span><span>❤️</span><span>👜</span>
          </div>
        </div>
      </nav>

      {/* HERO HEADER */}
      <header className="py-20 text-center border-b border-gray-100 px-4">
        <h1 className="text-4xl md:text-5xl font-light uppercase tracking-[0.3em] mb-4">
          Discover our products
        </h1>
        <p className="max-w-xl mx-auto text-gray-500 text-sm leading-relaxed px-4 italic">
          Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in. 
          Aliquet donec morbi convallis pretium.
        </p>
      </header>

      {/* TOOLBAR */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-6 flex justify-between items-center border-b border-gray-100 bg-white">
        <div className="flex items-center gap-10">
          <span className="font-bold text-sm hidden sm:block uppercase">3425 ITEMS</span>
          <button 
            onClick={() => setShowFilter(!showFilter)}
            className="text-gray-400 text-xs font-bold underline uppercase tracking-widest hover:text-black transition"
          >
            {showFilter ? "< HIDE FILTER" : "> SHOW FILTER"}
          </button>
        </div>
        <select className="font-bold text-xs uppercase bg-transparent outline-none cursor-pointer border-none">
          <option>RECOMMENDED</option>
          <option>NEWEST FIRST</option>
          <option>PRICE: HIGH TO LOW</option>
        </select>
      </div>

      {/* MAIN LAYOUT */}
      <main className="max-w-[1440px] mx-auto p-4 md:p-10 flex gap-10">
        {/* SIDEBAR */}
        {showFilter && (
          <aside className="hidden lg:block w-72 space-y-10 border-r border-gray-100 pr-8">
            <div className="flex items-center gap-2 pb-6 border-b border-gray-100">
              <input type="checkbox" id="custom" className="w-4 h-4 cursor-pointer" />
              <label htmlFor="custom" className="font-bold text-xs uppercase cursor-pointer">Customizable</label>
            </div>
            {['Ideal For', 'Occasion', 'Work', 'Fabric', 'Segment'].map((filter) => (
              <div key={filter} className="border-b border-gray-100 pb-6">
                <div className="flex justify-between items-center cursor-pointer group">
                  <span className="font-bold text-sm uppercase">{filter}</span>
                  <span className="text-xs group-hover:translate-y-1 transition">⌵</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-2">All</p>
              </div>
            ))}
          </aside>
        )}

        {/* PRODUCT GRID */}
        <section className={`grid gap-x-6 gap-y-12 flex-1 ${showFilter ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="bg-[#F5F5F5] aspect-[3/4] overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.alt} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="mt-4 flex justify-between items-start">
                <div className="flex-1 pr-2">
                  <h2 className="font-bold text-sm uppercase tracking-wider truncate">{item.name}</h2>
                  <p className="text-[10px] text-gray-500 mt-1">
                    <span className="underline">Sign in</span> or create account to see pricing
                  </p>
                </div>
                <span className="text-xl text-gray-300 hover:text-red-500 transition-colors">❤️</span>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-black text-white px-6 md:px-20 py-20 mt-20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-bold text-sm uppercase mb-4 tracking-widest">Be the first to know</h3>
            <div className="flex gap-4 max-w-md">
              <input type="email" placeholder="Enter your e-mail..." className="p-3 flex-1 text-black outline-none" />
              <button className="border border-gray-500 px-6 py-2 text-xs font-bold text-gray-400 hover:text-white hover:border-white transition-all">SUBSCRIBE</button>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-sm uppercase mb-4 tracking-widest">Contact Us</h3>
            <p className="text-xs text-gray-400 leading-relaxed">+44 221 133 5360<br/>customercare@mettamuse.com</p>
          </div>
          <div>
            <h3 className="font-bold text-sm uppercase mb-4 tracking-widest">mettā muse</h3>
            <ul className="text-xs text-gray-400 space-y-3">
              <li>About Us</li><li>Stories</li><li>Artisans</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;