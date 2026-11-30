---
title: "Trojan 机场与 Trojan 协议基础知识"
description: "解析 Trojan 协议基于标准 TLS 加密传输的设计思路、性能特点与客户端兼容情况。"
category: "网络协议百科"
canonicalPath: "/protocols/trojan/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
tags: ["Trojan机场", "Trojan协议", "TLS"]
---

在代理协议的演进史上，**Trojan** 代表了一次非常干脆的思路转向。早年的 [ShadowsocksR (SSR)](/protocols/ssr/) 绞尽脑汁自己造混淆算法去模仿 TLS，结果画虎不成反类犬；早期的 [VMess](/protocols/v2ray/) 则设计了一套功能完备但略显厚重的自有加密体系。而 Trojan 的作者在 2018 年提出了一个极其克制、直击本质的观点：**既然互联网上最普遍、最不可能被一刀切封锁的协议就是标准 HTTPS（TLS），那代理协议为什么还要多此一举去“伪装”成 HTTPS，而不直接就是一条真正的 TLS 连接？**

凭借这一极简理念，Trojan 不仅在抗主动探测能力上实现了代际跨越，还因为协议结构极度精简、单层加密开销低，迅速成为 [Mihomo](/clients/mihomo/)、[sing-box](/clients/sing-box/)、Xray-core、[Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/) 与 [Surge](/clients/surge/) 等全平台客户端的标配协议。这篇文档将带你拆解 Trojan 的握手结构、回落（Fallback）防探测机制、传输层扩展、移动端续航表现以及常见排错要点。

## 一、核心设计哲学：不发明伪装，直接融入标准 HTTPS

“Trojan”取名自“特洛伊木马”，它的核心思想可以用两句话概括：

1. **外层完全交给标准 TLS（TLS 1.2 / TLS 1.3）**：客户端与服务端建立连接时，走的是 100% 标准的 TLS 握手流程，使用由受信任证书机构（如 Let's Encrypt、ZeroSSL）签发的真实域名证书，跑在标准的 443 端口上。在任何旁路流量监测视角里，它的握手过程和普通用户访问一家 HTTPS 网站完全一致。
2. **内层去掉一切冗余加密，只做极简鉴权与路由**：既然外层 TLS 已经提供了银行级的保密性、完整性和前向安全（Forward Secrecy），Trojan 在 TLS 隧道内部就**不再做任何二次加密**，只放一个极短的鉴权头和目标地址，紧接着直接传输业务载荷。

这一设计同时命中了两个工程痛点：既避免了自定义混淆协议被特征提取的风险，又彻底摆脱了 VMess + TLS 那种“双重加密”带来的 CPU 与电量浪费。

## 二、协议数据包结构与回落（Fallback）防探测机制

Trojan 的内部协议规范短得惊人，整个核心请求头几乎一眼就能看穿。当客户端与服务端完成标准 TLS 握手后，客户端发送的第一个加密数据包格式如下：

```text
+-----------------------+---------+----------------+---------+----------+
| hex(SHA224(password)) |  CRLF   | Trojan Request |  CRLF   | Payload  |
+-----------------------+---------+----------------+---------+----------+
|        56 字节         |  2 字节  |      变长       |  2 字节  |   变长    |
+-----------------------+---------+----------------+---------+----------+
```

- **前 56 字节**：把用户密码做一次 SHA-224 哈希并转成十六进制小写字符串。
- **CRLF（`\r\n`）**：2 字节分隔符。
- **Trojan Request**：结构直接借鉴 SOCKS5 协议，包含 1 字节命令（`0x01` 表示 TCP 连接，`0x03` 表示 UDP 转发）、地址类型（IPv4 / 域名 / IPv6）、目标地址与 2 字节端口。
- **Payload**：随后的真实业务数据流（例如你要访问的网页请求）。

### 真正让 Trojan 站稳脚跟的关键：回落（Fallback）机制

如果只做到上面这一步，还不足以抵御**主动探测**——探测系统完全可以假装成一个普通浏览器，主动向你的服务器 443 端口发起一次标准 HTTPS 请求（例如 `GET / HTTP/1.1`）。如果服务器直接报错断开或返回异常超时，就会立刻暴露这是一台代理服务器。

