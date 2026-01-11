import React, { useState, createContext, useContext, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';

const RentalContext = createContext();

const RentalProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('ski_rental_final_v9');
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, name: 'Burton Custom 158', type: '🏂 Snowboard', size: '158cm', status: 'available' },
      { id: 2, name: 'Atomic Redster S9', type: '⛷️ Lyže', size: '165cm', status: 'available' },
      { id: 3, name: 'Salomon S/Max 10', type: '⛷️ Lyže', size: '170cm', status: 'available' },
      { id: 4, name: 'Nitro Team Expo', type: '🏂 Snowboard', size: '160cm', status: 'available' },
      { id: 5, name: 'Smith Maze Helmet', type: '🪖 Helma', size: 'L', status: 'available' },
      { id: 6, name: 'Rossignol Hero Elite', type: '⛷️ Lyže', size: '167cm', status: 'available' },
      { id: 7, name: 'Oakley Flight Deck', type: '🥽 Brýle', size: 'UNI', status: 'available' },
      { id: 8, name: 'K2 Mindbender 90C', type: '⛷️ Lyže', size: '172cm', status: 'available' },
      { id: 9, name: 'Ride Algorythm', type: '🏂 Snowboard', size: '157cm', status: 'available' },
      { id: 10, name: 'Union Force Bindings', type: '🖇️ Vázání', size: 'L', status: 'available' },
      { id: 11, name: 'Reusch Race-Tec', type: '🧤 Rukavice', size: '9', status: 'available' },
      { id: 12, name: 'Leki Trigger S Poles', type: '🪄 Hole', size: '125cm', status: 'available' },
      { id: 13, name: 'Burton Photon BOA', type: '🥾 Boty SNB', size: '43', status: 'available' },
      { id: 14, name: 'Nordica Speedmachine', type: '🎿 Lyžáky', size: '44', status: 'available' },
      { id: 15, name: 'Giro Range MIPS', type: '🪖 Helma', size: 'M', status: 'available' },
      { id: 16, name: 'Scott Strapless', type: '🪄 Hole', size: '130cm', status: 'available' },
      { id: 17, name: 'Dalbello Panterra', type: '🎿 Lyžáky', size: '42', status: 'available' },
      { id: 18, name: 'Marker Griffon 13', type: '🖇️ Vázání', size: 'UNI', status: 'available' },
      { id: 19, name: 'Roxy Jetty Gloves', type: '🧤 Rukavice', size: 'S', status: 'available' },
      { id: 20, name: 'DC Judge SNB Boots', type: '🥾 Boty SNB', size: '45', status: 'available' },
      { id: 21, name: 'Jones Frontier 159', type: '🏂 Snowboard', size: '159cm', status: 'rented' },
      { id: 22, name: 'Fisher RC4 Worldcup', type: '⛷️ Lyže', size: '165cm', status: 'rented' },
      { id: 23, name: 'K2 Maysis Boots', type: '🥾 Boty SNB', size: '42.5', status: 'rented' },
      { id: 24, name: 'Anon M4 Goggles', type: '🥽 Brýle', size: 'UNI', status: 'rented' },
      { id: 25, name: 'Smith Vantage', type: '🪖 Helma', size: 'M', status: 'rented' },
      { id: 26, name: 'Burton Cartel', type: '🖇️ Vázání', size: 'M', status: 'rented' },
      { id: 27, name: 'Atomic Hawx Prime', type: '🎿 Lyžáky', size: '41', status: 'rented' },
      { id: 28, name: 'Lange RS 130', type: '🎿 Lyžáky', size: '43', status: 'rented' },
      { id: 29, name: 'Vans Hi-Standard', type: '🥾 Boty SNB', size: '40', status: 'rented' },
      { id: 30, name: 'Oakley Mod5', type: '🪖 Helma', size: 'XL', status: 'rented' },
      { id: 31, name: 'Dynastar M-Free', type: '⛷️ Lyže', size: '182cm', status: 'service' },
      { id: 32, name: 'Elan Ripstick 96', type: '⛷️ Lyže', size: '174cm', status: 'service' },
      { id: 33, name: 'Bataleon Evil Twin', type: '🏂 Snowboard', size: '154cm', status: 'service' },
      { id: 34, name: 'Yes. Typo 158', type: '🏂 Snowboard', size: '158cm', status: 'service' },
      { id: 35, name: 'Scott Riot Poles', type: '🪄 Hole', size: '125cm', status: 'service' },
      { id: 36, name: 'K2 Disruption', type: '⛷️ Lyže', size: '168cm', status: 'service' },
      { id: 37, name: 'Atomic Bent Chetler', type: '⛷️ Lyže', size: '184cm', status: 'service' },
      { id: 38, name: 'Salomon Guardian', type: '🖇️ Vázání', size: 'L', status: 'service' },
      { id: 39, name: 'Hestra Fall Line', type: '🧤 Rukavice', size: '10', status: 'service' },
      { id: 40, name: 'Bern Watts Helmet', type: '🪖 Helma', size: 'M', status: 'service' },
      { id: 41, name: 'ThirtyTwo Lashed', type: '🥾 Boty SNB', size: '44', status: 'service' },
      { id: 42, name: 'Nitro Select TLS', type: '🥾 Boty SNB', size: '43', status: 'service' },
      { id: 43, name: 'Giro Orbit MIPS', type: '🪖 Helma', size: 'L', status: 'service' },
      { id: 44, name: 'Smith I/O Mag', type: '🥽 Brýle', size: 'UNI', status: 'service' },
      { id: 45, name: 'Level World Cup', type: '🧤 Rukavice', size: '8.5', status: 'service' },
      { id: 46, name: 'Rossignol Soul 7', type: '⛷️ Lyže', size: '180cm', status: 'service' },
      { id: 47, name: 'Komperdell Nationalteam', type: '🪄 Hole', size: '120cm', status: 'service' },
      { id: 48, name: 'Burton Mission', type: '🖇️ Vázání', size: 'L', status: 'service' },
      { id: 49, name: 'Atomic Hawx Ultra', type: '🎿 Lyžáky', size: '42', status: 'service' },
      { id: 50, name: 'Völkl Racetiger', type: '⛷️ Lyže', size: '160cm', status: 'service' }
    ];
  });

  useEffect(() => { localStorage.setItem('ski_rental_final_v9', JSON.stringify(items)); }, [items]);
  const updateStatus = (id, newStatus) => setItems(items.map(i => i.id === id ? { ...i, status: newStatus } : i));
  const addItem = (name, type, size) => setItems([...items, { id: Date.now(), name, type, size, status: 'available' }]);
  const deleteItem = (id) => setItems(items.filter(i => i.id !== id));

  return (
    <RentalContext.Provider value={{ items, updateStatus, addItem, deleteItem }}>
      {children}
    </RentalContext.Provider>
  );
};

