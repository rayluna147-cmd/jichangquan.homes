export interface BrandPlan {
  packageId: string;
  brandId: string;
  packageName: string;
  originalPrice: number;
  currency: 'CNY';
  billingCycle: 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'one-time';
  monthlyTraffic: number | null;
  totalTraffic: number | null;
  validity: string;
  deviceLimit: number | null;
  speedLimit: string | null;
  couponCode: string | null;
  discountVerified: boolean;
  discountedPrice: number | null;
  originalDescription: string;
  source: string;
  verifiedAt: string;
}

export interface BrandRecord {
  id: string;
  name: string;
  englishName: string;
  aliases: string[];
  slug: string;
  logo: string;
  description: string;
  recommendationReason: string;
  officialWebsite: string | null;
  registrationUrl: string;
  couponCode: string;
  displayRank: number;
  featured: boolean;
  status: 'active' | 'paused' | 'archived';
  networkTypes: string[] | null;
  ipTypes: string[] | null;
  protocols: string[] | null;
  supportedPlatforms: string[] | null;
  clientCompatibility: string[] | null;
  advantages: string[];
  limitations: string[];
  sources: Array<{
    type: 'A' | 'B' | 'C' | 'D' | 'E';
    label: string;
    note: string;
  }>;
  testRecords: Array<{
    date: string;
    region: string;
    isp: string;
    client: string;
    result: string;
  }>;
  lastVerifiedAt: string;
}