Trojan 的**回落（Fallback）机制**极其优雅地解决了这个问题：

1. 服务端在 TLS 解密首包数据后，立刻检查前 56 字节是否与数据库中某个合法用户的密码哈希匹配，且紧跟着合法的 `CRLF` 与请求格式。
2. **如果匹配成功**：服务端识别出这是合法的代理客户端，立刻解析目标地址，开始正常的代理转发。
3. **如果匹配失败**（无论是探测器的随机试探，还是普通访客在浏览器里直接输入你的域名）：服务端不会断开连接，也不会返回任何错误提示，而是**直接把这包原始明文数据原封不动地转发给本机监听的真实 Web 服务器（如 Nginx / Caddy / Apache）**，再把 Web 服务器返回的真实网页内容通过原 TLS 连接回传给对方。

于是，在任何外部探测者眼里，这台服务器的 443 端口就是一台安安静静托管着个人博客、静态文档或企业官网的普通 HTTPS 网站：证书合法、TLS 握手规范、打开首页能看到正常网页、输入不存在的路径会返回标准的 Nginx 404 页面。只要密码不泄露，外部几乎无法从主动探测中找出破绽。

## 三、从原版 Trojan 到 Trojan-Go 与现代内核实现

原版 `trojan-gfw/trojan` 使用 C++ 编写，虽然简洁高效，但在诞生后也逐渐暴露出一些功能局限，促使社区衍生出了更丰富的现代实现：

### 1. 原版 Trojan 的三大局限

- **仅支持裸 TCP 承载**：无法直接套用 Cloudflare 等 CDN，一旦服务器 IP 被封锁就无法靠 CDN 救活。
- **不支持内置多路复用（Mux）**：高频短连接每次都要走完整 TCP + TLS 握手。
- **未模拟浏览器 TLS 指纹（uTLS）**：早期客户端使用标准 OpenSSL 或 Go `crypto/tls` 库发起握手，其 JA3 / JA4 指纹与 Chrome、Safari 等真实浏览器存在细微差异。

### 2. Trojan-Go 与现代内核（Xray / sing-box / Mihomo）的演进

为了补齐这些短板，后来社区推出了用 Go 语言重写的 **Trojan-Go**，并在随后被 [Xray-core](/protocols/v2ray/)、[sing-box](/clients/sing-box/) 和 [Mihomo](/clients/mihomo/) 全面吸收并标准化，加入了三项关键能力：

- **WebSocket（WS）与 gRPC 传输层扩展**：允许 Trojan 跑在 WS 或 gRPC 之上，从而可以接入 CDN 中转，兼顾隐蔽性与节点救活能力。
- **uTLS 客户端指纹伪装**：在 Mihomo、sing-box、Xray-core 中，客户端可以为 Trojan 节点指定 `client-fingerprint: chrome` 或 `safari`，让外层 TLS 握手包在扩展顺序、加密套件列表和 ALPN 协商上高度贴合真实浏览器。
- **TLS 1.3 + 会话复用（Session Resumption）**：借助 TLS 1.3 的 1-RTT 快速握手和会话票据复用，显著缩减短连接打开网页的等待时间。

需要注意的是，**Trojan 原生规范没有 XTLS-Vision 那样的内层 TLS 特征消除机制**。在极少数对“TLS-in-TLS”流量时序特征高度敏感的直连链路上，[VLESS + XTLS-Vision + REALITY](/protocols/v2ray/) 的抗识别余量会比纯 Trojan 更高一筹；但在绝大多数中转、专线和常规直连场景里，配置得当的 Trojan（带真实域名与回落）依然极其稳健。

## 四、深度拆解：Trojan 与 TLS 1.3 握手全流程为什么如此关键

既然 Trojan 把全部传输安全与流量隐蔽性都压在了外层标准 TLS 上，那么理解一次完整的 **Trojan over TLS 1.3** 建连过程，就能看懂为什么同样的 Trojan 协议，有人用起来丝滑如水，有人却频频握手超时：

