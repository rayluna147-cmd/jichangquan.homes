---
title: "网络代理协议百科总览：SS、SSR、V2Ray、Trojan 与现代内核"
description: "准确区分网络协议（Shadowsocks / VMess / VLESS / Trojan）、软件生态（V2Ray / Xray）与客户端内核（Mihomo / sing-box）。"
category: "网络协议百科"
canonicalPath: "/protocols/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["网络协议", "SS", "SSR", "V2Ray", "Trojan", "Mihomo", "sing-box"]
---

很多人在接触跨境网络代理时，第一道门槛不是不会装软件，而是被一堆混在一起的名词绕晕：有人把订阅叫做“V2Ray”，有人问“Clash 协议好还是 SS 协议好”，还有人以为装了小火箭就等于用了某种特定加密方式。实际上，这些词分属完全不同的技术层级。如果连层级关系没理清，遇到节点连不上、订阅导入报错或者手机掉电异常时，往往只能盲目重装软件。

这篇总览会先帮你把**协议、传输层、内核、图形客户端和订阅格式**这五个概念彻底拆开，再横向拆解 [Shadowsocks (SS)](/protocols/ss/)、[ShadowsocksR (SSR)](/protocols/ssr/)、[V2Ray / Xray 生态（VMess / VLESS）](/protocols/v2ray/) 与 [Trojan](/protocols/trojan/) 的技术差异、移动端功耗特征、线路配合逻辑以及跨平台兼容矩阵。

## 一、先把五层概念拆清楚：协议、传输层、内核、客户端与订阅

在一条完整的代理链路里，数据包从你的浏览器或 App 出发，经过本地软件封装，再穿过公网或专线抵达远端落地机。整个过程可以按职责划成五层，彼此解耦又相互配合。

### 1. 代理协议（Protocol）：定义“怎么鉴权与封装目标地址”

代理协议解决两个核心问题：服务器如何确认你是合法用户，以及如何知道你要访问哪个目标域名和端口。常见协议包括：

- **[Shadowsocks (SS)](/protocols/ss/)**：轻量级加密 SOCKS5 协议，使用预共享密码和 AEAD 算法直接加密载荷，没有复杂的会话握手。
- **[ShadowsocksR (SSR)](/protocols/ssr/)**：早期基于 SS 衍生的历史分支，增加了协议插件与混淆参数，目前已基本退出主流维护。
- **VMess 与 VLESS**：隶属于 [V2Ray 与 Xray 生态](/protocols/v2ray/) 的两代核心协议。VMess 自带鉴权与加密，VLESS 则剥离了载荷加密，把安全职责交给外层传输加密。
- **[Trojan](/protocols/trojan/)**：直接复用标准 TLS 加密隧道，在 TLS 内部通过哈希密码完成鉴权，不发明自定义加密层。
- **新兴 UDP 协议（Hysteria2 / TUIC）**：基于 QUIC 与自定义拥塞控制，专门面向丢包率较高的直连网络环境，属于近年逐渐普及的补充协议。

### 2. 传输层与安全层（Transport & TLS）：决定“流量在公网上长什么样”

同一个应用层代理协议，可以套上不同的传输载体。例如 VMess 或 VLESS 可以跑在裸 TCP 上，也可以封装进 WebSocket（WS）以便过 CDN，或者走基于 HTTP/2 的 gRPC 多路复用；外层则可以套标准 TLS 1.3，也可以套 Xray 生态引入的 REALITY 伪装。很多人误以为“WS”或“Reality”是独立代理协议，其实它们是传输与安全层组件。

### 3. 代理内核（Core）：真正干活的底层引擎

内核是一个没有图形界面的命令行程序，负责解析配置文件、建立加密连接、执行分流规则（哪些流量直连、哪些走代理）、处理 DNS 劫持和 TUN 虚拟网卡流量。目前活跃的主流开源内核主要有三个：

