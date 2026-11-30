export interface NavItem {
  label: string;
  href: string;
  children?: Array<{
    groupTitle: string;
    links: Array<{ label: string; href: string; desc?: string }>;
  }>;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/rankings/',
    children: [
      {
        groupTitle: '核心榜单与专题',
        links: [
          { label: '机场推荐排行榜', href: '/rankings/', desc: '编辑推荐榜与客观价格排序双轨展示' },
          { label: '梯子推荐指南', href: '/ladder/', desc: '从需求拆解到套餐比较' },
          { label: '性价比机场', href: '/recommend/value/', desc: '按折前每 GB 单位流量成本对比' },
          { label: '便宜机场推荐', href: '/recommend/budget/', desc: '15 元与 18 元入门档位分析' }
        ]
      },
      {
        groupTitle: '按需求与周期选择',
        links: [
          { label: '稳定机场判断方法', href: '/recommend/stable/', desc: '客观稳定性评估方法论' },
          { label: '月付机场推荐', href: '/recommend/monthly/', desc: '低门槛灵活按月付费方案' },
          { label: '年付机场分析', href: '/recommend/annual/', desc: '月付与年付风险及成本权衡' },
          { label: '新手机场推荐', href: '/recommend/beginner/', desc: '第一次购买机场前必看' }
        ]
      }
    ]
  },
  {
    label: '品牌中心',
    href: '/brands/',
    children: [
      {
        groupTitle: '品牌数据库与评测',
        links: [
          { label: '全部机场品牌', href: '/brands/', desc: '收录品牌档案与核验状态' },
          { label: '品牌深度评测', href: '/reviews/', desc: '六大首批品牌套餐与资料分析' },
          { label: '品牌横向比较', href: '/comparisons/', desc: '同价位与同流量档位横向对比' },
          { label: '品牌优惠码大全', href: '/coupons/', desc: '一键复制优惠码与结算说明' }
        ]
      },
      {
        groupTitle: '首批精选品牌',
        links: [
          { label: 'NO.1 光年梯', href: '/reviews/guangnianti/', desc: '18元 / 120GB / GNT80' },
          { label: 'NO.2 极连云', href: '/reviews/jilianyun/', desc: '18元 / 100GB / JLY888' },
          { label: 'NO.3 快狸', href: '/reviews/kuaili/', desc: '15元 / 50GB / kl888' },
          { label: 'NO.4 速界', href: '/reviews/sujie/', desc: '15元 / 50GB / sujie888' },
          { label: 'NO.5 边缘节点', href: '/reviews/bianyuanjiedian/', desc: '25元 / 100GB / xk808' },
          { label: 'NO.6 可信云', href: '/reviews/kexinyun/', desc: '15元 / 60GB / kxy80' }
        ]
      }
    ]
  },
  {
    label: '套餐价格',
    href: '/pricing/',
    children: [
      {
        groupTitle: '套餐数据库',
        links: [
          { label: '全部套餐价格表', href: '/pricing/', desc: '按月付、年付、一次性与每GB成本排序' },
          { label: '月付套餐对比', href: '/pricing/monthly/', desc: '15 元 / 18 元 / 25 元月付汇总' },
          { label: '年付套餐说明', href: '/pricing/annual/', desc: '长期周期套餐评估与风险提示' },
          { label: '一次性不限时套餐', href: '/pricing/one-time/', desc: '按量计费套餐特点与适用人群' },
          { label: '优惠码汇总', href: '/coupons/', desc: '实时优惠码复制入口' }
        ]
      }
    ]
  },
  {
    label: '客户端百科',
    href: '/clients/',
    children: [
      {
        groupTitle: '按操作系统',
        links: [
          { label: 'Windows 客户端', href: '/platforms/windows/' },
          { label: 'macOS 客户端', href: '/platforms/macos/' },
          { label: 'Linux 客户端', href: '/platforms/linux/' },
          { label: 'Android 客户端', href: '/platforms/android/' },
          { label: 'iOS / iPhone 客户端', href: '/platforms/ios/' }
        ]
      },
      {
        groupTitle: '主流客户端词条',
        links: [
          { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/' },
          { label: 'Mihomo (Clash.Meta)', href: '/clients/mihomo/' },
          { label: 'Shadowrocket (小火箭)', href: '/clients/shadowrocket/' },
          { label: 'Quantumult X', href: '/clients/quantumult-x/' },
          { label: 'Stash', href: '/clients/stash/' },
          { label: 'v2rayN / v2rayNG', href: '/clients/v2rayn/' },
          { label: 'sing-box', href: '/clients/sing-box/' }
        ]
      }
    ]
  },
  {
    label: '线路与协议',
    href: '/network/',
    children: [
      {
        groupTitle: '网络线路百科',
        links: [
          { label: '线路总览', href: '/network/' },
          { label: '中转机场', href: '/network/relay/' },
          { label: 'BGP 机场', href: '/network/bgp/' },
          { label: '直连机场', href: '/network/direct/' },
          { label: 'IPLC / IEPL 专线', href: '/network/iplc-iepl/' }
        ]
      },
      {
        groupTitle: 'IP 类型与协议',
        links: [
          { label: 'IP 类型总览', href: '/ip/' },
          { label: '原生 IP / 家宽 / 住宅 IP', href: '/ip/native/' },
          { label: '协议总览', href: '/protocols/' },
          { label: 'SS / SSR / V2Ray / Trojan', href: '/protocols/ss/' }
        ]
      }
    ]
  },
  {
    label: '教程与知识',
    href: '/guides/',
    children: [
      {
        groupTitle: '入门与排障',
        links: [
          { label: '新手教程中心', href: '/guides/' },
          { label: '常见故障与排障', href: '/troubleshooting/' },
          { label: '评测方法论', href: '/methodology/' }
        ]
      }
    ]
  },
  { label: '机场情报', href: '/news/' }
];