1. **TCP 三次握手（1-RTT）**：本地客户端向服务器 443 端口建立标准 TCP 连接。
2. **TLS 1.3 握手与 SNI / ALPN / uTLS 协商（1-RTT）**：
   - 客户端发送 `ClientHello`，携带 **SNI（域名）**、**ALPN（如 `h2`、`http/1.1`）** 以及由 uTLS 模拟的浏览器指纹扩展；
   - 服务端返回真实受信任 CA 签发的**证书链**（完整链含中间证书）、数字签名与临时公钥（X25519）；
   - 客户端校验域名与证书链合法性、核对有效期，完成后双方派生出本次连接的对称会话密钥。
3. **首包合并发送 Trojan 鉴权头与业务载荷**：在 TLS 1.3 握手结束的瞬间，客户端立刻在加密隧道内发出 `56字节密码哈希 + CRLF + 目标地址 + 首批业务数据`，无需再等待服务端返回应用层确认包。
4. **TLS 会话复用（Session Resumption）**：当同一客户端在短时间内再次向该节点发起新连接时，借助 TLS 1.3 会话票据（Session Ticket），服务端与客户端可以跳过繁琐的完整证书校验，显著缩短后续网页并发请求的建连耗时。

从这个流程就能看出，**Trojan 节点的稳定度高度依赖 TLS 基础设施的“规范程度”**：证书链如果不完整（缺中间证书）、域名解析记录异常、或者服务端未开启 TLS 1.3 仍停留在老旧的 TLS 1.2，都会直接拉长首包延迟，甚至在严格校验的客户端（如 iOS 端的 [Surge](/clients/surge/) 与 [Stash](/clients/stash/)）上触发连接拒绝。

## 五、看懂配置参数：`trojan://` 链接与客户端字段逐项解读

无论是导入机场订阅还是排查单个节点，熟悉 Trojan 的标准参数字段都能让你快速定位问题。

一条标准的 Trojan 分享链接格式非常直观：

```text
trojan://你的密码@服务器地址:443?security=tls&sni=example.com&fp=chrome&alpn=h2,http/1.1&type=tcp#节点备注
```

映射到 [Clash Verge Rev](/clients/clash-verge-rev/)（[Mihomo](/clients/mihomo/) 内核）或 [sing-box](/clients/sing-box/) 的配置文件中，核心字段的含义与推荐设置如下：

- `server` 与 `port`：实际建立 TCP 连接的入口 IP 或域名及端口（标准部署多为 `443`，中转入口也可能是其他高位端口）。
- `password`：用户明文密码。客户端在底层发送前会自动对其执行 `SHA-224` 哈希运算，网络中不会以明文形式暴露，但配置文件本身仍应妥善保管。
- `sni`（在 sing-box 中对应 `tls.server_name`）：TLS 握手时提交的证书域名。**当 `server` 是中转入口 IP，而后端证书绑定的是特定域名时，必须正确填写 `sni`**，否则证书校验必然失败。
- `skip-cert-verify`（sing-box 中为 `tls.insecure`）：是否跳过证书合法性校验。**日常强烈建议保持 `false`**，仅在临时排错确认证书问题时短时间测试，切勿长期开启。
- `client-fingerprint`（sing-box 中为 `tls.utls.fingerprint`）：指定模拟的浏览器 TLS 指纹，常规建议填写 `chrome` 或 `safari`，避免暴露 Go/Rust 原生 TLS 库特征。
- `network` 与 `ws-opts` / `grpc-opts`：原生 Trojan 为裸 TCP（无需填写）；若服务端通过 CDN 中转，则会设为 `ws` 或 `grpc`，并附带对应的 `path`、`Host` 或 `grpc-service-name`。

## 六、Trojan 选型与部署中的四个常见误区

围绕 Trojan 协议，社区里同样存在不少以讹传讹的说法，下面逐一纠偏：

1. **误区一：“只要把 Trojan 部署在 443 端口，哪怕不配回落网站也一样隐蔽。”**
   错。回落（Fallback）才是 Trojan 抵御主动探测的灵魂。如果 443 端口没有配置真实可用的后端 Web 服务，探测器发来一条普通 HTTPS 请求却收到连接重置或空白超时，反而会立刻暴露这台机器不是正常网站。
