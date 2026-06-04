import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { MANUFACTURERS, generateYears } from '@/lib/constants';
import type { Auction } from '@/types';

export default function CreateAuctionPage() {
  const { user, isAuthenticated } = useAuth();
  const { addAuction } = useData();
  const navigate = useNavigate();
  const years = generateYears();

  const [form, setForm] = useState({
    title: '', manufacturer: '', model: '', year: 1970,
    description: '', reservePrice: 0, startingBid: 0, durationHours: 24,
  });

  if (!isAuthenticated) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl mb-4">Please log in to create an auction</h2>
        <button onClick={() => navigate('/login')} className="vintage-btn">Go to Login</button>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: ['reservePrice', 'startingBid', 'year', 'durationHours'].includes(name) ? Number(value) : value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    const auction: Auction = {
      id: crypto.randomUUID(),
      carId: '',
      sellerId: user!.id,
      sellerName: user!.username,
      title: form.title,
      description: form.description,
      reservePrice: form.reservePrice,
      startingBid: form.startingBid,
      currentBid: form.startingBid,
      highestBidderId: '',
      highestBidderName: '',
      bids: [],
      durationHours: form.durationHours,
      startTime: now,
      endTime: now + form.durationHours * 3600000,
      status: 'active',
      imageUrl: '',
      manufacturer: form.manufacturer,
      model: form.model,
      year: form.year,
    };
    addAuction(auction);
    navigate(`/auction/${auction.id}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create Auction</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
        <div>
          <label className="block font-bold mb-1">Auction Title</label>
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
            <label className="block font-bold mb-1">Starting Bid ($)</label>
            <input className="vintage-input" name="startingBid" type="number" min="0" value={form.startingBid} onChange={handleChange} required />
          </div>
          <div>
            <label className="block font-bold mb-1">Reserve Price ($)</label>
            <input className="vintage-input" name="reservePrice" type="number" min="0" value={form.reservePrice} onChange={handleChange} required />
          </div>
        </div>
        <div>
          <label className="block font-bold mb-1">Duration (hours)</label>
          <select className="vintage-input" name="durationHours" value={form.durationHours} onChange={handleChange}>
            <option value={12}>12 hours</option>
            <option value={24}>24 hours</option>
            <option value={48}>48 hours</option>
            <option value={72}>72 hours</option>
            <option value={96}>96 hours</option>
            <option value={168}>7 days</option>
          </select>
        </div>
        <div>
          <label className="block font-bold mb-1">Description</label>
          <textarea className="vintage-input" name="description" rows={5} value={form.description} onChange={handleChange} required />
        </div>
        <button type="submit" className="vintage-btn w-full text-center">Create Auction</button>
      </form>
    </div>
  );
}
