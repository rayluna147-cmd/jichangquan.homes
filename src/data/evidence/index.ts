export interface EvidenceFact {
  factId: string;
  brandId: string;
  field: string;
  value: string;
  sourceType: 'A' | 'B' | 'C' | 'D' | 'E';
  sourceUrl: string | null;
  sourceDescription: string;
  collectedAt: string;
  verifiedAt: string | null;
  verificationStatus: 'operator-provided' | 'verified' | 'unverified';
  limitations: string;
}

export const EVIDENCE_SOURCE_TYPES = {
  A: '网站运营者提供的资料',
  B: '服务商公开资料',
  C: '第三方资料',
  D: '本站独立测试',
  E: '编辑分析'
} as const;

export const EVIDENCE_FACTS: EvidenceFact[] = [
  {
    factId: 'fact-gnt-plan',
    brandId: 'guangnianti',
    field: 'monthlyPlan',
    value: '18元 / 120GB / 优惠码 GNT80',
    sourceType: 'A',
    sourceUrl: null,
    sourceDescription: '运营者提供的折前月付标价与月流量资料',
    collectedAt: '2026-11-30',
    verifiedAt: null,
    verificationStatus: 'operator-provided',
    limitations: '折扣比例、线路类型与节点稳定性暂未独立核验'
  },
  {
    factId: 'fact-jly-plan',
    brandId: 'jilianyun',
    field: 'monthlyPlan',
    value: '18元 / 100GB / 优惠码 JLY888',
    sourceType: 'A',
    sourceUrl: null,
    sourceDescription: '运营者提供的折前月付标价与月流量资料',
    collectedAt: '2026-11-30',
    verifiedAt: null,
    verificationStatus: 'operator-provided',
    limitations: '折扣比例、线路类型与节点稳定性暂未独立核验'
  },
  {
    factId: 'fact-kl-plan',
    brandId: 'kuaili',
    field: 'monthlyPlan',
    value: '15元 / 50GB / 优惠码 kl888',
    sourceType: 'A',
    sourceUrl: null,
    sourceDescription: '运营者提供的折前月付标价与月流量资料',
    collectedAt: '2026-11-30',
    verifiedAt: null,
    verificationStatus: 'operator-provided',
    limitations: '折扣比例、线路类型与节点稳定性暂未独立核验'
  },
  {
    factId: 'fact-sj-plan',
    brandId: 'sujie',
    field: 'monthlyPlan',
    value: '15元 / 50GB / 优惠码 sujie888',
    sourceType: 'A',
    sourceUrl: null,
    sourceDescription: '运营者提供的折前月付标价与月流量资料',
    collectedAt: '2026-11-30',
    verifiedAt: null,
    verificationStatus: 'operator-provided',
    limitations: '折扣比例、线路类型与节点稳定性暂未独立核验'
  },
  {
    factId: 'fact-by-plan',
    brandId: 'bianyuanjiedian',
    field: 'monthlyPlan',
    value: '25元 / 100GB / 优惠码 xk808',
    sourceType: 'A',
    sourceUrl: null,
    sourceDescription: '运营者提供的折前月付标价与月流量资料',
    collectedAt: '2026-11-30',
    verifiedAt: null,
    verificationStatus: 'operator-provided',
    limitations: '折扣比例、线路类型与节点稳定性暂未独立核验'
  },
  {
    factId: 'fact-kxy-plan',
    brandId: 'kexinyun',
    field: 'monthlyPlan',
    value: '15元 / 60GB / 优惠码 kxy80',
    sourceType: 'A',
    sourceUrl: null,
    sourceDescription: '运营者提供的折前月付标价与月流量资料',
    collectedAt: '2026-11-30',
    verifiedAt: null,
    verificationStatus: 'operator-provided',
    limitations: '折扣比例、线路类型与节点稳定性暂未独立核验'
  }
];
