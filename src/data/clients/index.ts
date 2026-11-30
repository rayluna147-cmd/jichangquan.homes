export interface ClientApp {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  officialProject: string;
  officialDownloadChannel: string;
  platforms: Array<'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS'>;
  maintenanceStatus: 'active' | 'historical' | 'archived';
  license: string;
  price: string;
  core: string;
  protocols: string[];
  summary: string;
  lastVerifiedAt: string;
}

export const CLIENTS: ClientApp[] = [
  {
    id: 'clash-verge-rev',
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    aliases: ['CVR', 'Clash Verge 续作'],
    officialProject: 'https://github.com/clash-verge-rev/clash-verge-rev',
    officialDownloadChannel: 'GitHub Releases',
    platforms: ['Windows', 'macOS', 'Linux'],
    maintenanceStatus: 'active',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'Mihomo (Clash.Meta)',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    summary: '当前桌面端（Windows / macOS / Linux）活跃维护的 Mihomo 图形客户端，基于 Tauri 构建，界面简洁、内存占用较低。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'mihomo',
    slug: 'mihomo',
    name: 'Mihomo (Clash.Meta)',
    aliases: ['Clash Meta', 'Clash.Meta'],
    officialProject: 'https://github.com/MetaCubeX/mihomo',
    officialDownloadChannel: 'GitHub Releases',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    maintenanceStatus: 'active',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'Mihomo 内核',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: 'Clash 生态目前最主流的开源核心（内核），原名 Clash.Meta，为 Clash Verge Rev、FlClash 等众多图形客户端提供底层路由与协议支持。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'clash',
    slug: 'clash',
    name: 'Clash（原版项目）',
    aliases: ['Dreamacro Clash'],
    officialProject: '历史项目（原仓库已归档/停止维护）',
    officialDownloadChannel: '不建议新用户继续下载历史原版',
    platforms: ['Windows', 'macOS', 'Linux'],
    maintenanceStatus: 'archived',
    license: 'GPL-3.0（历史）',
    price: '免费开源（已停更）',
    core: 'Clash 原版内核',
    protocols: ['Shadowsocks', 'VMess', 'Trojan'],
    summary: '规则代理生态的开创性项目，但原版内核已停止维护。目前用户应转向基于 Mihomo 内核或 sing-box 内核的活跃客户端。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'clash-verge',
    slug: 'clash-verge',
    name: 'Clash Verge（原版）',
    aliases: ['zzzgydi Clash Verge'],
    officialProject: '历史项目（社区已由 Clash Verge Rev 接续维护）',
    officialDownloadChannel: '建议迁移至 Clash Verge Rev 官方仓库',
    platforms: ['Windows', 'macOS', 'Linux'],
    maintenanceStatus: 'historical',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'Clash / Mihomo',
    protocols: ['Shadowsocks', 'VMess', 'Trojan'],
    summary: '早期基于 Tauri 的跨平台 Clash 客户端。原仓库停止更新后，由社区接手并持续迭代为 Clash Verge Rev。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'clash-for-windows',
    slug: 'clash-for-windows',
    name: 'Clash for Windows',
    aliases: ['CFW'],
    officialProject: '历史项目（作者已于 2023 年底宣布停止维护并删库）',
    officialDownloadChannel: '无官方渠道，切勿下载第三方不明来源安装包',
    platforms: ['Windows', 'macOS', 'Linux'],
    maintenanceStatus: 'archived',
    license: '闭源免费（历史）',
    price: '已停更',
    core: 'Clash 原版内核',
    protocols: ['Shadowsocks', 'VMess', 'Trojan'],
    summary: '曾经最流行的桌面端图形工具，但已彻底停止维护。存在安全与协议过时风险，建议全面迁移至 Clash Verge Rev 或 v2rayN。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'shadowrocket',
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    aliases: ['小火箭'],
    officialProject: 'App Store（非中国大陆区）',
    officialDownloadChannel: 'Apple App Store 官方商店',
    platforms: ['iOS'],
    maintenanceStatus: 'active',
    license: '闭源商业软件',
    price: '一次性买断（约 $2.99 USD，以商店实时价格为准）',
    core: '自研内核',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    summary: 'iOS / iPadOS 上最常见的规则代理客户端之一，上手门槛低，协议覆盖面广，适合大多数 iPhone 用户。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'quantumult-x',
    slug: 'quantumult-x',
    name: 'Quantumult X',
    aliases: ['圈X', 'QX'],
    officialProject: 'App Store（非中国大陆区）',
    officialDownloadChannel: 'Apple App Store 官方商店',
    platforms: ['iOS'],
    maintenanceStatus: 'active',
    license: '闭源商业软件',
    price: '一次性买断（约 $7.99 USD，以商店实时价格为准）',
    core: '自研内核',
    protocols: ['Shadowsocks', 'VMess', 'Trojan'],
    summary: '面向进阶用户的 iOS 网络工具，以强大的脚本重写（Rewrite）和精细化分流策略著称。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'stash',
    slug: 'stash',
    name: 'Stash',
    aliases: ['Stash iOS', 'Stash Mac'],
    officialProject: 'https://stash.ws/',
    officialDownloadChannel: 'Apple App Store（iOS）与官网（macOS）',
    platforms: ['iOS', 'macOS'],
    maintenanceStatus: 'active',
    license: '闭源商业软件',
    price: '付费买断（iOS 与 macOS 分别计价，以官方页面为准）',
    core: '兼容 Clash 规则体系',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    summary: '面向 Apple 生态的 Clash 规则兼容客户端，适合习惯 Clash 配置文件格式的 iOS 与 macOS 用户。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'v2rayn',
    slug: 'v2rayn',
    name: 'v2rayN',
    aliases: ['v2rayN Windows'],
    officialProject: 'https://github.com/2dust/v2rayN',
    officialDownloadChannel: 'GitHub Releases',
    platforms: ['Windows', 'Linux', 'macOS'],
    maintenanceStatus: 'active',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'Xray-core / sing-box / Mihomo',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    summary: '老牌且持续活跃的开源桌面客户端，支持切换 Xray 与 sing-box 等多内核，新版本已跨平台支持 Windows、Linux 与 macOS。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'v2rayng',
    slug: 'v2rayng',
    name: 'v2rayNG',
    aliases: ['v2rayNG 安卓'],
    officialProject: 'https://github.com/2dust/v2rayNG',
    officialDownloadChannel: 'GitHub Releases / Google Play',
    platforms: ['Android'],
    maintenanceStatus: 'active',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'Xray-core',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2'],
    summary: 'Android 平台上最广泛使用的开源客户端之一，轻量稳定，适合绝大多数安卓手机与平板设备。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'sing-box',
    slug: 'sing-box',
    name: 'sing-box',
    aliases: ['SFA', 'SFI', 'SFM'],
    officialProject: 'https://github.com/SagerNet/sing-box',
    officialDownloadChannel: 'GitHub Releases / App Store / Google Play',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    maintenanceStatus: 'active',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'sing-box 通用内核',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: '新一代高性能通用代理平台与内核，全平台覆盖，在 Linux 服务器、路由器与移动端均有官方图形客户端。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'flclash',
    slug: 'flclash',
    name: 'FlClash',
    aliases: ['FlClash Android'],
    officialProject: 'https://github.com/chen08209/FlClash',
    officialDownloadChannel: 'GitHub Releases',
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    maintenanceStatus: 'active',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'Mihomo (Clash.Meta)',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    summary: '基于 Flutter 与 Mihomo 内核的多平台客户端，在 Android 端提供现代化的 Clash 订阅管理体验。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'hiddify',
    slug: 'hiddify',
    name: 'Hiddify',
    aliases: ['Hiddify Next'],
    officialProject: 'https://github.com/hiddify/hiddify-app',
    officialDownloadChannel: 'GitHub Releases / Google Play / App Store',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    maintenanceStatus: 'active',
    license: 'GPL-3.0',
    price: '免费开源',
    core: 'sing-box',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    summary: '基于 sing-box 的全平台开源客户端，界面友好，对新手导入订阅较为直观。',
    lastVerifiedAt: '2026-11-30'
  },
  {
    id: 'surge',
    slug: 'surge',
    name: 'Surge',
    aliases: ['Surge iOS', 'Surge Mac'],
    officialProject: 'https://nssurge.com/',
    officialDownloadChannel: '官网与 App Store',
    platforms: ['iOS', 'macOS'],
    maintenanceStatus: 'active',
    license: '闭源商业软件',
    price: '付费授权（价格较高，以官网实时标价为准）',
    core: '自研高性能网络调试内核',
    protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: '面向开发者与专业用户的 Apple 生态网络调试与代理工具，提供抓包、网关模式与高度可定制规则。',
    lastVerifiedAt: '2026-11-30'
  }
];
