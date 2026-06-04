import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '@/context/DataContext';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { getCarPlaceholderColor } from '@/lib/utils';
import { MANUFACTURERS, BODY_STYLES, CONDITIONS } from '@/lib/constants';

export default function BrowsePage() {
  const { cars } = useData();
  const [search, setSearch] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [condition, setCondition] = useState('');
  const [bodyStyle, setBodyStyle] = useState('');

  const filtered = cars.filter(car => {
    if (search && !car.title.toLowerCase().includes(search.toLowerCase()) && !car.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (manufacturer && car.manufacturer !== manufacturer) return false;
    if (condition && car.condition !== condition) return false;
    if (bodyStyle && car.bodyStyle !== bodyStyle) return false;
    return true;
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Browse Classic Cars</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <input className="vintage-input" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="vintage-input" value={manufacturer} onChange={e => setManufacturer(e.target.value)}>
          <option value="">All Manufacturers</option>
          {MANUFACTURERS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select className="vintage-input" value={condition} onChange={e => setCondition(e.target.value)}>
          <option value="">All Conditions</option>
          {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="vintage-input" value={bodyStyle} onChange={e => setBodyStyle(e.target.value)}>
          <option value="">All Body Styles</option>
          {BODY_STYLES.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>
      <p className="mb-4" style={{ color: '#777' }}>{filtered.length} car(s) found</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map(car => (
          <Link key={car.id} to={`/car/${car.id}`} className="block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow" style={{ textDecoration: 'none', color: 'inherit', background: 'white' }}>
            <div style={{ height: 180, background: getCarPlaceholderColor(car.manufacturer), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.1rem', fontWeight: 'bold' }}>
              {car.year} {car.manufacturer}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1">{car.title}</h3>
              <p style={{ color: '#d4af37', fontWeight: 'bold', fontSize: '1.2rem' }}>{formatCurrency(car.price)}</p>
              <p className="text-sm" style={{ color: '#777' }}>{formatNumber(car.mileage)} miles · {car.condition} · {car.location}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