const Dashboard = () => {
  const { items } = useContext(RentalContext);
  return (
    <div className="fade-in glass-card">
      <h1>🏔️ Přehled vybavení</h1>
      <div className="stats-grid">
        <div className="stat-box" style={{ borderTopColor: 'var(--accent)' }}><span className="stat-label">Volno</span><span className="stat-value">{items.filter(i => i.status === 'available').length}</span></div>
        <div className="stat-box" style={{ borderTopColor: 'var(--success)' }}><span className="stat-label">Vypůjčeno</span><span className="stat-value">{items.filter(i => i.status === 'rented').length}</span></div>
        <div className="stat-box" style={{ borderTopColor: 'var(--warning)' }}><span className="stat-label">Servis</span><span className="stat-value">{items.filter(i => i.status === 'service').length}</span></div>
      </div>
    </div>
  );
};

const InventoryList = () => {
  const { items, updateStatus, deleteItem } = useContext(RentalContext);
  const colors = { available: 'var(--accent)', rented: 'var(--success)', service: 'var(--warning)' };
  return (
    <div className="fade-in glass-card">
      <h1>📦 Evidence skladu</h1>
      <div className="inventory-scroll">
        {items.map(item => (
          <div key={item.id} style={{background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '20px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `6px solid ${colors[item.status]}`}}>
            <div><small style={{color: 'var(--text-dim)'}}>{item.type} | {item.size}</small><strong style={{display: 'block', fontSize: '1.2rem'}}>{item.name}</strong></div>
            <div style={{display: 'flex', gap: '10px'}}>
              <button onClick={() => updateStatus(item.id, 'rented')} style={{background: 'var(--success)'}}>PŮJČIT</button>
              <button onClick={() => updateStatus(item.id, 'service')} style={{background: 'var(--warning)'}}>SERVIS</button>
              <button onClick={() => deleteItem(item.id)} style={{background: 'var(--danger)', color: 'white', padding: '10px 15px'}}>×</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AddItem = () => {
  const [name, setName] = useState('');
  const [type, setType] = useState('⛷️ Lyže');
  const [size, setSize] = useState('');
  const { addItem } = useContext(RentalContext);
  const nav = useNavigate();

  const handleSave = () => {
    // Implementace validace vstupů pro splnění zadání
    if (name.trim().length < 3) {
      alert("Chyba: Název modelu musí mít alespoň 3 znaky!");
      return;
    }
    if (!size.trim()) {
      alert("Chyba: Vyplňte prosím velikost!");
      return;
    }
    
    addItem(name, type, size);
    nav('/inventory');
  };

  return (
    <div className="fade-in glass-card">
      <h1>🆕 Příjem nového zboží</h1>
      <div style={{display: 'grid', gap: '20px'}}>
        <input 
          type="text" 
          placeholder="Model vybavení (min. 3 znaky)" 
          value={name}
          onChange={e => setName(e.target.value)} 
        />
        <div style={{display: 'flex', gap: '20px'}}>
          <select value={type} onChange={e => setType(e.target.value)} style={{flex: 2}}>
            <option>⛷️ Lyže</option>
            <option>🏂 Snowboard</option>
            <option>🎿 Lyžáky</option>
            <option>🥾 Boty SNB</option>
            <option>🖇️ Vázání</option>
            <option>🪖 Helma</option>
            <option>🧤 Rukavice</option>
            <option>🥽 Brýle</option>
            <option>🪄 Hole</option>
          </select>
          <input 
            type="text" 
            placeholder="Velikost" 
            style={{flex: 1}} 
            value={size}
            onChange={e => setSize(e.target.value)} 
          />
        </div>
        <button onClick={handleSave}>ULOŽIT DO DATABÁZE</button>
      </div>
    </div>
  );
};

const Stats = () => {
  const { items } = useContext(RentalContext);
  const total = items.length;
  const rented = items.filter(i => i.status === 'rented').length;
  const utilization = Math.round((rented / total) * 100);
  return (
    <div className="fade-in glass-card">
      <h1>📊 Analýza vytížení</h1>
      <div className="stat-box" style={{borderTopColor: 'var(--later)'}}>
        <span className="stat-label">Využití kapacity</span>
        <span className="stat-value">{utilization} %</span>
        <div style={{width: '100%', background: '#050a14', height: '25px', borderRadius: '15px', marginTop: '20px', overflow: 'hidden'}}><div style={{width: `${utilization}%`, background: 'var(--accent)', height: '100%', transition: '1s'}}></div></div>
      </div>
    </div>
  );
};

const Profile = () => (
  <div className="fade-in glass-card">
    <div style={{textAlign: 'center', marginBottom: '30px'}}><div style={{fontSize: '5rem'}}>🏠</div><h1>Půjčovna Medvědín</h1><p style={{color: 'var(--accent)', fontSize: '1.2rem'}}>Špindlerův Mlýn, Krkonoše</p></div>
    <p>Vítejte v administračním rozhraní naší rodinné půjčovny. Tento systém spravuje <strong>Filip</strong>. Aktuálně obsluhujeme hlavní sezónu 2026. Naše vybavení pravidelně voskujeme a brousíme, abyste si jízdu na sjezdovce užili na maximum.</p>
    <div className="stats-grid"><div className="stat-box"><span className="stat-label">Odpovědný vedoucí</span><span className="stat-value" style={{fontSize: '1.5rem'}}>Filip Šaroun</span></div><div className="stat-box" style={{borderTopColor: 'var(--success)'}}><span className="stat-label">Lokalita</span><span className="stat-value" style={{fontSize: '1.5rem'}}>Budova A</span></div></div>
  </div>
);

export default function App() {
  return (
    <RentalProvider>
      <BrowserRouter>
        <nav>
          <Link to="/">🏠 NÁSTĚNKA</Link>
          <Link to="/inventory">📦 SKLAD</Link>
          <Link to="/add">➕ NOVÝ KUS</Link>
          <Link to="/stats">📊 STATISTIKY</Link>
          <Link to="/profile">👤 SPRÁVA</Link>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inventory" element={<InventoryList />} />
            <Route path="/add" element={<AddItem />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </BrowserRouter>
    </RentalProvider>
  );
}