import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight, ArrowRight, Menu, X, Search, SlidersHorizontal,
  ChevronDown, ShieldCheck, Award, Headphones, MapPin, Phone,
  MessageCircle, Gauge, CalendarDays, Fuel, CarFront, Check
} from 'lucide-react';

const WHATSAPP = '254736464646';
const inventory = [
  { id: 1, name: 'Mercedes-Benz GLE 450', year: 2022, price: 'KES 12,800,000', category: 'SUV', fuel: 'Petrol', transmission: 'Automatic', mileage: '28,000 km', tag: 'Featured', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85' },
  { id: 2, name: 'Toyota Land Cruiser Prado', year: 2021, price: 'KES 9,500,000', category: 'SUV', fuel: 'Diesel', transmission: 'Automatic', mileage: '42,000 km', tag: 'Popular', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85' },
  { id: 3, name: 'BMW X5 xDrive40i', year: 2022, price: 'KES 11,900,000', category: 'SUV', fuel: 'Petrol', transmission: 'Automatic', mileage: '31,500 km', tag: 'New arrival', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85' },
  { id: 4, name: 'Volvo XC60 Inscription', year: 2021, price: 'KES 7,850,000', category: 'SUV', fuel: 'Petrol', transmission: 'Automatic', mileage: '36,000 km', tag: '', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85' },
  { id: 5, name: 'Porsche Macan S', year: 2020, price: 'KES 10,500,000', category: 'SUV', fuel: 'Petrol', transmission: 'Automatic', mileage: '39,000 km', tag: 'Premium pick', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85' },
  { id: 6, name: 'Toyota Harrier Premium', year: 2022, price: 'KES 6,950,000', category: 'Crossover', fuel: 'Petrol', transmission: 'Automatic', mileage: '24,000 km', tag: '', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85' }
];

const waLink = (message) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [category, setCategory] = useState('All vehicles');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('Featured');

  const cars = useMemo(() => {
    let list = inventory.filter(car => {
      const matchCategory = category === 'All vehicles' || car.category === category;
      const matchSearch = `${car.name} ${car.year} ${car.fuel}`.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
    if (sort === 'Newest first') list = [...list].sort((a,b) => b.year-a.year);
    if (sort === 'Name A–Z') list = [...list].sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }, [category, search, sort]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <div className="site-shell">
      <div className="topline">
        <span>PREMIUM AUTOMOTIVE EXPERIENCE</span>
        <span className="topline-right"><MapPin size={13}/> Muthithi Road, Nairobi <i /> <a href="tel:0736464646">0736 464646</a></span>
      </div>
      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">UP</span>
          <span className="brand-name">ULTIMATE <b>PLATINUM</b><small>C A R S</small></span>
        </a>
        <nav className={mobileOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#inventory" onClick={closeMenu}>Our inventory</a>
          <a href="#about" onClick={closeMenu}>About us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href={waLink('Hello Ultimate Platinum Cars, I would like to enquire about your vehicles.')} target="_blank" rel="noreferrer">Enquire now <ArrowUpRight size={15}/></a>
        </nav>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="eyebrow"><span /> THE ART OF THE DRIVE</div>
            <h1>Drive your<br/><em>standard.</em></h1>
            <p>Exceptional vehicles. Honest guidance. A buying experience built around you.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#inventory">Explore our collection <ArrowUpRight size={17}/></a>
              <a className="button button-outline" href={waLink('Hello, I would like to speak to your sales team.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Talk to our team</a>
            </div>
            <div className="hero-proof"><div className="proof-stars">★★★★★</div><span><b>4.9/5</b> customer rating · 538 reviews</span></div>
          </div>
          <div className="hero-caption"><span>01 / 03</span><span>CURATED. CONSIDERED. YOURS.</span></div>
        </section>

        <section className="trust-strip">
          <div><ShieldCheck/><span><b>Trusted service</b><small>Customer-first approach</small></span></div>
          <div><Award/><span><b>Quality selection</b><small>Vehicles worth owning</small></span></div>
          <div><Headphones/><span><b>Personal guidance</b><small>Support at every step</small></span></div>
          <div><CarFront/><span><b>Find your next car</b><small>Made simple with our team</small></span></div>
        </section>

        <section className="inventory section" id="inventory">
          <div className="section-heading">
            <div><div className="eyebrow dark"><span/> THE COLLECTION</div><h2>Find the one<br/><em>that moves you.</em></h2></div>
            <p>Explore a considered selection of premium vehicles. Your next chapter starts here.</p>
          </div>
          <div className="inventory-tools">
            <div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search make, model or year..." /></div>
            <div className="filter-tabs">
              {['All vehicles','SUV','Crossover'].map(item=><button key={item} className={category===item?'active':''} onClick={()=>setCategory(item)}>{item}</button>)}
            </div>
            <label className="sort-box"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option>Featured</option><option>Newest first</option><option>Name A–Z</option></select><ChevronDown size={14}/></label>
          </div>
          <div className="car-grid">
            {cars.map((car, index)=><article className="car-card" key={car.id}>
              <div className="car-image"><img src={car.image} alt={car.name} loading="lazy"/>{car.tag && <span className="car-tag">{car.tag}</span>}<span className="car-number">0{index+1}</span></div>
              <div className="car-info">
                <div className="car-year">{car.year} MODEL <span>·</span> {car.category.toUpperCase()}</div>
                <h3>{car.name}</h3>
                <div className="car-specs"><span><Gauge size={14}/>{car.mileage}</span><span><Fuel size={14}/>{car.fuel}</span><span><CalendarDays size={14}/>{car.transmission}</span></div>
                <div className="car-bottom"><b>{car.price}</b><a href={waLink(`Hello Ultimate Platinum Cars, I am interested in the ${car.year} ${car.name}. Please share more details.`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${car.name}`}><ArrowUpRight/></a></div>
              </div>
            </article>)}
          </div>
          {cars.length===0 && <div className="empty-state">No vehicles match that search. Try another model or category.</div>}
          <p className="inventory-note">* Vehicle details, images, prices and availability shown are sample placeholders for this website concept. Replace with the dealership's confirmed stock before publishing.</p>
          <div className="center"><a className="button button-dark" href={waLink('Hello Ultimate Platinum Cars, please share your full available vehicle inventory.')} target="_blank" rel="noreferrer">Request full inventory <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="about section" id="about">
          <div className="about-image"><img src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1400&q=85" alt="Premium car detail"/><div className="image-stamp"><b>UP</b><span>THE ULTIMATE<br/>DRIVING EXPERIENCE</span></div></div>
          <div className="about-copy">
            <div className="eyebrow"><span/> THE ULTIMATE DIFFERENCE</div>
            <h2>More than a car.<br/><em>A feeling.</em></h2>
            <p>At Ultimate Platinum Cars, finding your next vehicle should feel as good as driving it. Our team is here to help you explore your options and make a confident choice.</p>
            <div className="about-points"><div><Check/> A carefully presented vehicle collection</div><div><Check/> Helpful, personal customer service</div><div><Check/> A smooth path from enquiry to ownership</div></div>
            <a className="text-link" href={waLink('Hello Ultimate Platinum Cars, I would like to learn more about your dealership.')} target="_blank" rel="noreferrer">Get to know us <ArrowRight size={17}/></a>
          </div>
        </section>

        <section className="testimonial">
          <div className="eyebrow"><span/> CLIENT EXPERIENCES</div>
          <div className="quote-stars">★★★★★</div>
          <blockquote>“The service was excellent, and the entire process was smooth and stress-free.”</blockquote>
          <p>— Customer review · Ultimate Platinum Cars</p>
          <a href="https://www.google.com/maps/search/?api=1&query=Ultimate+Platinum+Cars+Ltd+Nairobi" target="_blank" rel="noreferrer">Read customer reviews <ArrowUpRight size={15}/></a>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-copy"><div className="eyebrow"><span/> YOUR NEXT MOVE</div><h2>Ready for a<br/><em>better drive?</em></h2><p>Tell us what you're looking for. Our team is ready to help you find the right vehicle.</p>
            <div className="contact-details"><a href="tel:0736464646"><Phone/>0736 464646</a><span><MapPin/>Muthithi Road, Nairobi, Kenya</span></div>
          </div>
          <div className="contact-card"><span className="contact-card-label">LET'S GET YOU MOVING</span><h3>Start a conversation.</h3><p>Speak directly with our team about availability, pricing and your next vehicle.</p><a className="button button-gold full" href={waLink('Hello Ultimate Platinum Cars, I would like to enquire about buying a vehicle.')} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat with us on WhatsApp <ArrowUpRight size={16}/></a><a className="call-link" href="tel:0736464646">Or call 0736 464646</a></div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand footer-brand"><span className="brand-mark">UP</span><span className="brand-name">ULTIMATE <b>PLATINUM</b><small>C A R S</small></span></a>
        <p>Exceptional vehicles. A better way to buy.</p>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Ultimate Platinum Cars Ltd. All rights reserved.</span><span>Nairobi, Kenya</span></div>
      </footer>
      <a className="floating-wa" href={waLink('Hello Ultimate Platinum Cars, I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
    </div>
  );
}

export default App;
