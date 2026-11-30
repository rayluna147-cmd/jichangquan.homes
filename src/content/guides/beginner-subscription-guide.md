---
title: "机场订阅基础知识：如何安全导入与更新节点"
description: "向新手解释什么是机场订阅链接（Subscription URL）、常见格式区别，以及导入客户端时的安全注意事项。"
category: "新手教程"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["机场订阅", "新手指南", "Clash", "Shadowrocket"]
---

购买机场套餐后，服务商会在用户面板提供一条或多条**订阅链接（Subscription URL）**。客户端通过这条链接自动拉取节点列表和分流规则，而无需你手动逐条输入服务器 IP 和密码。

## 常见订阅格式

- **Clash / Mihomo YAML**：适用于 Clash Verge Rev、FlClash、Stash 等客户端。
- **sing-box JSON**：适用于 sing-box 原生客户端与 Hiddify。
- **通用 Base64**：适用于 v2rayN、v2rayNG、Shadowrocket 等。

## 安全提醒

订阅链接相当于你的流量通行证，**切勿将其粘贴到陌生的在线订阅转换网站或公开聊天群**，以免流量被他人盗用。
