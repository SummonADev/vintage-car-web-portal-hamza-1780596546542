import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { MANUFACTURERS, BODY_STYLES, EXTERIOR_COLORS, INTERIOR_COLORS, CONDITIONS, TRANSMISSIONS, DRIVETRAINS, FUEL_TYPES, FEATURES, generateYears } from '@/lib/constants';
import type { CarListing } from '@/types';

export default function SellCarPage() {
  const { user, isAuthenticated } = useAuth();
  const { addCar } = useData();
  const navigate = useNavigate();
  const years = generateYears();

  const [form, setForm] = useState({
    title: '', manufacturer: '', model: '', year: 1970, price: 0, mileage: 0,
    exteriorColor: '', interiorColor: '', transmission: 'Manual' as const,
    drivetrain: 'RWD' as const, fuelType: 'Gasoline' as const,
    engineSize: '', horsepower: 0, bodyStyle: '', doors: 2, vin: '',
    condition: 'Good' as const, description: '', features: [] as string[],
    location: '', phone: '', email: '',
  });

  if (!isAuthenticated) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl mb-4">Please log in to list a car</h2>
        <button onClick={() => navigate('/login')} className="vintage-btn">Go to Login</button>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: ['price', 'mileage', 'year', 'horsepower', 'doors'].includes(name) ? Number(value) : value }));
  };

  const toggleFeature = (feature: string) => {
    setForm(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const car: CarListing = {
      ...form,
      id: crypto.randomUUID(),
      sellerId: user!.id,
      sellerName: user!.username,
      imageUrl: '',
      createdAt: Date.now(),
    };
    addCar(car);
    navigate(`/car/${car.id}`);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">List Your Classic Car</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
        <div>
          <label className="block font-bold mb-1">Title</label>
          <input className="vintage-input" name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-bold mb-1">Manufacturer</label>
            <select className="vintage-input" name="manufacturer" value={form.manufacturer} onChange={handleChange} required>
              <option value="">Select...</option>
              {MANUFACTURERS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">Model</label>
            <input className="vintage-input" name="model" value={form.model} onChange={handleChange} required />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block font-bold mb-1">Year</label>
            <select className="vintage-input" name="year" value={form.year} onChange={handleChange}>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">Price ($)</label>
            <input className="vintage-input" name="price" type="number" min="0" value={form.price} onChange={handleChange} required />
          </div>
          <div>
            <label className="block font-bold mb-1">Mileage</label>
            <input className="vintage-input" name="mileage" type="number" min="0" value={form.mileage} onChange={handleChange} required />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-bold mb-1">Exterior Color</label>
            <select className="vintage-input" name="exteriorColor" value={form.exteriorColor} onChange={handleChange}>
              <option value="">Select...</option>
              {EXTERIOR_COLORS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">Interior Color</label>
            <select className="vintage-input" name="interiorColor" value={form.interiorColor} onChange={handleChange}>
              <option value="">Select...</option>
              {INTERIOR_COLORS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-bold mb-1">Transmission</label>
            <select className="vintage-input" name="transmission" value={form.transmission} onChange={handleChange}>
              {TRANSMISSIONS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">Drivetrain</label>
            <select className="vintage-input" name="drivetrain" value={form.drivetrain} onChange={handleChange}>
              {DRIVETRAINS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-bold mb-1">Fuel Type</label>
            <select className="vintage-input" name="fuelType" value={form.fuelType} onChange={handleChange}>
              {FUEL_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">Body Style</label>
            <select className="vintage-input" name="bodyStyle" value={form.bodyStyle} onChange={handleChange}>
              <option value="">Select...</option>
              {BODY_STYLES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block font-bold mb-1">Engine Size</label>
            <input className="vintage-input" name="engineSize" value={form.engineSize} onChange={handleChange} />
          </div>
          <div>
            <label className="block font-bold mb-1">Horsepower</label>
            <input className="vintage-input" name="horsepower" type="number" min="0" value={form.horsepower} onChange={handleChange} />
          </div>
          <div>
            <label className="block font-bold mb-1">Doors</label>
            <input className="vintage-input" name="doors" type="number" min="1" max="6" value={form.doors} onChange={handleChange} />
          </div>
        </div>
        <div>
          <label className="block font-bold mb-1">VIN</label>
          <input className="vintage-input" name="vin" value={form.vin} onChange={handleChange} />
        </div>
        <div>
          <label className="block font-bold mb-1">Condition</label>
          <select className="vintage-input" name="condition" value={form.condition} onChange={handleChange}>
            {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-bold mb-1">Description</label>
          <textarea className="vintage-input" name="description" rows={5} value={form.description} onChange={handleChange} required />
        </div>
        <div>
          <label className="block font-bold mb-2">Features</label>
          <div className="flex flex-wrap gap-2">
            {FEATURES.map(f => (
              <button type="button" key={f} onClick={() => toggleFeature(f)} className="px-3 py-1 rounded-full text-sm border" style={{ background: form.features.includes(f) ? '#1a1a2e' : 'white', color: form.features.includes(f) ? '#d4af37' : '#1a1a2e', borderColor: '#1a1a2e' }}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block font-bold mb-1">Location</label>
            <input className="vintage-input" name="location" value={form.location} onChange={handleChange} required />
          </div>
          <div>
            <label className="block font-bold mb-1">Phone</label>
            <input className="vintage-input" name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div>
            <label className="block font-bold mb-1">Email</label>
            <input className="vintage-input" name="email" type="email" value={form.email} onChange={handleChange} />
          </div>
        </div>
        <button type="submit" className="vintage-btn w-full text-center">List My Car</button>
      </form>
    </div>
  );
}