2. **误区二：“用自签名证书配合 `skip-cert-verify: true`，省了买域名的钱，加密效果一样。”**
   这是非常危险的做法。自签名证书不仅在 TLS 握手阶段就与全网绝大多数真实 HTTPS 网站格格不入（极易触发异常特征识别），而且客户端关闭证书校验后，整条链路彻底丧失抵御中间人攻击的能力，相当于给防盗门装了一把谁都能捅开的锁。
3. **误区三：“Trojan-Go 比 Xray-core 或 sing-box 里的 Trojan 协议更先进。”**
   Trojan-Go 在早期确实推动了 WS 和 Mux 扩展，但该项目本身已多年未更新。今天 [Mihomo](/clients/mihomo/)、[sing-box](/clients/sing-box/) 和 Xray-core 均已原生内置了更现代、性能更好且持续维护的 Trojan 实现（支持 TLS 1.3、uTLS 与多种传输层），新环境直接选用现代内核即可，无需再单独寻找陈旧的 Trojan-Go 二进制文件。
4. **误区四：“Trojan 协议能解决所有线路卡顿和晚高峰丢包。”**
   Trojan 默认运行在标准 TCP 之上，同样受外层公网延迟与丢包规律制约。如果在晚高峰国际出口严重拥塞的普通直连线路上使用 Trojan，依然会出现 TCP 拥塞降速。协议负责的是加密效率与合规特征，物理带宽与延迟体验仍取决于底层是 [IPLC / IEPL 专线](/network/iplc-iepl/)、[公网中转](/network/relay/) 还是普通 [直连线路](/network/direct/)。

## 七、Trojan vs SS AEAD vs VLESS Reality 横向对比

很多用户在挑选或部署节点时，会在 Trojan、[Shadowsocks AEAD / SS-2022](/protocols/ss/) 和 [VLESS + REALITY](/protocols/v2ray/) 这三大现代主力之间犹豫。下面直接从工程落地与日常体验对比三者：

| 对比维度 | Trojan | Shadowsocks AEAD / SS-2022 | VLESS + XTLS-Vision + REALITY |
| --- | --- | --- | --- |
| **是否需要域名与证书** | **需要**（真实域名 + 合法 TLS 证书 + 回落站点） | 不需要 | 不需要（借用真实大站证书） |
| **建连握手延迟** | 1-RTT（标准 TLS 1.3） | **0-RTT**（无额外协议握手） | 1-RTT（TLS 1.3 握手） |
| **加密层数** | 单层标准 TLS 加密 | 单层 AEAD 加密 | 单层 TLS/Reality（Vision 减少内层套娃） |
| **抗主动探测能力** | **极强**（依赖真实 Web 回落） | 弱（依赖中转/专线或 shadow-tls） | **顶级**（无自有域名特征 + 消除 TLS-in-TLS） |
| **过 CDN 能力** | 支持（配合 WS / gRPC） | 需借助 v2ray-plugin | REALITY 本身不能过 CDN |
| **客户端普及度** | **极广**（几乎所有主流软件通吃，含 Surge） | **最广**（含几乎全部新旧客户端） | 广（需较新内核，Surge 等暂非主力） |
| **典型主力线路** | 专线、公网中转、合规域名直连 | [IPLC / IEPL 专线](/network/iplc-iepl/)、[公网中转](/network/relay/) | [公网直连](/network/direct/)、高强度抗封锁环境 |

从表格可以清晰看出 Trojan 的独特生态位：**它既拥有仅次于 REALITY 的标准 TLS 抗探测能力，又拥有远超 REALITY 的跨平台老牌兼容性**——比如苹果生态的高阶工具 [Surge](/clients/surge/) 和 [Quantumult X](/clients/quantumult-x/) 对 Trojan 均有成熟稳定的原生支持，而对 VLESS Reality 的支持则相对保守。

## 八、移动端性能、CPU 开销与电池续航分析

在手机和笔记本等电池供电设备上，Trojan 的能耗表现总体位于第一梯队，仅略逊于无握手负担的 [Shadowsocks AEAD](/protocols/ss/)，而明显优于未关闭内部加密的 VMess + TLS：

