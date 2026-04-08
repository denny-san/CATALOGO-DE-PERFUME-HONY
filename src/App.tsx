import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, X, Phone } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

// --- Supabase Config ---
const SB_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = (SB_URL && SB_KEY) ? createClient(SB_URL, SB_KEY) : null;


// --- Data Initializer ---

const INITIAL_PRODUCTS = [
  {
    id: '1',
    name: "Oud Royal",
    price: "$285",
    type: "Oriental • Woody",
    description: "Una danza profunda de madera de oud centenaria y resinas sagradas que evocan la mística del desierto.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALbBA7VTB7eUsiNQLjTtK9JRI9VmvQm7Uz8nrJnnanu4SkzYtQ5VVFn43N7LjqnwNfepLY4o2Q28bNAkwNE7PJcuR2aTD60CgAXQjpLRFz4M2HX18GqslDi5CLSZ9xisRQfPJ70JQyIEKQvTAKIcpTlEOtn0NSmgf4BRy-023uV_FrE5i-5YLiBY63e50bcngpXhwdtceirXLTj7EQCq8MFUxPrCpFn1IyR6THU47U0w9tDXlpgoKCsZvSyf1Ion1lX1scAyRIsZM"
  },
  {
    id: '2',
    name: "Floral Nectar",
    price: "$210",
    type: "Floral • Sweet",
    description: "Un ramo etéreo de jazmín nocturno y miel silvestre, capturando la esencia de un jardín al amanecer.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAT82RIJ583LpS-B5ORqBuNSlsjc4F-LEkagigEB1vKRzUCw5pt1WJ5Zfg0VV-MgZVNPvSmkcKEkpnGLsPfFfKLj5UVbQJL56qpajYQHJ5ZmaCqbnfe439RG7staVqHBQZvUQZnFDlMr3voofXIDF7OfDj4qGeMyeYw-s9IQfYOnhK56NW9ChX0hsfo2qpmLYLb_-ca8NthfMkw1pkSCojpqI36s0y6gVYj6Z93S3T2VcEW4le_6q_VpUvQoXV3Ot_r8p9v-JxXAPQ"
  },
  {
    id: '3',
    name: "Ambre Noir",
    price: "$245",
    type: "Amber • Spicy",
    description: "Poderoso y envolvente. Una mezcla audaz de ámbar gris y especias exóticas para el alma nocturna.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNN81lHiMf2Jo2mw7GkjQqz35v95L3xsCLmL9Y21HBMHfY_gIYmE9yqMOsOgxaSbqI1DkFe0XEeza2Ai8SoBMH8sKbuLEX3qlYMtVlmSFh9ArQUHIJZoDlwlyPHaQhVE-zOutihss8TIctZDb7C690gexxfIiCBkZoaFQsfJdb5KytjRJcp2vEqm40plutBy6jJF1tQscahjaN3Xy-fTnyz-uXe1mXO6wgAqK8aq9LtkS_aqkpEEW0JzIQw9a16HXQsLGPJU5Dp_k"
  }
];

// --- Components ---

const Navbar = ({ isAdmin, setIsAdmin, isDark, toggleTheme }: any) => (
  <nav className={`fixed top-0 w-full z-50 transition-colors duration-500 flex justify-between items-center px-6 md:px-12 py-6 ${isDark ? 'bg-black/70 backdrop-blur-xl border-b border-white/5' : 'bg-white/70 backdrop-blur-xl border-b border-black/5'}`}>
    <div className="flex-1 hidden md:flex gap-8 items-center">
      {!isAdmin && (
        <a className={`font-serif tracking-widest uppercase text-xs border-b pb-1 transition-colors ${isDark ? 'text-white border-white/30' : 'text-primary border-primary/30'}`} href="#catalog">Collections</a>
      )}
      <button 
        onClick={toggleTheme}
        className={`ml-4 p-2 rounded-full transition-all ${isDark ? 'bg-white/10 text-white' : 'bg-black/5 text-black'}`}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
    </div>
    <div className={`text-xl sm:text-2xl font-serif tracking-[0.1em] sm:tracking-[0.2em] cursor-pointer ${isDark ? 'text-white' : 'text-primary'}`} onClick={() => setIsAdmin(false)}>L'ESSENCE</div>
    <div className="flex-1 flex justify-end items-center gap-3 sm:gap-6">
      <button 
        onClick={() => setIsAdmin(!isAdmin)}
        className={`font-serif tracking-widest uppercase text-[9px] sm:text-[10px] transition-colors border px-2 sm:px-3 py-1 rounded ${isDark ? 'text-white/70 border-white/20 hover:text-white' : 'text-outline border-outline/20 hover:text-primary'}`}
      >
        {isAdmin ? 'View Site' : 'Admin'}
      </button>
      {!isAdmin && (
        <button className={`${isDark ? 'text-white' : 'text-primary'} hover:scale-110 transition-transform`}>
          <ShoppingBag size={18} className="sm:w-[20px] sm:h-[20px]" />
        </button>
      )}
    </div>
  </nav>
);

