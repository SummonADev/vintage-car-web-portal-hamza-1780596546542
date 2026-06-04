export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function timeRemaining(endTime: number): { hours: number; minutes: number; seconds: number; expired: boolean } {
  const diff = endTime - Date.now();
  if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, expired: true };
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds, expired: false };
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getCarPlaceholderColor(manufacturer: string): string {
  const colors: Record<string, string> = {
    Ford: '#003399',
    Chevrolet: '#cc0000',
    Jaguar: '#006633',
    Plymouth: '#ff6600',
    Porsche: '#333333',
    Ferrari: '#dc143c',
    Shelby: '#00008b',
    'Mercedes-Benz': '#666666',
  };
  return colors[manufacturer] || '#8b7355';
}