- **[Mihomo (Clash.Meta)](/clients/mihomo/)**：原版 [Clash](/clients/clash/) 停更后的社区继任核心，完整继承 Clash YAML 规则体系，同时补齐了 VLESS、Reality、SS-2022、Hysteria2、TUIC 等现代协议。
- **[sing-box](/clients/sing-box/)**：新一代通用代理平台，架构统一、内存占用低，原生覆盖从 Linux 路由器到 iOS / Android 的全平台，但在默认编译中已移除陈旧的 SSR。
- **Xray-core**：从 V2Ray-core 分叉并主导现代演进的引擎，XTLS-Vision 与 REALITY 等前沿特性均由它首发和定义。

### 4. 图形客户端（GUI）：给用户操作的壳

你在桌面或手机上点选节点、切换规则模式、查看延迟的界面，只是套在内核外面的外壳。比如桌面端的 [Clash Verge Rev](/clients/clash-verge-rev/) 和移动端 [FlClash](/clients/flclash/) 底层驱动的是 Mihomo；[Hiddify](/clients/hiddify/) 驱动的是 sing-box；[v2rayN](/clients/v2rayn/) 支持在 Xray-core、sing-box 与 Mihomo 之间自由切换；Android 端的 [v2rayNG](/clients/v2rayng/) 主要封装 Xray-core；而 iOS 端的 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Surge](/clients/surge/) 和 [Quantumult X](/clients/quantumult-x/) 则多采用自研或高度定制的原生内核。

### 5. 订阅格式（Subscription Format）：节点清单的打包方式

订阅链接只是把一堆节点参数和分流规则打包成文本文件（如 Clash YAML、sing-box JSON、SIP008 或通用 Base64 节点列表）。因此“Clash 订阅”并不代表“Clash 协议”——一份 Clash YAML 文件里，完全可以同时装着 SS、VMess、VLESS 和 Trojan 节点。如果你想了解新手如何安全导入订阅，可以结合阅读 [新手订阅导入指南](/guides/beginner-subscription-guide/)。

## 二、主流与历史代理协议全景对比

为了避免纸上谈兵，下面从加密机制、握手延迟、抗探测思路、UDP 支持以及维护状态五个维度，把常见协议拉在同一张表里对比。

| 协议名称 | 核心加密与安全层 | 建连握手开销 | 抗主动探测思路 | 移动端 CPU / 电量开销 | 当前维护与推荐度 |
| --- | --- | --- | --- | --- | --- |
| **Shadowsocks AEAD** | AES-GCM / ChaCha20-Poly1305 | 0-RTT（首包即发载荷） | 无内置伪装，依赖中转或专线链路 | 极低（硬件加速下接近明文） | 活跃，中转与专线主力 |
| **Shadowsocks 2022** | BLAKE3 + AES-GCM / ChaCha20 | 0-RTT + 时间戳防重放 | 增强抗重放与长度填充，仍偏重效率 | 极低 | 活跃，SS 现代继任标准 |
| **ShadowsocksR (SSR)** | 历史流加密为主 | 0-RTT（视插件而定） | 早期 HTTP/TLS 伪装插件（已失效） | 低，但缺乏现代硬件优化 | 已停更，不建议新部署 |
| **VMess (AEAD)** | 自带 AEAD + 可选外层 TLS | 1-RTT 以上（套 TLS 后更高） | 依赖 WS/gRPC + TLS 或 CDN 掩护 | 中到偏高（易出现双重加密） | 维护稳定，逐步让位给 VLESS |
| **VLESS + Reality** | 剥离载荷加密，依赖 TLS/Reality | 1-RTT（TLS 1.3） | 借用真实目标站点证书，无自建域名痕迹 | 低到中（配合 Vision 消除套娃） | 高度活跃，直连与高抗封锁首选 |
| **Trojan** | 直接复用标准 TLS 1.2 / 1.3 | 1-RTT（TLS 1.3） | 标准 HTTPS 特征 + 非法请求回落真实网站 | 低到中（仅单层 TLS 加密） | 成熟稳定，通用性极强 |
| **Hysteria2 / TUIC** | QUIC (TLS 1.3 over UDP) | 0-RTT / 1-RTT | 伪装 HTTP/3，弱网下暴力/精细控速 | 中到偏高（高吞吐 UDP 处理） | 活跃，适合高丢包直连补充 |

