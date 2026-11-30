import { BRANDS } from '../brands/index';

export interface CouponRecord {
  brandId: string;
  brandName: string;
  brandSlug: string;
  code: string;
  discountVerified: boolean;
  note: string;
  registrationUrl: string;
  updatedAt: string;
}

export const COUPONS: CouponRecord[] = BRANDS.map((b) => ({
  brandId: b.id,
  brandName: b.name,
  brandSlug: b.slug,
  code: b.couponCode,
  discountVerified: false,
  note: '实际优惠力度、适用套餐与有效期以服务商结算页面为准。',
  registrationUrl: b.registrationUrl,
  updatedAt: b.lastVerifiedAt
}));
