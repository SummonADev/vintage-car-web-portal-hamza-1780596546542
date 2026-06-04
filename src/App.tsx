import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { DataProvider } from '@/context/DataContext';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import BrowsePage from '@/pages/BrowsePage';
import CarDetailPage from '@/pages/CarDetailPage';
import SellCarPage from '@/pages/SellCarPage';
import AuctionListPage from '@/pages/AuctionListPage';
import AuctionDetailPage from '@/pages/AuctionDetailPage';
import CreateAuctionPage from '@/pages/CreateAuctionPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import MyListingsPage from '@/pages/MyListingsPage';

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/car/:id" element={<CarDetailPage />} />
            <Route path="/sell" element={<SellCarPage />} />
            <Route path="/auctions" element={<AuctionListPage />} />
            <Route path="/auction/:id" element={<AuctionDetailPage />} />
            <Route path="/create-auction" element={<CreateAuctionPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/my-listings" element={<MyListingsPage />} />
          </Route>
        </Routes>
      </DataProvider>
    </AuthProvider>
  );
}