这张表背后隐藏着一条非常清晰的演进脉络：**早期协议追求“自己造一套加密和混淆”，而现代协议越来越倾向于“尊重密码学标准并融入真实互联网基础设施”**。SSR 之所以被淘汰，正是因为它停留在“手工拼接流加密和假 HTTP 头”的阶段；而 Trojan 和 VLESS Reality 之所以成为主流，是因为它们直接站在标准 TLS 1.3 的肩膀上。

## 三、深入拆解四大技术指标：为什么同样带宽体验却天差地别

很多人选节点时只看测速软件跑出的下载峰值，但日常使用中真正决定“跟手程度”和手机发热的，往往是协议在底层网络栈里的几个关键表现。

### 1. 握手 RTT 与首屏打开速度

打开一个现代网页或 App，浏览器往往会在几百毫秒内并发建立几十条短连接。如果代理协议本身建连步骤繁琐，就会放大每一次请求的延迟：

- **Shadowsocks AEAD / SS-2022** 在 TCP 三次握手完成后，客户端可以直接把加密后的目标地址和首批业务数据一起发出去，协议层本身不额外增加往返延迟（RTT）。这也是为什么在低延迟的 [IPLC / IEPL 专线](/network/iplc-iepl/) 上，SS 节点的网页秒开感往往特别干脆。
- **Trojan 与 VLESS + TLS / Reality** 需要先走完标准的 TLS 1.3 握手（1 个 RTT），再传输代理头和业务数据。在 30ms 以内的近港、近新节点上，这额外 1 个 RTT 几乎无感；但在 180ms 以上的美西或欧洲直连节点上，频繁新建连接时就能明显感觉到比 SS 稍慢半拍。
- **VMess + WS + TLS** 叠了 TCP 握手、TLS 握手、WebSocket HTTP Upgrade 握手三层步骤，首包延迟相对最高，除非开启 Early Data（0-RTT WS）或复用连接池。

### 2. 加密开销、硬件指令集与移动端续航

协议加密不是免费的，它直接消耗设备的 CPU 周期与电池电量，在手机端和低功耗路由器上尤其明显。

首先，要区分**是否具备 AES 硬件指令集**：

- 现代桌面 CPU（几乎所有 Intel / AMD x86-64 处理器）以及近年的主流手机 SoC（采用 ARMv8-A 及以上架构、带 Cryptography Extensions 的高通骁龙、苹果 A/M 系列、联发科天玑芯片），全部内置硬件级 AES 加速。在这些设备上，`AES-128-GCM` 或 `AES-256-GCM` 的吞吐轻松达到数 Gbps，CPU 占用极低。
- 相反，一些老旧的入门级家用路由器（MIPS 或不带 AES 指令的 ARMv7 芯片）只能靠纯软件模拟 AES，跑 AES-GCM 时 CPU 很快打满。这类设备上优先选择 `ChaCha20-Poly1305`，软件运算效率会比无加速的 AES 高出数倍。

其次，要警惕**“双重加密（套娃加密）”**带来的隐性耗电。最典型的例子是 VMess 默认自带 AEAD 载荷加密，如果服务端外面又套了一层 TLS（比如 VMess + WS + TLS），每一个数据包都要在用户态被加密两次、解密两次，不仅拖慢高码率 4K 视频播放时的吞吐，还会让手机在 5G 网络下明显发烫。这也是为什么 [V2Ray 生态](/protocols/v2ray/) 后来推出 VLESS（将载荷加密设为 `none`，完全交由外层 TLS 处理），以及 [Trojan](/protocols/trojan/) 从一开始就坚持单层 TLS 加密的根本原因。

此外，在手机后台保活场景中，**UDP 类协议（如 Hysteria2 / TUIC）和频繁心跳的 gRPC / Mux 配置**往往比静默的 TCP 长连接更费电，因为移动基站的无线射频模块会被周期性唤醒，难以进入深度休眠状态。如果你的日常主力场景是手机外出刷网页和聊天，优先使用标准 TCP 承载的 SS AEAD、Trojan 或 VLESS，续航通常会比全程开激进 UDP 协议更稳健。

