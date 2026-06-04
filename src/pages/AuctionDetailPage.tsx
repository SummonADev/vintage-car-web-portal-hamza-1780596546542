import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { formatCurrency, formatDate, getCarPlaceholderColor } from '@/lib/utils';
import { useCountdown } from '@/hooks/useCountdown';
import type { Bid } from '@/types';

export default function AuctionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getAuctionById, placeBid } = useData();
  const { user, isAuthenticated } = useAuth();
  const auction = getAuctionById(id || '');
  const countdown = useCountdown(auction?.endTime || 0);
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!auction) return <div className="text-center py-20"><h2 className="text-2xl">Auction not found</h2><Link to="/auctions" className="vintage-btn mt-4 inline-block">Back to Auctions</Link></div>;

  const handleBid = () => {
    setError('');
    setSuccess('');
    if (!isAuthenticated) { setError('Please log in to place a bid.'); return; }
    const amount = Number(bidAmount);
    if (!amount || amount <= auction.currentBid) { setError(`Bid must be higher than ${formatCurrency(auction.currentBid)}`); return; }
    const bid: Bid = {
      id: crypto.randomUUID(),
      auctionId: auction.id,
      bidderId: user!.id,
      bidderName: user!.username,
      amount,
      timestamp: Date.now(),
    };
    const ok = placeBid(auction.id, bid);
    if (ok) {
      setSuccess('Bid placed successfully!');
      setBidAmount('');
    } else {
      setError('Failed to place bid. The auction may have ended.');
    }
  };

  return (
    <div>
      <Link to="/auctions" className="inline-block mb-4" style={{ color: '#d4af37' }}>&larr; Back to Auctions</Link>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div style={{ height: 300, background: getCarPlaceholderColor(auction.manufacturer), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 'bold' }}>
          {auction.year} {auction.manufacturer} {auction.model}
        </div>
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-2">{auction.title}</h1>
          <p className="mb-6" style={{ color: '#777' }}>Seller: {auction.sellerName}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-xl font-bold mb-3">Auction Details</h2>
              <div className="space-y-2">
                <p><strong>Starting Bid:</strong> {formatCurrency(auction.startingBid)}</p>
                <p><strong>Current Bid:</strong> <span style={{ color: '#800020', fontWeight: 'bold', fontSize: '1.5rem' }}>{formatCurrency(auction.currentBid)}</span></p>
                <p><strong>Reserve Price:</strong> {auction.currentBid >= auction.reservePrice ? <span style={{ color: 'green' }}>Met</span> : <span style={{ color: '#800020' }}>Not yet met</span>}</p>
                <p><strong>Total Bids:</strong> {auction.bids.length}</p>
                <p><strong>High Bidder:</strong> {auction.highestBidderName || 'None'}</p>
                {auction.status === 'active' && !countdown.expired ? (
                  <p><strong>Time Remaining:</strong> <span style={{ color: '#d4af37', fontWeight: 'bold' }}>{countdown.hours}h {countdown.minutes}m {countdown.seconds}s</span></p>
                ) : (
                  <p><strong>Status:</strong> <span style={{ fontStyle: 'italic' }}>{auction.status === 'sold' ? 'Sold' : auction.status === 'reserve_not_met' ? 'Reserve Not Met' : 'Ended'}</span></p>
                )}
              </div>
            </div>

            {auction.status === 'active' && !countdown.expired && (
              <div>
                <h2 className="text-xl font-bold mb-3">Place a Bid</h2>
                <div className="flex gap-3">
                  <input className="vintage-input" type="number" placeholder={`Min: ${formatCurrency(auction.currentBid + 1)}`} value={bidAmount} onChange={e => setBidAmount(e.target.value)} />
                  <button className="vintage-btn whitespace-nowrap" onClick={handleBid}>Place Bid</button>
                </div>
                {error && <p className="mt-2 text-sm" style={{ color: 'red' }}>{error}</p>}
                {success && <p className="mt-2 text-sm" style={{ color: 'green' }}>{success}</p>}
              </div>
            )}
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3">Description</h2>
            <p style={{ lineHeight: 1.8 }}>{auction.description}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3">Bid History</h2>
            {auction.bids.length === 0 ? (
              <p style={{ color: '#777' }}>No bids yet.</p>
            ) : (
              <div className="space-y-2">
                {[...auction.bids].reverse().map(bid => (
                  <div key={bid.id} className="flex justify-between items-center p-3 rounded" style={{ background: '#f5f0e8' }}>
                    <span><strong>{bid.bidderName}</strong></span>
                    <span style={{ fontWeight: 'bold', color: '#800020' }}>{formatCurrency(bid.amount)}</span>
                    <span className="text-sm" style={{ color: '#777' }}>{formatDate(bid.timestamp)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
