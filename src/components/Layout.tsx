import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function Layout() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', color: '#f5f0e8' }}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold" style={{ color: '#d4af37', textDecoration: 'none' }}>
            VCCP — Vintage &amp; Classic Car Portal
          </Link>
          <nav className="flex items-center gap-6">
            <Link to="/browse" className="hover:underline" style={{ color: '#f5f0e8', textDecoration: 'none' }}>Browse</Link>
            <Link to="/auctions" className="hover:underline" style={{ color: '#f5f0e8', textDecoration: 'none' }}>Auctions</Link>
            <Link to="/sell" className="hover:underline" style={{ color: '#f5f0e8', textDecoration: 'none' }}>Sell</Link>
            <Link to="/create-auction" className="hover:underline" style={{ color: '#f5f0e8', textDecoration: 'none' }}>Create Auction</Link>
            {isAuthenticated ? (
              <>
                <Link to="/my-listings" className="hover:underline" style={{ color: '#f5f0e8', textDecoration: 'none' }}>My Listings</Link>
                <span style={{ color: '#d4af37' }}>{user?.username}</span>
                <button onClick={logout} className="vintage-btn" style={{ padding: '0.375rem 1rem', fontSize: '0.875rem' }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="vintage-btn" style={{ padding: '0.375rem 1rem', fontSize: '0.875rem', textDecoration: 'none' }}>Login</Link>
                <Link to="/register" className="vintage-btn-secondary" style={{ padding: '0.375rem 1rem', fontSize: '0.875rem', textDecoration: 'none' }}>Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <Outlet />
      </main>
      <footer style={{ background: '#1a1a2e', color: '#f5f0e8', textAlign: 'center', padding: '1.5rem' }}>
        <p>&copy; {new Date().getFullYear()} Vintage &amp; Classic Car Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
