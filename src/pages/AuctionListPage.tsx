import { Link } from 'react-router-dom';
import { useData } from '@/context/DataContext';
import { formatCurrency } from '@/lib/utils';
import { getCarPlaceholderColor } from '@/lib/utils';
import { useCountdown } from '@/hooks/useCountdown';

function AuctionCard({ auction }: { auction: import('@/types').Auction }) {
  const { hours, minutes, seconds, expired } = useCountdown(auction.endTime);
  return (
    <Link to={`/auction/${auction.id}`} className="block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow" style={{ textDecoration: 'none', color: 'inherit', background: 'white' }}>
      <div style={{ height: 180, background: getCarPlaceholderColor(auction.manufacturer), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.1rem', fontWeight: 'bold' }}>
        {auction.year} {auction.manufacturer}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{auction.title}</h3>
        <p style={{ color: '#800020', fontWeight: 'bold', fontSize: '1.2rem' }}>Current Bid: {formatCurrency(auction.currentBid)}</p>
        <p className="text-sm" style={{ color: '#777' }}>{auction.bids.length} bids</p>
        {auction.status === 'active' && !expired ? (
          <p className="text-sm mt-1" style={{ color: '#d4af37', fontWeight: 'bold' }}>{hours}h {minutes}m {seconds}s remaining</p>
        ) : (
          <p className="text-sm mt-1" style={{ color: '#999', fontStyle: 'italic' }}>{auction.status === 'sold' ? 'Sold' : auction.status === 'reserve_not_met' ? 'Reserve Not Met' : 'Ended'}</p>
        )}
      </div>
    </Link>
  );
}

export default function AuctionListPage() {
  const { auctions } = useData();
  const active = auctions.filter(a => a.status === 'active');
  const ended = auctions.filter(a => a.status !== 'active');

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Auctions</h1>
        <Link to="/create-auction" className="vintage-btn">Create Auction</Link>
      </div>
      {active.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4">Active Auctions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {active.map(a => <AuctionCard key={a.id} auction={a} />)}
          </div>
        </>
      )}
      {ended.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4">Past Auctions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ended.map(a => <AuctionCard key={a.id} auction={a} />)}
          </div>
        </>
      )}
    </div>
  );
}