### 3. TCP-over-TCP 拥塞与 UDP 转发（NAT 类型）

代理协议在传输层面临两个经典难题：

1. **TCP-over-TCP 熔断**：SS、VMess、VLESS 和 Trojan 默认都跑在 TCP 之上。当外层公网链路出现严重丢包时，外层 TCP 会触发重传和拥塞降速，内层被代理的 TCP 连接同时也会以为链路拥堵而触发重传，两层重传互相叠加会导致延迟飙升、断流甚至假死。在质量较差的 [普通直连线路](/network/direct/) 上，这个问题尤为突出；而在丢包极低的 [公网中转](/network/relay/) 或 [专线线路](/network/iplc-iepl/) 上，TCP 承载则能发挥极高的稳定性。
2. **UDP 转发与游戏/语音通话**：语音通话（如 Telegram Voice、Discord）、联机游戏以及现代浏览器默认启用的 HTTP/3（QUIC）都依赖 UDP。SS（含 SS-2022）、VMess、VLESS、Trojan 规范本身都支持 UDP 转发，但实际能否实现 FullCone NAT（全锥形 NAT），既取决于服务端和客户端内核是否开启 UDP 转发，也取决于中转入口是否放行 UDP 流量。如果遇到网页正常但语音通话一直“正在连接”，通常需要排查客户端的 UDP 开关与本地 TUN 模式配置，具体可参考 [常见故障排查指南](/troubleshooting/)。

## 四、协议与底层线路如何配合：别拿协议去硬扛线路缺陷

很多新手在选购或自建时有一个误区：以为只要协议够新、够隐蔽，就能解决一切卡顿问题。实际上，**协议决定的是“封装效率与识别特征”，而线路决定的是“物理延迟、丢包率与晚高峰带宽”**。两者必须匹配看待：

- **专线（IPLC / IEPL）与优质中转线路**：流量在境内入口到境外出口之间走的是私有链路或高规格骨干网，不直接暴露在普通公网跨境审查节点下。这类线路对协议的核心诉求是**低开销、高并发、低延迟、好维护**，因此行业内最常见的是 Shadowsocks AEAD、SS-2022 以及标准 Trojan。把复杂的 WS+TLS 套娃塞进专线，反而白白增加握手延迟和服务端负载。
- **公网直连线路**：数据包直接从本地宽带跨越国际出口抵达海外 VPS，既要面对晚高峰国际出口拥塞，也要面对针对长连接和固定特征的主动探测。在这种环境下，裸跑旧版 SS 或早年的 SSR 极易触发阻断；此时更有价值的是 **VLESS + XTLS-Vision + REALITY**、标准 **Trojan（带真实 Web 回落）**，或针对丢包优化的 **Hysteria2**。
- **需要过 CDN 救活的场景**：当落地机 IP 已无法直连、必须借助 Cloudflare 等反向代理中转时，协议就受限于 CDN 支持的传输层，只能选用 **VMess / VLESS / Trojan + WebSocket（或 gRPC）+ TLS**。

需要特别说明的是，本站评测体系对各品牌的底层技术细节坚持“未经实测与官方核验绝不编造”的原则。你在浏览 [机场品牌库](/brands/) 或 [综合评测](/reviews/) 时，不应凭猜测推断某家服务商必然采用哪种协议，而应在购买或试用前先查看其后台订阅文档，并参考 [购买前核验清单](/guides/verify-airport-before-buying/) 确认自己的主力设备能否完整兼容。

## 五、协议之外的隐藏关键：DNS、Fake-IP 与系统代理/TUN 模式

很多用户明明选对了现代协议和活跃内核，却依然觉得网页打开慢、部分 App 不走代理，或者在局域网内访问内网设备失败。这类问题通常不在代理协议本身，而在**内核如何接管流量与解析域名**。理解下面三个机制，能帮你省下大量折腾节点的时间：

### 1. 代理协议不自动解决 DNS 污染，分流靠的是内核 DNS 模块

