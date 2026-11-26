import type { BrandEntity } from '../types';
import { BRANDS_PART_1 } from './brands-part1';
import { BRANDS_PART_2 } from './brands-part2';

export const BRANDS: BrandEntity[] = [...BRANDS_PART_1, ...BRANDS_PART_2];

export const BRAND_BY_SLUG: Record<string, BrandEntity> = Object.fromEntries(
  BRANDS.map((brand) => [brand.slug, brand])
);

export const BRAND_BY_ID: Record<string, BrandEntity> = Object.fromEntries(
  BRANDS.map((brand) => [brand.brandId, brand])
);

export function getBrandBySlug(slug: string): BrandEntity | undefined {
  return BRAND_BY_SLUG[slug];
}

export function getLowestMonthlyEquivalent(brand: BrandEntity): number | null {
  const vals = brand.plans
    .map((p) => {
      if (p.monthlyEquivalentCny != null) return p.monthlyEquivalentCny;
      if (p.billingCycle === '月付') return p.priceCny;
      if (p.billingCycle === '年付') return Number((p.priceCny / 12).toFixed(2));
      return null;
    })
    .filter((v): v is number => v !== null);
  return vals.length ? Math.min(...vals) : null;
}

export function getLowestMonthlyPayPrice(brand: BrandEntity): number | null {
  const vals = brand.plans
    .filter((p) => p.billingCycle === '月付')
    .map((p) => p.priceCny);
  return vals.length ? Math.min(...vals) : null;
}

export function getBrandStats() {
  return {
    totalBrands: BRANDS.length,
    measuredCount: BRANDS.filter((b) => b.dataStatus === 'measured').length,
    historicalOnlyCount: BRANDS.filter((b) => b.dataStatus === 'historical').length,
    notTestedCount: BRANDS.filter((b) => b.dataStatus === 'not-tested' || b.dataStatus === 'partial').length,
    totalPlans: BRANDS.reduce((acc, b) => acc + b.plans.length, 0),
    withConflictsCount: BRANDS.filter((b) => b.conflicts.length > 0).length
  };
}
