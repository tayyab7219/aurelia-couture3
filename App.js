import React from "react";

export default function AureliaCoutureSample() {
  const collections = [
    { id: 1, title: "Midnight Luxe", subtitle: "Dark elegance redefined", img: "https://images.unsplash.com/photo-1520975681910-8f7f7f7a7f7f?w=1200&q=80&auto=format&fit=crop" },
    { id: 2, title: "Golden Hour", subtitle: "Soft tones for radiant moments", img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200&q=80&auto=format&fit=crop" },
    { id: 3, title: "Ivory Muse", subtitle: "Minimalism meets grace", img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=1200&q=80&auto=format&fit=crop" },
  ];

  const products = [
    { id: 1, name: "Silk Trench Coat", price: "$189", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=60&auto=format&fit=crop" },
    { id: 2, name: "Velvet Blazer", price: "$249", img: "https://images.unsplash.com/photo-1516822003754-cca485356ecb?w=800&q=60&auto=format&fit=crop" },
    { id: 3, name: "Satin Gown", price: "$299", img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=60&auto=format&fit=crop" },
  ];

  const testimonials = [
    { id: 1, name: "Sarah L.", text: "Aurelia Couture embodies timeless luxury. Every piece feels handcrafted for royalty." },
    { id: 2, name: "Mariam N.", text: "The fabrics, the packaging, the feel — pure sophistication from start to finish." },
  ];

  return (
    <div className="min-h-screen bg-[#0e0d0c] text-[#f5f2ec] font-sans">
      {/* Header */}
      <header className="bg-[#131211]/90 backdrop-blur-lg shadow-sm border-b border-[#2a2928]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-3xl font-serif tracking-wide text-[#f5e7c6]">AURELIA COUTURE</div>
          <nav className="hidden md:flex gap-8 text-sm text-[#c5c1b9] uppercase tracking-wide">
            <a href="#collections" className="hover:text-[#f5e7c6]">Collections</a>
            <a href="#lookbook" className="hover:text-[#f5e7c6]">Lookbook</a>
            <a href="#about" className="hover:text-[#f5e7c6]">About</a>
            <a href="#contact" className="hover:text-[#f5e7c6]">Contact</a>
          </nav>
          <button className="px-5 py-2 bg-[#f5e7c6] text-[#1a1816] font-medium rounded-full hover:bg-[#e3d7b8] transition">Shop Now</button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1520975925134-0a9a5e3c1b7b?w=1400&q=80&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="hero" />
        <div className="relative max-w-6xl mx-auto px-6 py-40 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#f5e7c6]">Where Elegance Meets Modernity</h1>
          <p className="mt-6 text-[#d9d6cf] text-lg max-w-2xl mx-auto">Discover luxury reimagined — bespoke clothing crafted with timeless artistry and sustainable craftsmanship.</p>
          <div className="mt-8 flex justify-center gap-6">
            <a href="#collections" className="px-6 py-3 bg-[#f5e7c6] text-[#1a1816] font-semibold rounded-full hover:bg-[#e3d7b8] transition">Explore Collections</a>
            <a href="#about" className="px-6 py-3 border border-[#f5e7c6] rounded-full hover:bg-[#f5e7c6]/10 transition">Our Story</a>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-serif text-[#f5e7c6] mb-10 text-center">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map(col => (
            <div key={col.id} className="rounded-2xl overflow-hidden bg-[#1a1816] border border-[#2a2928] hover:scale-[1.02] transition">
              <img src={col.img} alt={col.title} className="w-full h-72 object-cover opacity-90 hover:opacity-100 transition" />
              <div className="p-6">
                <h3 className="text-xl font-medium text-[#f5e7c6]">{col.title}</h3>
                <p className="text-sm text-[#bdb9b0] mt-2">{col.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="bg-[#131211]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-serif text-[#f5e7c6] mb-10 text-center">Bestsellers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {products.map(p => (
              <div key={p.id} className="rounded-2xl overflow-hidden bg-[#1a1816] border border-[#2a2928] hover:border-[#f5e7c6]/40 transition">
                <img src={p.img} alt={p.name} className="w-full h-72 object-cover" />
                <div className="p-6">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-[#f5f2ec]">{p.name}</h4>
                    <div className="text-[#f5e7c6]">{p.price}</div>
                  </div>
                  <button className="mt-4 w-full px-5 py-2 bg-[#f5e7c6] text-[#1a1816] rounded-full font-medium hover:bg-[#e3d7b8] transition">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-serif text-[#f5e7c6] mb-10 text-center">What Our Clients Say</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map(t => (
            <div key={t.id} className="bg-[#1a1816] border border-[#2a2928] p-8 rounded-2xl">
              <p className="text-[#d9d6cf] italic">“{t.text}”</p>
              <div className="mt-4 text-[#f5e7c6] font-medium">— {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b0a09] border-t border-[#2a2928] text-[#bdb9b0]">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-[#f5e7c6] text-2xl font-serif">AURELIA COUTURE</div>
            <p className="mt-3 text-sm">Luxury clothing designed with finesse and crafted with conscience.</p>
          </div>
          <div>
            <div className="text-[#f5e7c6] font-medium mb-3">Quick Links</div>
            <ul className="space-y-2 text-sm">
              <li>About</li>
              <li>Collections</li>
              <li>Lookbook</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <div className="text-[#f5e7c6] font-medium mb-3">Follow Us</div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-[#f5e7c6] text-[#1a1816] rounded-full text-sm">Instagram</button>
              <button className="px-4 py-2 border border-[#f5e7c6] text-[#f5e7c6] rounded-full text-sm">Facebook</button>
            </div>
          </div>
        </div>
        <div className="border-t border-[#2a2928] text-center py-6 text-sm text-[#bdb9b0]">© {new Date().getFullYear()} Aurelia Couture — All rights reserved.</div>
      </footer>
    </div>
  );
}
