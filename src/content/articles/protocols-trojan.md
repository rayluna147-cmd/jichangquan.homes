---
title: "Trojan 机场与 Trojan 协议基础知识"
description: "解析 Trojan 协议基于标准 TLS 加密传输的设计思路、性能特点与客户端兼容情况。"
category: "网络协议百科"
canonicalPath: "/protocols/trojan/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["Trojan机场", "Trojan协议", "TLS"]
---

**Trojan** 是一种直接复用标准 TLS（HTTPS 所使用的传输层安全协议）进行加密通信的代理协议。它的设计理念是不再发明自定义混淆，而是让流量在传输层呈现标准的 TLS 特征。

Trojan 协议结构简洁、延迟开销低，目前已被 Clash Verge Rev（Mihomo）、sing-box、Shadowrocket、Stash、v2rayN 等几乎所有主流客户端原生支持。
