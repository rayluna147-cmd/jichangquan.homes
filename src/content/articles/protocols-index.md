---
title: "网络代理协议百科总览：SS、SSR、V2Ray、Trojan 与现代内核"
description: "准确区分网络协议（Shadowsocks / VMess / VLESS / Trojan）、软件生态（V2Ray / Xray）与客户端内核（Mihomo / sing-box）。"
category: "网络协议百科"
canonicalPath: "/protocols/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["网络协议", "SS", "SSR", "V2Ray", "Trojan", "Mihomo", "sing-box"]
---

很多新手容易把“协议”“软件”和“内核”混为一谈。简单来说：

- **网络协议**是客户端和服务器之间的通信规则，常见包括 [Shadowsocks (SS)](/protocols/ss/)、[ShadowsocksR (SSR)](/protocols/ssr/)、VMess / VLESS（常归入 [V2Ray 生态](/protocols/v2ray/)）以及 [Trojan](/protocols/trojan/)。
- **内核（Core）**是负责实现这些协议与路由分流的底层程序，例如 [Mihomo (Clash.Meta)](/clients/mihomo/)、[sing-box](/clients/sing-box/) 和 Xray-core。
- **图形客户端（GUI）**是给用户操作的外壳软件，例如 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[Shadowrocket](/clients/shadowrocket/)。

只要你使用当前活跃维护的 Mihomo 或 sing-box 客户端，绝大多数主流协议都能良好兼容。