const Hero = ({ isDark }: { isDark: boolean }) => (
  <section className={`relative h-screen flex items-center justify-center overflow-hidden transition-colors duration-500 ${isDark ? 'bg-black' : 'bg-[#fafafa]'}`}>
    <div className="absolute inset-0 z-0">
      <img
        alt="Luxurious Perfume Bottle"
        className={`w-full h-full object-cover transition-opacity duration-700 ${isDark ? 'opacity-40' : 'opacity-80 mix-blend-multiply'}`}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOgI-IzdVhxGY1UkR9PVtwPC5AD2DnIh18LrP6WLYFAQqCRu1lrW4Vn9M8IG9z9kFbp3dtGcND7tUJ-0eX_XgzaThODTWsPsdXVWgf8MZJJ43Rl1ZvbdhBEOEtrWFz6ndZqt7McFf0B1Jqz3QIIctwaFeyr2NBFVc-NlDZRUdDOoEY9QaAwJGuBAiIPYArf-voQRglysbFEeWJZYAEmJnC4ra6NINuhb7VQdQYh2zXsK3LgnifslfANlCFzdTChTSwAvCrERvAcsY"
      />
      <div className={`absolute inset-0 bg-gradient-to-t transition-colors duration-500 ${isDark ? 'from-black via-black/20 to-transparent' : 'from-white via-white/50 to-transparent'}`}></div>
    </div>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="relative z-10 text-center px-6 max-w-4xl"
    >
      <span className={`font-sans text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-4 sm:mb-6 block ${isDark ? 'text-white/50' : 'text-outline'}`}>Maison de Fragrance</span>
      <h1 className={`font-serif text-4xl sm:text-6xl md:text-8xl mb-6 sm:mb-8 leading-tight transition-colors ${isDark ? 'text-white' : 'text-black'}`}>La Esencia del Lujo</h1>
      <p className={`font-sans text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 sm:mb-12 leading-relaxed transition-colors ${isDark ? 'text-white/70' : 'text-outline'}`}>
        Descubre aromas que definen tu presencia. Una curaduría de notas raras y cristales tallados a mano.
      </p>
      <a
        className={`inline-block px-8 sm:px-12 py-4 sm:py-5 font-bold tracking-widest uppercase rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all text-xs sm:text-base ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}
        href="#catalog"
      >
        Ver Colección
      </a>
    </motion.div>
  </section>
);

const ProductCard = ({ name, price, type, description, image, isAdmin, onDelete, isDark }: any) => (
  <motion.div
    whileInView={{ opacity: 1, y: 0 }}
    initial={{ opacity: 0, y: 30 }}
    viewport={{ once: true }}
    className={`group flex flex-col relative p-4 m-2 rounded-3xl transition-all duration-500 border overflow-hidden ${isDark ? 'bg-white/5 border-white/10 backdrop-blur-md' : 'bg-white/40 border-black/5 backdrop-blur-md shadow-lg shadow-black/5'}`}
  >
    {isAdmin && (
      <button 
        onClick={onDelete}
        className="absolute top-4 right-4 z-10 p-2 bg-red-500 hover:bg-red-600 rounded-full text-white shadow-lg"
      >
        <X size={16} />
      </button>
    )}
    <div className={`aspect-[4/5] overflow-hidden rounded-2xl relative h-60 sm:h-72 ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
      <img
        alt={name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        src={image}
      />
    </div>
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-baseline">
        <h3 className={`font-serif text-2xl transition-colors ${isDark ? 'text-white' : 'text-black'}`}>{name}</h3>
        <span className={`font-sans font-bold ${isDark ? 'text-white/60' : 'text-outline'}`}>{price}</span>
      </div>
      <span className={`block font-sans text-[10px] uppercase tracking-widest ${isDark ? 'text-white/40' : 'text-[#999]'}`}>{type}</span>
      <p className={`font-sans text-sm leading-relaxed line-clamp-2 transition-colors ${isDark ? 'text-white/50' : 'text-outline'}`}>
        {description}
      </p>
      {!isAdmin && (
        <a
          className={`inline-flex items-center justify-center w-full py-4 rounded-xl font-sans text-xs uppercase tracking-widest transition-all shadow-lg active:scale-95 ${isDark ? 'bg-white text-black hover:bg-white/90' : 'bg-black text-white hover:bg-black/90'}`}
          href={`https://wa.me/18494353412?text=Hola! Estoy interesado en el perfume *${name}* (${price}). ¿Me podrías dar más información?`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Comprar por WhatsApp
        </a>
      )}
    </div>
  </motion.div>
);

const Catalog = ({ products, isDark }: { products: any[], isDark: boolean }) => (
  <section className={`py-32 px-6 md:px-12 transition-colors duration-500 ${isDark ? 'bg-black' : 'bg-[#fafafa]'}`} id="catalog">
    <div className="max-w-7xl mx-auto">
      <header className="mb-20 text-center">
        <h2 className={`font-serif text-4xl md:text-5xl mb-4 transition-colors ${isDark ? 'text-white' : 'text-black'}`}>The Collection</h2>
        <div className={`w-24 h-px mx-auto ${isDark ? 'bg-white/20' : 'bg-black/10'}`}></div>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p, idx) => (
          <div key={p.id}>
            <ProductCard {...p} isDark={isDark} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhatsAppButton = () => (
  <a
    href="https://wa.me/18494353412"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-transform shadow-[0_0_20px_rgba(37,211,102,0.4)]"
  >
    <Phone size={24} className="sm:w-[30px] sm:h-[30px]" fill="currentColor" />
  </a>
);

const Login = ({ onLogin, onCancel }: any) => {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (user === 'ALAN' && password === '1234') {
      onLogin();
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-surface/95 backdrop-blur-xl">
      <div className="bg-surface-container-high w-full max-w-sm rounded-2xl p-6 sm:p-8 border border-outline-variant/30 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl text-primary mb-2">Acceso Admin</h2>
          <p className="text-xs uppercase tracking-widest text-outline">L'Essence OLTATIVE</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            placeholder="Usuario"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            className="w-full bg-surface p-4 border border-outline-variant/30 rounded-lg outline-none text-on-surface"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface p-4 border border-outline-variant/30 rounded-lg outline-none text-on-surface"
          />
          {error && <p className="text-red-400 text-xs text-center">{error}</p>}
          <button type="submit" className="w-full py-4 bg-primary text-on-primary font-bold uppercase tracking-widest rounded-lg">Iniciar Sesión</button>
          <button type="button" onClick={onCancel} className="w-full py-4 text-outline uppercase tracking-widest text-xs">Cancelar</button>
        </form>
      </div>
    </div>
  );
};

const Dashboard = ({ products, onAdd, onDelete, onExit, isDark }: any) => {
  const [newProduct, setNewProduct] = useState({ name: '', price: '', type: '', description: '', image: '' });

  const handleImageChange = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewProduct({ ...newProduct, image: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) return;
    onAdd({ ...newProduct, id: Date.now().toString() });
    setNewProduct({ name: '', price: '', type: '', description: '', image: '' });
  };

  return (
    <div className={`min-h-screen pt-32 pb-20 px-6 md:px-12 transition-colors ${isDark ? 'bg-black text-white' : 'bg-surface text-on-surface'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="font-serif text-4xl text-primary">Dashboard</h2>
          <button onClick={onExit} className={`px-6 py-2 border uppercase tracking-widest text-xs ${isDark ? 'border-primary/50 text-primary' : 'border-primary/30 text-primary'}`}>Cerrar Sesión</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className={`p-8 rounded-2xl border h-fit sticky top-32 ${isDark ? 'bg-white/5 border-white/10' : 'bg-surface-container-high border-outline-variant/30'}`}>
            <h3 className="font-serif text-xl mb-6">Nuevo Producto</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" placeholder="Nombre" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className={`w-full p-4 rounded-xl outline-none border transition-all ${isDark ? 'bg-white/5 border-white/10 focus:border-white/30' : 'bg-surface border-outline-variant/30 focus:border-primary/30'}`} />
              <input type="text" placeholder="Precio" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className={`w-full p-4 rounded-xl outline-none border transition-all ${isDark ? 'bg-white/5 border-white/10 focus:border-white/30' : 'bg-surface border-outline-variant/30 focus:border-primary/30'}`} />
              <input type="text" placeholder="Tipo" value={newProduct.type} onChange={(e) => setNewProduct({ ...newProduct, type: e.target.value })} className={`w-full p-4 rounded-xl outline-none border transition-all ${isDark ? 'bg-white/5 border-white/10 focus:border-white/30' : 'bg-surface border-outline-variant/30 focus:border-primary/30'}`} />
              <textarea placeholder="Descripción" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className={`w-full p-4 rounded-xl outline-none border h-24 transition-all resize-none ${isDark ? 'bg-white/5 border-white/10 focus:border-white/30' : 'bg-surface border-outline-variant/30 focus:border-primary/30'}`} />
              
              <div className="space-y-2">
                <label className={`text-[10px] uppercase tracking-[0.2em] font-bold ${isDark ? 'text-white/40' : 'text-outline'}`}>Imagen del Producto</label>
                <div className={`relative group border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-12 transition-all cursor-pointer min-h-[250px] ${isDark ? 'border-white/10 hover:border-white/30 hover:bg-white/5' : 'border-black/10 hover:border-primary/30 hover:bg-primary/5'}`}>
                  {newProduct.image ? (
                    <div className="relative w-full aspect-square overflow-hidden rounded-xl">
                      <img src={newProduct.image} className="w-full h-full object-cover" alt="Preview" />
                      <button 
                        type="button" 
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setNewProduct({ ...newProduct, image: '' }); }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${isDark ? 'bg-white/10' : 'bg-black/5'}`}>
                        <span className="text-4xl font-light text-primary">+</span>
                      </div>
                      <span className="text-sm font-sans font-bold tracking-wider text-center uppercase">Subir Foto del Producto</span>
                      <p className="text-[10px] text-outline mt-2 text-center">Click o arrastra para seleccionar</p>
                    </>
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageChange} 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                  />
                </div>
              </div>

              <button type="submit" className="w-full py-5 bg-primary text-on-primary font-bold uppercase tracking-widest rounded-xl shadow-xl active:scale-[0.98] transition-all text-sm">
                Guardar Producto
              </button>
            </form>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {products.map((p: any) => <ProductCard key={p.id} {...p} isAdmin={true} onDelete={() => onDelete(p.id)} isDark={isDark} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [products, setProducts] = useState<any[]>(INITIAL_PRODUCTS);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Sync Logic (Supabase Cloud vs Local Server)
  const syncProducts = async () => {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data && data.length > 0) return setProducts(data);
      } catch (e) { console.log('Supabase sync error:', e); }
    }
    
    // Fallback to Local Server
    try {
      const res = await fetch('http://localhost:3001/api/products');
      const data = await res.json();
      if (data && data.length > 0) setProducts(data);
    } catch (err) {
      const saved = localStorage.getItem('esscence_products');
      if (saved) setProducts(JSON.parse(saved));
    }
  };

  useEffect(() => { syncProducts(); }, []);

  const saveToCloud = async (newProducts: any[]) => {
    localStorage.setItem('esscence_products', JSON.stringify(newProducts));
    
    if (supabase) {
      try {
        // Upsert all or just update (Supabase logic)
        await supabase.from('products').upsert(newProducts, { onConflict: 'id' });
      } catch (e) { console.error('Cloud sync failed:', e); }
    }

    // Local Server sync
    fetch('http://localhost:3001/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProducts)
    }).catch(err => console.log('Local Server offline. Sync only local.'));
  };

  const handleAddProduct = (p: any) => {
    const updated = [...products, p];
    setProducts(updated);
    saveToCloud(updated);
  };

  const handleDeleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    saveToCloud(updated);
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        isAdmin={isAdminMode && isLoggedIn} 
        setIsAdmin={() => setIsAdminMode(true)} 
        isDark={isDark} 
        toggleTheme={() => setIsDark(!isDark)} 
      />
      
      {isAdminMode && !isLoggedIn && <Login onLogin={() => setIsLoggedIn(true)} onCancel={() => setIsAdminMode(false)} />}
      
      {isAdminMode && isLoggedIn ? (
        <Dashboard products={products} onAdd={handleAddProduct} onDelete={handleDeleteProduct} onExit={() => { setIsLoggedIn(false); setIsAdminMode(false); }} isDark={isDark} />
      ) : (
        <>
          <Hero isDark={isDark} />
          <Catalog products={products} isDark={isDark} />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
}