Shadowsocks、Trojan 或 VLESS 协议本身只负责“把目标地址发给远端服务器”，但如果你的电脑在把请求交给代理内核之前，先用本地运营商 DNS 把一个境外域名解析成了错误 IP，或者发起了明文 UDP 53 查询，就会导致规则误判或访问超时。

现代内核（[Mihomo](/clients/mihomo/)、[sing-box](/clients/sing-box/)、Xray-core）都会内置分流 DNS 引擎：

- **国内域名**交由本地加密 DNS（DoH / DoT）就近解析，确保访问国内视频、网银与 CDN 时命中最近的国内节点，不绕远路；
- **境外域名**则直接把原始域名通过代理协议交由远端落地机解析，彻底避开本地 DNS 污染，同时让海外网站返回离落地机最近的 CDN 节点。

### 2. Fake-IP 与 Redir-Host：为什么开启 Fake-IP 后网页秒开感更强

在使用 Clash 系客户端（如 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Stash](/clients/stash/)）时，你常会在设置里看到 `fake-ip` 和 `redir-host` 两种 DNS 模式：

- **Redir-Host 模式**：浏览器查询域名时，客户端必须先等待真实 DNS 返回 IP，再对照规则表决定直连还是走代理，最后发起连接。这个等待过程会增加一次额外的 DNS 往返延迟。
- **Fake-IP 模式**：客户端收到 DNS 查询后，不等待上游响应，而是立刻从保留网段（如 `198.18.0.0/15`）里瞬时返回一个“虚拟 IP”，同时在内存里记住“这个虚拟 IP 对应哪个域名”。等浏览器把数据包发往这个虚拟 IP 时，内核再还原出真实域名去匹配分流规则并发起代理连接。对于普通浏览和移动端日常使用，Fake-IP 能明显减少首屏等待；但如果你需要运行某些依赖真实 IP 校验的局域网工具或特定企业 VPN，就需要把对应域名加入 `fake-ip-filter` 白名单，或临时切回 Redir-Host。

### 3. 系统代理（HTTP/SOCKS5）vs TUN 虚拟网卡模式

桌面端（Windows / macOS / Linux）接管流量主要有两种方式：

- **系统代理模式**：只修改操作系统的 HTTP/SOCKS5 代理设置，对 Chrome、Edge、Safari 等浏览器生效快、开销极低，但终端命令行（`git`、`curl`、`ssh`）、部分桌面客户端和绝大多数联机游戏会直接忽略系统代理，导致“浏览器能上，软件连不上”。
- **TUN 模式**：内核在操作系统网络栈里创建一块虚拟网卡，在三层（IP 层）直接接管整台设备的所有 TCP 与 UDP 流量（包括游戏、语音与终端工具）。移动端（iOS / Android）受系统机制限制，所有代理 App 本质上都运行在类似 TUN 的系统 VPN 接口上。桌面端使用 TUN 模式时，搭配 **域名嗅探（Sniffing）** 功能，内核还能从发往 IP 的 TLS ClientHello 或 HTTP 头中反向识别真实域名，避免分流规则失效。

## 六、跨平台客户端与内核协议兼容矩阵

选对协议的另一半，是选对仍在活跃维护的客户端。过去几年代理软件生态经历了一次大洗牌，[Clash for Windows](/clients/clash-for-windows/)、原版 [Clash](/clients/clash/) 与原版 [Clash Verge](/clients/clash-verge/) 均已停止官方维护，不仅不支持 SS-2022、VLESS Reality 等新特性，还存在未修复的安全隐患。关于各客户端的最新维护状态，可查看 [2026 客户端维护状态说明](/news/client-maintenance-status-2026/)。

下表整理了当前主流活跃客户端对各类协议的支持情况：

