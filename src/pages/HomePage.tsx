import { Link } from 'react-router-dom';
import { useData } from '@/context/DataContext';
import { formatCurrency } from '@/lib/utils';
import { getCarPlaceholderColor } from '@/lib/utils';

export default function HomePage() {
  const { cars, auctions } = useData();
  const featuredCars = cars.slice(0, 3);
  const activeAuctions = auctions.filter(a => a.status === 'active').slice(0, 3);

  return (
    <div>
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4" style={{ color: '#1a1a2e' }}>Welcome to the Vintage &amp; Classic Car Portal</h1>
        <p className="text-lg mb-6" style={{ color: '#555' }}>Discover, buy, sell, and auction timeless automobiles</p>
        <div className="flex justify-center gap-4">
          <Link to="/browse" className="vintage-btn">Browse Cars</Link>
          <Link to="/auctions" className="vintage-btn-secondary">View Auctions</Link>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Featured Listings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCars.map(car => (
            <Link key={car.id} to={`/car/${car.id}`} className="block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow" style={{ textDecoration: 'none', color: 'inherit', background: 'white' }}>
              <div style={{ height: 200, background: getCarPlaceholderColor(car.manufacturer), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.25rem', fontWeight: 'bold' }}>
                {car.year} {car.manufacturer}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{car.title}</h3>
                <p style={{ color: '#d4af37', fontWeight: 'bold', fontSize: '1.25rem' }}>{formatCurrency(car.price)}</p>
                <p className="text-sm" style={{ color: '#777' }}>{car.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Active Auctions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeAuctions.map(auction => (
            <Link key={auction.id} to={`/auction/${auction.id}`} className="block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow" style={{ textDecoration: 'none', color: 'inherit', background: 'white' }}>
              <div style={{ height: 200, background: getCarPlaceholderColor(auction.manufacturer), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.25rem', fontWeight: 'bold' }}>
                {auction.year} {auction.manufacturer}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{auction.title}</h3>
                <p style={{ color: '#800020', fontWeight: 'bold', fontSize: '1.25rem' }}>Current Bid: {formatCurrency(auction.currentBid)}</p>
                <p className="text-sm" style={{ color: '#777' }}>{auction.bids.length} bids</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
