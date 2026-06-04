import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { CarListing, Auction, Bid } from '@/types';
import { sampleCars, sampleAuctions } from '@/lib/sampleData';

interface DataContextType {
  cars: CarListing[];
  auctions: Auction[];
  addCar: (car: CarListing) => void;
  addAuction: (auction: Auction) => void;
  placeBid: (auctionId: string, bid: Bid) => boolean;
  getCarById: (id: string) => CarListing | undefined;
  getAuctionById: (id: string) => Auction | undefined;
}

const DataContext = createContext<DataContextType>({
  cars: [],
  auctions: [],
  addCar: () => {},
  addAuction: () => {},
  placeBid: () => false,
  getCarById: () => undefined,
  getAuctionById: () => undefined,
});

export function useData() {
  return useContext(DataContext);
}

function loadFromStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return fallback;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<CarListing[]>(() => loadFromStorage('vccp_cars', sampleCars));
  const [auctions, setAuctions] = useState<Auction[]>(() => loadFromStorage('vccp_auctions', sampleAuctions));

  useEffect(() => {
    localStorage.setItem('vccp_cars', JSON.stringify(cars));
  }, [cars]);

  useEffect(() => {
    localStorage.setItem('vccp_auctions', JSON.stringify(auctions));
  }, [auctions]);

  // Update auction statuses periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setAuctions(prev => prev.map(a => {
        if (a.status === 'active' && Date.now() >= a.endTime) {
          const met = a.currentBid >= a.reservePrice;
          return { ...a, status: met ? 'sold' : 'reserve_not_met' };
        }
        return a;
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addCar = (car: CarListing) => {
    setCars(prev => [car, ...prev]);
  };

  const addAuction = (auction: Auction) => {
    setAuctions(prev => [auction, ...prev]);
  };

  const placeBid = (auctionId: string, bid: Bid): boolean => {
    let success = false;
    setAuctions(prev => prev.map(a => {
      if (a.id === auctionId && a.status === 'active' && bid.amount > a.currentBid && Date.now() < a.endTime) {
        success = true;
        return {
          ...a,
          currentBid: bid.amount,
          highestBidderId: bid.bidderId,
          highestBidderName: bid.bidderName,
          bids: [...a.bids, bid],
        };
      }
      return a;
    }));
    return success;
  };

  const getCarById = (id: string) => cars.find(c => c.id === id);
  const getAuctionById = (id: string) => auctions.find(a => a.id === id);

  return (
    <DataContext.Provider value={{ cars, auctions, addCar, addAuction, placeBid, getCarById, getAuctionById }}>
      {children}
    </DataContext.Provider>
  );
}