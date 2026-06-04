import { useParams, Link } from 'react-router-dom';
import { useData } from '@/context/DataContext';
import { formatCurrency, formatNumber, formatDate, getCarPlaceholderColor } from '@/lib/utils';

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getCarById } = useData();
  const car = getCarById(id || '');

  if (!car) return <div className="text-center py-20"><h2 className="text-2xl">Car not found</h2><Link to="/browse" className="vintage-btn mt-4 inline-block">Back to Browse</Link></div>;

  return (
    <div>
      <Link to="/browse" className="inline-block mb-4" style={{ color: '#d4af37' }}>&larr; Back to Browse</Link>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div style={{ height: 300, background: getCarPlaceholderColor(car.manufacturer), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 'bold' }}>
          {car.year} {car.manufacturer} {car.model}
        </div>
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{car.title}</h1>
              <p className="text-sm" style={{ color: '#777' }}>Listed by {car.sellerName} · {formatDate(car.createdAt)}</p>
            </div>
            <div className="text-right">
              <p style={{ color: '#d4af37', fontWeight: 'bold', fontSize: '2rem' }}>{formatCurrency(car.price)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Year:</strong> {car.year}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Mileage:</strong> {formatNumber(car.mileage)}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Condition:</strong> {car.condition}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Transmission:</strong> {car.transmission}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Drivetrain:</strong> {car.drivetrain}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Fuel:</strong> {car.fuelType}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Engine:</strong> {car.engineSize}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>HP:</strong> {car.horsepower}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Exterior:</strong> {car.exteriorColor}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Interior:</strong> {car.interiorColor}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>Body:</strong> {car.bodyStyle}</div>
            <div className="p-3 rounded" style={{ background: '#f5f0e8' }}><strong>VIN:</strong> {car.vin}</div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3">Description</h2>
            <p style={{ lineHeight: 1.8 }}>{car.description}</p>
          </div>

          {car.features.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-3">Features</h2>
              <div className="flex flex-wrap gap-2">
                {car.features.map(f => (
                  <span key={f} className="px-3 py-1 rounded-full text-sm" style={{ background: '#1a1a2e', color: '#d4af37' }}>{f}</span>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 rounded" style={{ background: '#f5f0e8' }}>
            <h2 className="text-xl font-bold mb-2">Contact Seller</h2>
            <p><strong>Location:</strong> {car.location}</p>
            <p><strong>Phone:</strong> {car.phone}</p>
            <p><strong>Email:</strong> {car.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
