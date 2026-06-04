import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { formatCurrency, formatNumber, getCarPlaceholderColor } from '@/lib/utils';

export default function MyListingsPage() {
  const { user, isAuthenticated } = useAuth();
  const { cars, auctions } = useData();

  if (!isAuthenticated || !user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl mb-4">Please log in to view your listings</h2>
        <Link to="/login" className="vintage-btn">Go to Login</Link>
      </div>
    );
  }

  const myCars = cars.filter(c => c.sellerId === user.id);
  const myAuctions = auctions.filter(a => a.sellerId === user.id);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Listings</h1>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">My Cars ({myCars.length})</h2>
        {myCars.length === 0 ? (
          <div className="text-center py-10" style={{ color: '#777' }}>
            <p className="mb-4">You haven't listed any cars yet.</p>
            <Link to="/sell" className="vintage-btn">List a Car</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {myCars.map(car => (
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
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">My Auctions ({myAuctions.length})</h2>
        {myAuctions.length === 0 ? (
          <div className="text-center py-10" style={{ color: '#777' }}>
            <p className="mb-4">You haven't created any auctions yet.</p>
            <Link to="/create-auction" className="vintage-btn">Create an Auction</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {myAuctions.map(auction => (
              <Link key={auction.id} to={`/auction/${auction.id}`} className="block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow" style={{ textDecoration: 'none', color: 'inherit', background: 'white' }}>
                <div style={{ height: 180, background: getCarPlaceholderColor(auction.manufacturer), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.1rem', fontWeight: 'bold' }}>
                  {auction.year} {auction.manufacturer}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{auction.title}</h3>
                  <p style={{ color: '#800020', fontWeight: 'bold', fontSize: '1.2rem' }}>Current Bid: {formatCurrency(auction.currentBid)}</p>
                  <p className="text-sm" style={{ color: '#777' }}>{auction.bids.length} bids · Status: {auction.status}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
