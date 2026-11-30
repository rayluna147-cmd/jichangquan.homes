---
title: "SS 机场与 Shadowsocks 协议基础知识"
description: "介绍 Shadowsocks (SS) 协议的轻量加密特性、AEAD 加密演进以及现代客户端兼容性。"
category: "网络协议百科"
canonicalPath: "/protocols/ss/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["SS机场", "Shadowsocks", "协议百科"]
---

**Shadowsocks（简称 SS）**是一种轻量级的加密 SOCKS5 代理协议。由于协议开销极小、CPU 占用低，至今仍被广泛用于各类中转与专线机场节点。

现代 Shadowsocks 普遍采用 AEAD 加密套件（如 AES-256-GCM、ChaCha20-Poly1305）或 Shadowsocks 2022 规范，几乎所有活跃客户端（Clash Verge Rev、v2rayN、Shadowrocket、sing-box）均原生支持。
