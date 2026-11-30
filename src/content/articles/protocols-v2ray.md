---
title: "V2Ray 机场与软件生态介绍（VMess / VLESS / Xray）"
description: "理清 V2Ray 平台、VMess 与 VLESS 协议以及 Xray-core 之间的关系，以及常见客户端支持情况。"
category: "网络协议百科"
canonicalPath: "/protocols/v2ray/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["V2Ray机场", "VMess", "VLESS", "Xray"]
---

严格来说，**V2Ray** 是一个模块化的网络代理软件平台（Project V），而常被称为“V2Ray 协议”的其实是其核心传输协议 **VMess**，以及后续演进的 **VLESS**（在 Xray-core 与 sing-box 中广泛使用）。

V2Ray 生态支持多种传输层封装（如 TCP、WebSocket、gRPC 等），在桌面端 [v2rayN](/clients/v2rayn/)、Android 端 [v2rayNG](/clients/v2rayng/) 以及基于 [Mihomo](/clients/mihomo/) 和 [sing-box](/clients/sing-box/) 的客户端中均有完善支持。
