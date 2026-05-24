export function calculatePrice(age: string): string {
  const CURRENT_YEAR = 2026;
  const year = Number(age.slice(0, 4));
  const ageInYears = CURRENT_YEAR - year;
  const basePrice = 19.99;
  const minPrice = 4.99;

  if (ageInYears < 0) {
    return `$${basePrice}`;
  } else if (ageInYears >= 15) {
    return `$${minPrice}`;
  } else {
    return `$${(basePrice - ageInYears).toFixed(2)}`;
  }
}

export function calculateTaxes(price: string): string {
  const taxRate = 0.13;
  const numericPrice = Number(price.replace("$", ""));
  const taxes = numericPrice * taxRate;
  return `$${taxes.toFixed(2)}`;
}

export function subTotal(price: string, taxes: string): string {
  const numericPrice = Number(price.replace("$", ""));
  const numericTaxes = Number(taxes.replace("$", ""));
  const total = numericPrice + numericTaxes;
  return `$${total.toFixed(2)}`;
}
