export const MANUFACTURERS = [
  'Alfa Romeo', 'Aston Martin', 'Auburn', 'Austin-Healey', 'Bentley', 'BMW', 'Bugatti',
  'Buick', 'Cadillac', 'Chevrolet', 'Chrysler', 'Citroën', 'Cord', 'Datsun', 'De Tomaso',
  'Dodge', 'Duesenberg', 'Ferrari', 'Fiat', 'Ford', 'GMC', 'Hudson', 'Jaguar', 'Jensen',
  'Lamborghini', 'Lancia', 'Lincoln', 'Lotus', 'Maserati', 'Mazda', 'Mercedes-Benz',
  'Mercury', 'MG', 'Nash', 'Nissan', 'Oldsmobile', 'Opel', 'Packard', 'Peugeot',
  'Plymouth', 'Pontiac', 'Porsche', 'Rolls-Royce', 'Rover', 'Saab', 'Shelby',
  'Studebaker', 'Sunbeam', 'Toyota', 'Triumph', 'Tucker', 'Volkswagen', 'Volvo',
  'Other'
];

export const BODY_STYLES = [
  'Sedan', 'Coupe', 'Convertible', 'Roadster', 'Wagon', 'Hardtop',
  'Fastback', 'Pickup', 'Van', 'SUV', 'Limousine', 'Other'
];

export const EXTERIOR_COLORS = [
  'Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 'Green', 'Yellow',
  'Gold', 'Bronze', 'Brown', 'Burgundy', 'Orange', 'Cream', 'Beige',
  'British Racing Green', 'Navy', 'Champagne', 'Other'
];

export const INTERIOR_COLORS = [
  'Black', 'Tan', 'Brown', 'Red', 'White', 'Gray', 'Cream', 'Blue',
  'Green', 'Burgundy', 'Saddle', 'Other'
];

export const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Poor', 'Project'] as const;
export const TRANSMISSIONS = ['Manual', 'Automatic', 'Semi-Automatic'] as const;
export const DRIVETRAINS = ['RWD', 'FWD', 'AWD', '4WD'] as const;
export const FUEL_TYPES = ['Gasoline', 'Diesel', 'Electric', 'Hybrid'] as const;

export const FEATURES = [
  'Air Conditioning', 'Power Steering', 'Power Brakes', 'Power Windows',
  'Power Locks', 'Power Seats', 'Leather Interior', 'AM/FM Radio',
  'Cassette Player', '8-Track Player', 'CD Player', 'Cruise Control',
  'Tilt Steering', 'Rally Wheels', 'Wire Wheels', 'Whitewall Tires',
  'Dual Exhaust', 'Chrome Bumpers', 'Vinyl Top', 'Sunroof',
  'T-Tops', 'Tachometer', 'Clock', 'Trip Odometer',
  'Fog Lights', 'Driving Lights', 'Rear Defroster', 'Garage Kept',
  'Numbers Matching', 'Original Paint', 'Frame-Off Restoration',
  'Matching Numbers', 'Documentation/Records', 'Tool Kit',
  'Spare Tire', 'Jack', 'Owner Manual'
];

export function generateYears(): number[] {
  const years: number[] = [];
  for (let y = 1900; y <= 1995; y++) years.push(y);
  return years.reverse();
}