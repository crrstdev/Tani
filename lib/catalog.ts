export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(safeAmount)
    .replace(/\s+/g, '');
}

export function calculatePackagePrice(pricePerKg: number, weightKg: number): number {
  const safePrice = Number.isFinite(pricePerKg) ? Math.max(0, pricePerKg) : 0;
  const safeWeight = Number.isFinite(weightKg) ? Math.max(1, weightKg) : 5;
  return Math.round(safePrice * safeWeight);
}
