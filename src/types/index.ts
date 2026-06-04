export interface CarListing {
  id: string;
  sellerId: string;
  sellerName: string;
  title: string;
  manufacturer: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  exteriorColor: string;
  interiorColor: string;
  transmission: 'Manual' | 'Automatic' | 'Semi-Automatic';
  drivetrain: 'RWD' | 'FWD' | 'AWD' | '4WD';
  fuelType: 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid';
  engineSize: string;
  horsepower: number;
  bodyStyle: string;
  doors: number;
  vin: string;
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Project';
  description: string;
  features: string[];
  imageUrl: string;
  location: string;
  phone: string;
  email: string;
  createdAt: number;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderId: string;
  bidderName: string;
  amount: number;
  timestamp: number;
}

export interface Auction {
  id: string;
  carId: string;
  sellerId: string;
  sellerName: string;
  title: string;
  description: string;
  reservePrice: number;
  startingBid: number;
  currentBid: number;
  highestBidderId: string;
  highestBidderName: string;
  bids: Bid[];
  durationHours: number;
  startTime: number;
  endTime: number;
  status: 'active' | 'ended' | 'reserve_not_met' | 'sold';
  imageUrl: string;
  manufacturer: string;
  model: string;
  year: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: number;
}