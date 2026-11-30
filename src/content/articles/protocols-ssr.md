---
title: "SSR 机场与 ShadowsocksR 历史说明"
description: "说明 ShadowsocksR (SSR) 与 SS 的历史渊源、为什么 SSR 已逐渐淡出主流生态，以及客户端兼容建议。"
category: "网络协议百科"
canonicalPath: "/protocols/ssr/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["SSR机场", "ShadowsocksR", "SS与SSR区别"]
---

**ShadowsocksR（简称 SSR）**是早期在 Shadowsocks 基础上衍生的分支协议，增加了协议插件与混淆参数。

由于原项目早已停止维护，目前绝大多数新部署的机场服务已转向 AEAD Shadowsocks、VMess/VLESS 或 Trojan。部分新内核（如 sing-box）也已不再默认支持 SSR，选购时建议优先关注支持现代主流协议的服务。
