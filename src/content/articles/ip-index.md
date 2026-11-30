---
title: "IP 类型知识库：原生 IP、住宅 IP、家宽 IP 与机房 IP 区别"
description: "清晰界定原生 IP、住宅 IP、家宽 IP 与机房 IP 的概念边界、ASN 归属与常见误区。"
category: "IP 类型知识库"
canonicalPath: "/ip/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["原生IP", "住宅IP", "家宽IP", "机房IP", "ASN"]
---

在查看机场节点说明时，经常会遇到“原生 IP”“住宅 IP”“家宽 IP”等说法。这几个概念并不完全等价：

- **[原生 IP](/ip/native/)**：指 IP 地址的注册归属地（WHOIS / RIR 记录）与当前服务器物理所在国家/地区一致，与之相对的是“广播 IP”。
- **[住宅 IP](/ip/residential/)**：由当地互联网服务提供商（ISP）分配给普通家庭用户的 IP 段，其 ASN（自治系统号）通常归属于宽带运营商而非数据中心。
- **[家宽 IP](/ip/home-broadband/)**：中文语境中通常指实际架设在家庭宽带网络环境中的住宅 IP。
- **机房 IP（数据中心 IP）**：归属于云厂商或 IDC 数据中心的 IP 段，绝大多数常规机场节点使用的都是机房 IP。

需要注意：原生 IP 并不自动等于住宅 IP（机房 IP 也可以是原生 IP）。