| 客户端名称 | 适用平台 | 底层内核 | SS AEAD | SS-2022 | SSR | VMess | VLESS / Reality | Trojan | Hysteria2 / TUIC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | Win / macOS / Linux | [Mihomo](/clients/mihomo/) | 支持 | 支持 | 有限兼容 | 支持 | 支持 | 支持 | 支持 |
| **[v2rayN](/clients/v2rayn/)** | Win / macOS / Linux | Xray / sing-box / Mihomo | 支持 | 支持 | 视内核 | 支持 | 支持 | 支持 | 支持 |
| **[sing-box](/clients/sing-box/)** | 全平台（含路由器） | sing-box | 支持 | 支持 | 默认不支持 | 支持 | 支持 | 支持 | 支持 |
| **[FlClash](/clients/flclash/)** | Android / 桌面端 | [Mihomo](/clients/mihomo/) | 支持 | 支持 | 有限兼容 | 支持 | 支持 | 支持 | 支持 |
| **[Hiddify](/clients/hiddify/)** | 全平台 | sing-box | 支持 | 支持 | 不支持 | 支持 | 支持 | 支持 | 支持 |
| **[v2rayNG](/clients/v2rayng/)** | Android | Xray-core | 支持 | 支持 | 仅旧版/扩展 | 支持 | 支持 | 支持 | 支持（Hysteria2） |
| **[Shadowrocket](/clients/shadowrocket/)** | iOS / iPadOS | 自研内核 | 支持 | 支持 | 支持 | 支持 | 支持 | 支持 | 支持 |
| **[Stash](/clients/stash/)** | iOS / macOS | Clash 兼容内核 | 支持 | 支持 | 有限支持 | 支持 | 支持 | 支持 | 支持 |
| **[Surge](/clients/surge/)** | iOS / macOS | 自研调试内核 | 支持 | 支持 | 不支持 | 支持 | 暂非主力 | 支持 | 支持 |
| **[Quantumult X](/clients/quantumult-x/)** | iOS / iPadOS | 自研内核 | 支持 | 部分 | 支持 | 支持 | 有限支持 | 支持 | 有限支持 |

从矩阵中可以看出一个很实用的结论：**如果你希望一套习惯通吃绝大多数现代协议，桌面端选 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [v2rayN](/clients/v2rayn/)，Android 端选 [v2rayNG](/clients/v2rayng/) 或 [FlClash](/clients/flclash/)，iOS 端选 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/)，基本不会碰到“订阅导进去却识别不了节点”的尴尬。** 也可以按系统进入 [Windows](/platforms/windows/)、[macOS](/platforms/macos/)、[Linux](/platforms/linux/)、[Android](/platforms/android/) 或 [iOS](/platforms/ios/) 专题页挑选对应工具。

## 七、实用选型与排错决策清单

最后把理论落回日常使用。当你面对一份新订阅，或者排查节点异常时，可以按以下四步快速定位：

1. **先查订阅格式与内核是否匹配**：如果订阅下发了 VLESS Reality 或 SS-2022 节点，却还在用早已停更的 Clash for Windows，客户端会直接报错或整份配置加载失败。优先升级到基于 Mihomo、sing-box 或 Xray-core 的活跃客户端。
2. **区分“连不上”是协议参数问题还是网络问题**：
   - VMess 全线超时，先检查本地系统时钟是否与网络时间相差超过 90 秒；
   - Trojan 报错证书校验失败，检查 SNI 域名与证书是否匹配，避免盲目长期开启跳过证书验证；
   - SS-2022 无法解析，确认客户端版本是否支持 `2022-blake3-*` 算法与 Base64 密钥格式；
   - 遇到仅剩 SSR 的陈旧配置，优先联系服务提供方确认是否已提供现代协议节点，而不是四处寻找来历不明的修改版旧客户端。
3. **关注场景而非盲追名词**：日常办公、流媒体与开发拉取代码，SS AEAD、Trojan、VLESS 只要线路质量达标，体感差异远小于节点带宽、路由跳数与 [IP 纯净度](/ip/) 带来的影响。
4. **继续深入单项协议百科**：如果你想进一步弄清某一种协议的底层数据包结构、加密参数与进阶排错，可以直接进入对应的专题页：
   - [SS 机场与 Shadowsocks（AEAD / SS-2022）详解](/protocols/ss/)
   - [SSR 机场与 ShadowsocksR 历史与淘汰原因](/protocols/ssr/)
   - [V2Ray / Xray 生态（VMess / VLESS / Reality）详解](/protocols/v2ray/)
   - [Trojan 协议（标准 TLS 与回落机制）详解](/protocols/trojan/)