export const BRANDS: BrandRecord[] = [
  {
    id: 'guangnianti',
    name: '光年梯',
    englishName: 'GuangnianTi',
    aliases: ['光年梯机场'],
    slug: 'guangnianti',
    logo: '/images/brands/guangnianti.svg',
    description: '本期编辑推荐第 1 位。折前月付 18 元提供 120GB 月流量，折前每 GB 成本 0.15 元，在当前已录入的六个基础月付套餐中月流量最大、单位流量成本最低。',
    recommendationReason: '六个已提供套餐中，光年梯的月流量最大（120GB），折前单位流量成本最低（0.15 元/GB），适合关注套餐容量和单位流量成本的用户。',
    officialWebsite: null,
    registrationUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    couponCode: 'GNT80',
    displayRank: 1,
    featured: true,
    status: 'active',
    networkTypes: null,
    ipTypes: null,
    protocols: null,
    supportedPlatforms: null,
    clientCompatibility: null,
    advantages: [
      '折前月付 18 元即提供 120GB 月流量，容量在首批六品牌中最高',
      '折前每 GB 成本 0.15 元，单位流量成本在当前已知套餐中最低',
      '提供专属优惠码 GNT80（具体折扣与适用范围以结算页为准）'
    ],
    limitations: [
      '线路类型、节点数量、支持协议与客户端兼容性暂未独立核验',
      '优惠码 GNT80 的实际折后价格与有效期需在结算页自行确认',
      '尚未完成本站独立网络稳定性与晚高峰实测'
    ],
    sources: [
      { type: 'A', label: '运营者提供资料', note: '折前月付价格、月流量、优惠码与推广注册链接' },
      { type: 'E', label: '编辑分析', note: '基于折前价格与月流量计算的每 GB 成本与横向比较' }
    ],
    testRecords: [],
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'jilianyun',
    name: '极连云',
    englishName: 'JilianYun',
    aliases: ['极连云机场'],
    slug: 'jilianyun',
    logo: '/images/brands/jilianyun.svg',
    description: '本期编辑推荐第 2 位。折前月付 18 元提供 100GB 月流量，折前每 GB 成本 0.18 元，在 18 元价位段具备均衡的价格与流量比例。',
    recommendationReason: '18 元月付对应 100GB 月流量，折前每 GB 0.18 元。在当前已知套餐中，价格与流量具有较好的平衡。',
    officialWebsite: null,
    registrationUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    couponCode: 'JLY888',
    displayRank: 2,
    featured: true,
    status: 'active',
    networkTypes: null,
    ipTypes: null,
    protocols: null,
    supportedPlatforms: null,
    clientCompatibility: null,
    advantages: [
      '18 元月付可获得 100GB 月流量，满足中等日常流量需求',
      '折前每 GB 0.18 元，低于同为 100GB 档位的 25 元方案',
      '提供优惠码 JLY888（实际优惠力度以结算页面为准）'
    ],
    limitations: [
      '线路架构、IP 类型与协议支持清单暂未独立核验',
      '与光年梯同为 18 元月付时，已知月流量少 20GB',
      '尚未完成本站独立测速与客户端兼容实测'
    ],
    sources: [
      { type: 'A', label: '运营者提供资料', note: '折前月付价格、月流量、优惠码与推广注册链接' },
      { type: 'E', label: '编辑分析', note: '18 元档位与 100GB 档位横向价格分析' }
    ],
    testRecords: [],
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    aliases: ['快狸机场'],
    slug: 'kuaili',
    logo: '/images/brands/kuaili.svg',
    description: '本期编辑推荐第 3 位。折前月付 15 元提供 50GB 月流量，折前每 GB 成本 0.30 元，属于低月付门槛的入门套餐。',
    recommendationReason: '15 元月付具有较低的支付门槛，适合月流量需求较低、希望控制单月支出的用户比较。',
    officialWebsite: null,
    registrationUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    couponCode: 'kl888',
    displayRank: 3,
    featured: true,
    status: 'active',
    networkTypes: null,
    ipTypes: null,
    protocols: null,
    supportedPlatforms: null,
    clientCompatibility: null,
    advantages: [
      '15 元折前月付属于当前已知套餐中的最低月度支出门槛',
      '适合轻度浏览、查阅资料等月流量不超过 50GB 的场景',
      '提供优惠码 kl888（具体折扣以结算页为准）'
    ],
    limitations: [
      '折前每 GB 成本为 0.30 元，单位流量单价高于 18 元档与可信云 15 元 60GB 套餐',
      '线路类型、节点分布与协议支持暂未独立核验',
      '尚未完成本站独立稳定性与速度测试'
    ],
    sources: [
      { type: 'A', label: '运营者提供资料', note: '折前月付价格、月流量、优惠码与推广注册链接' },
      { type: 'E', label: '编辑分析', note: '15 元入门档位横向比较' }
    ],
    testRecords: [],
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'sujie',
    name: '速界',
    englishName: 'SuJie',
    aliases: ['速界机场'],
    slug: 'sujie',
    logo: '/images/brands/sujie.svg',
    description: '本期编辑推荐第 4 位。折前月付 15 元提供 50GB 月流量，折前每 GB 成本 0.30 元，与快狸当前已知基础套餐价格和流量一致。',
    recommendationReason: '入门月付为 15 元，月流量 50GB。与快狸当前已知套餐相同，第四名为指定编辑推荐位置，本站不编造未经核验的性能差距。',
    officialWebsite: null,
    registrationUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    couponCode: 'sujie888',
    displayRank: 4,
    featured: true,
    status: 'active',
    networkTypes: null,
    ipTypes: null,
    protocols: null,
    supportedPlatforms: null,
    clientCompatibility: null,
    advantages: [
      '15 元折前月付门槛较低，适合控制月度预算的用户纳入备选',
      '提供优惠码 sujie888（实际优惠以结算页面为准）'
    ],
    limitations: [
      '已知基础套餐参数（15 元 / 50GB）与快狸相同，缺乏已核验的线路或节点差异资料',
      '折前每 GB 成本 0.30 元，单位流量成本相对较高',
      '线路、协议、设备数限制与实测数据均暂未核验'
    ],
    sources: [
      { type: 'A', label: '运营者提供资料', note: '折前月付价格、月流量、优惠码与推广注册链接' },
      { type: 'E', label: '编辑分析', note: '同价位入门套餐差异与待核验项说明' }
    ],
    testRecords: [],
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'bianyuanjiedian',
    name: '边缘节点',
    englishName: 'EdgeNode',
    aliases: ['边缘', '边缘节点机场'],
    slug: 'bianyuanjiedian',
    logo: '/images/brands/bianyuanjiedian.svg',
    description: '本期编辑推荐第 5 位。折前月付 25 元提供 100GB 月流量，折前每 GB 成本 0.25 元，适合需要比较不同 100GB 容量套餐的用户。',
    recommendationReason: '具有 100GB 月流量，但月度支出（25 元）相对较高。适合需要比较 100GB 容量套餐、并在购买前核验服务商线路与节点细节的用户。',
    officialWebsite: null,
    registrationUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    couponCode: 'xk808',
    displayRank: 5,
    featured: true,
    status: 'active',
    networkTypes: null,
    ipTypes: null,
    protocols: null,
    supportedPlatforms: null,
    clientCompatibility: null,
    advantages: [
      '提供 100GB 月流量，满足中等偏上的日常使用容量',
      '提供优惠码 xk808（具体折扣比例以结算页为准）'
    ],
    limitations: [
      '25 元折前月付在首批六品牌中最高，同为 100GB 时比极连云折前贵 7 元',
      '是否存在更高规格线路或附加服务尚未获得独立证据支持',
      '客户端兼容、设备限制与实测表现暂未核验'
    ],
    sources: [
      { type: 'A', label: '运营者提供资料', note: '折前月付价格、月流量、优惠码与推广注册链接' },
      { type: 'E', label: '编辑分析', note: '100GB 档位价差与额外支出核验建议' }
    ],
    testRecords: [],
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'kexinyun',
    name: '可信云',
    englishName: 'KeXinYun',
    aliases: ['可信云机场'],
    slug: 'kexinyun',
    logo: '/images/brands/kexinyun.svg',
    description: '本期编辑推荐第 6 位。折前月付 15 元提供 60GB 月流量，折前每 GB 成本 0.25 元，在 15 元价位段中单位流量成本低于 50GB 套餐。',
    recommendationReason: '15 元月付对应 60GB 月流量，其已知单位流量成本（0.25 元/GB）低于快狸和速界（0.30 元/GB）。第六名为网站运营者指定的编辑推荐顺序，不代表性价比或实际性能最差。',
    officialWebsite: null,
    registrationUrl: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    couponCode: 'kxy80',
    displayRank: 6,
    featured: true,
    status: 'active',
    networkTypes: null,
    ipTypes: null,
    protocols: null,
    supportedPlatforms: null,
    clientCompatibility: null,
    advantages: [
      '15 元折前月付门槛低，且比同价位 50GB 方案多出 10GB 月流量',
      '折前每 GB 成本 0.25 元，在 15 元档位中具备账面价格优势',
      '提供优惠码 kxy80（实际优惠以结算页为准）'
    ],
    limitations: [
      '编辑推荐位列第 6 位，与客观价格排序存在差异，需结合自身需求判断',
      '线路类型、协议支持、设备数限制与实测稳定性暂未核验',
      '优惠码实际折后价需在结算页确认'
    ],
    sources: [
      { type: 'A', label: '运营者提供资料', note: '折前月付价格、月流量、优惠码与推广注册链接（保留原始双斜杠路径）' },
      { type: 'E', label: '编辑分析', note: '15 元档位每 GB 成本对比与双轨榜单差异说明' }
    ],
    testRecords: [],
    lastVerifiedAt: '2026-11-30'
  }
];