- **大流量吞吐阶段（如看 4K 视频、下载大文件）**：一旦 TLS 1.3 握手完成，数据传输阶段只有一层标准的 `TLS_AES_128_GCM_SHA256` 或 `TLS_CHACHA20_POLY1305_SHA256` 对称加密。在支持 ARMv8 Crypto 指令集的现代手机（iPhone 与近年的安卓机型）上，这部分加密几乎全由硬件协处理器完成，CPU 占用极低，和 SS AEAD 体感几乎无差别。
- **频繁弱网重连阶段（如地铁、电梯、Wi-Fi/5G 切换）**：Trojan 每次新建连接都需要执行一次完整的 TLS 非对称密钥交换（X25519 / ECDHE）和证书链验证，这部分算力开销高于 SS 的纯对称 Salt 派生。在网络频繁闪断的通勤路上，Trojan 的耗电量会比纯 SS 略高一点，但仍在非常克制的范围内。
- **为什么不建议在手机端给 Trojan 叠加激进 Mux**：部分用户喜欢打开多路复用（Mux）来减少 TLS 握手，但在移动蜂窝网络下，维持长连接 Mux 往往需要更频繁的心跳探测，反而会阻碍手机射频进入休眠，还容易在基站切换时引发整条复用隧道同时卡死。日常使用原生 TCP + TLS 1.3 的 Trojan 往往最省心省电。

## 九、跨平台客户端兼容性矩阵

Trojan 是目前跨平台兼容度最高的现代 TLS 代理协议之一，几乎所有活跃维护的客户端都已原生支持：

| 客户端名称 | 适用平台 | 底层内核 | Trojan (TCP+TLS) | Trojan (WS / gRPC) | uTLS 指纹伪装 | UDP 转发 |
| --- | --- | --- | --- | --- | --- | --- |
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | Win / macOS / Linux | [Mihomo](/clients/mihomo/) | 完整支持 | 完整支持 | 支持 | 支持 |
| **[v2rayN](/clients/v2rayn/)** | Win / macOS / Linux | Xray / sing-box / Mihomo | 完整支持 | 完整支持 | 支持 | 支持 |
| **[sing-box](/clients/sing-box/)** | 全平台 | sing-box | 完整支持 | 完整支持 | 支持 | 支持 |
| **[FlClash](/clients/flclash/)** | Android / 桌面端 | [Mihomo](/clients/mihomo/) | 完整支持 | 完整支持 | 支持 | 支持 |
| **[Hiddify](/clients/hiddify/)** | 全平台 | sing-box | 完整支持 | 完整支持 | 支持 | 支持 |
| **[v2rayNG](/clients/v2rayng/)** | Android | Xray-core | 完整支持 | 完整支持 | 支持 | 支持 |
| **[Shadowrocket](/clients/shadowrocket/)** | iOS / iPadOS | 自研内核 | 完整支持 | 完整支持 | 支持 | 支持 |
| **[Stash](/clients/stash/)** | iOS / macOS | Clash 兼容内核 | 完整支持 | 完整支持 | 支持 | 支持 |
| **[Surge](/clients/surge/)** | iOS / macOS | 自研内核 | 完整支持 | 支持（WS） | 内置优化 | 支持 |
| **[Quantumult X](/clients/quantumult-x/)** | iOS / iPadOS | 自研内核 | 完整支持 | 支持（WS） | 有限支持 | 支持 |

如果你需要按操作系统挑选合适的客户端，可以直接进入 [Windows](/platforms/windows/)、[macOS](/platforms/macos/)、[Linux](/platforms/linux/)、[Android](/platforms/android/) 或 [iOS](/platforms/ios/) 专题页查看推荐组合。

## 十、Trojan 常见连接故障与安全排错清单

Trojan 虽然结构简单，但由于深度依赖标准 TLS 基础设施，实际排错时最常出问题的往往不是协议本身，而是 **TLS 证书、SNI 域名与 ALPN 协商**。遇到异常时可以按以下清单逐项检查：

### 1. 警惕 `skip-cert-verify: true`（跳过证书验证）的安全隐患

许多订阅为了图省事（或者使用自签名证书、中转入口与后端域名不一致），会在配置文件里默认写上 `skip-cert-verify: true`。关闭证书校验虽然能让节点勉强连上，但它**彻底废掉了 TLS 防御中间人攻击（MITM）的核心防线**——只要攻击者劫持流量并伪造一张任意证书，客户端就会照单全收，直接把你的 Trojan 密码哈希和所有流量明文拱手相让。

