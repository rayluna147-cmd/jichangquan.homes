import { BRANDS, type BrandRecord, type BrandPlan } from '../data/brands/index';
import { PLANS } from '../data/plans/index';
import { RANKING_CONFIG } from '../data/rankings/index';

export interface BrandWithPlan extends BrandRecord {
  primaryPlan: BrandPlan | null;
  pricePerGb: number | null;
}

export function getBrandPrimaryPlan(brandId: string): BrandPlan | null {
  return PLANS.find((p) => p.brandId === brandId && p.billingCycle === 'monthly') ??
    PLANS.find((p) => p.brandId === brandId) ??
    null;
}

export function calcPricePerGb(plan: BrandPlan | null): number | null {
  if (!plan || !plan.monthlyTraffic || plan.monthlyTraffic <= 0) return null;
  return Number((plan.originalPrice / plan.monthlyTraffic).toFixed(2));
}

export function getEditorialBrands(limit?: number): BrandWithPlan[] {
  const orderMap = new Map<string, number>(
    RANKING_CONFIG.editorialOrder.map((id, idx) => [id, idx + 1])
  );

  const sorted = [...BRANDS]
    .filter((b) => b.status === 'active')
    .sort((a, b) => {
      const rankA = orderMap.get(a.id) ?? a.displayRank;
      const rankB = orderMap.get(b.id) ?? b.displayRank;
      return rankA - rankB;
    })
    .map((brand) => {
      const primaryPlan = getBrandPrimaryPlan(brand.id);
      return {
        ...brand,
        primaryPlan,
        pricePerGb: calcPricePerGb(primaryPlan)
      };
    });

  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
}

export function getBrandBySlug(slug: string): BrandWithPlan | undefined {
  return getEditorialBrands().find((b) => b.slug === slug);
}

export function getAllPlansWithBrands() {
  const brandMap = new Map(BRANDS.map((b) => [b.id, b]));
  return PLANS.map((plan) => {
    const brand = brandMap.get(plan.brandId)!;
    const pricePerGb = calcPricePerGb(plan);
    return {
      ...plan,
      brand,
      pricePerGb
    };
  });
}