因此，规范的做法是确认服务端配置了受信任机构签发的有效证书，并在客户端正确填写与证书匹配的 **SNI**（`sni` 或 `servername` 字段），保持证书校验开启。

### 2. 连接报 `x509: certificate is valid for A, not B`

这说明你连接的服务器地址（通常是中转入口的 IP 或另一个域名）与远端落地机 TLS 证书上绑定的域名不一致。解决办法并不是盲目跳过证书校验，而是把配置中的 **SNI 字段** 明确设为证书上真实绑定的域名 `A`，同时将连接地址保留为中转入口 IP。

### 3. 握手失败或延迟测试一直超时，但端口能通

重点检查两个参数：

- **ALPN 协商冲突**：部分服务端只开启了 `http/1.1`，或者只开启了 `h2`，如果客户端强制发送不匹配的 ALPN 列表，可能导致 TLS 握手被拒。正常情况下保持默认（如 `["h2", "http/1.1"]` 或留空由内核协商）即可。
- **服务端证书过期**：Let's Encrypt 免费证书有效期只有 90 天，如果服务端自动续期脚本失败导致证书过期，所有开启证书校验的客户端都会在到期那一刻集体断连。

### 4. 网页和视频正常，但语音通话或联机游戏失败

Trojan 协议规范原生支持 UDP over TCP 封装转发（命令字节 `0x03`），但客户端配置文件里必须显式启用 `udp: true`，同时在桌面端遇到不走系统代理的应用时需切换为 **TUN 模式**。如果开启后依然无法建立语音连接，可结合 [常见故障排查指南](/troubleshooting/) 检查本地防火墙、DNS 解析以及出口 [IP 属性](/ip/)。

## 十一、关于 Trojan 的三个高频问答（FAQ）

**问：为什么有的 Trojan 节点端口不是 443，而是 2053、8443 或者五位数的随机端口？**
答：标准直连部署为了最大程度融入正常 HTTPS 流量，通常会占用 443 端口并配合真实网站回落；但在 [公网中转](/network/relay/) 或多节点复用的架构中，中转入口机上往往需要同时映射数十个不同的落地目标，不可能全部挤在同一个 443 端口上，因此入口端口常被分配为高位端口，而数据穿过中转抵达远端落地机后依然走标准 TLS 校验。遇到非 443 端口的 Trojan 节点不必惊慌，只要证书校验与 SNI 配置正确即可正常使用。

**问：同一台服务器上，Trojan 和真实网站（如博客或 Nginx）是怎么共用 443 端口的？**
答：通常有两种工程实现：第一种是让 Trojan 服务端（或 Xray / sing-box 入站）直接监听 443 端口负责终结 TLS，认证通过的流量走代理，未通过的流量通过回落（Fallback）转发给本机 80 或 8080 端口上的 Nginx；第二种则是由前端支持 SNI 分流的 Nginx（`ngx_stream_ssl_preread_module`）或 HAProxy 监听 443 端口，根据握手阶段不同的域名 SNI 将流量分别导向普通网站和 Trojan 后端。

**问：苹果全家桶（iPhone + Mac）日常使用 Trojan，该选哪款客户端最顺手？**
答：如果你追求简单易用、一次性买断成本低，iOS 端选 [Shadowrocket](/clients/shadowrocket/) 搭配 macOS 端的免费开源 [Clash Verge Rev](/clients/clash-verge-rev/) 性价比最高；如果你希望 iOS 和 macOS 完全同步同一套 Clash YAML 规则体系，可以考虑 [Stash](/clients/stash/)；而如果你本身有抓包调试、复杂脚本重写和网关代理等专业需求，[Surge](/clients/surge/) 对 Trojan 的原生支持也极其成熟稳健。

想从全局视角比较所有协议与底层线路的搭配方法，欢迎返回 [网络代理协议百科总览](/protocols/)，或对照阅读 [Shadowsocks 协议详解](/protocols/ss/) 与 [V2Ray / Xray 生态详解](/protocols/v2ray/)。
