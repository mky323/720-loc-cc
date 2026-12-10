/* ============================================================
   工具雷达 · 数据与配置  (720.loc.cc)
   ------------------------------------------------------------
   1) SITE.links —— 三个生态入口（主站 / 羊毛雷达 / TG 客服）
   2) CLIENTS    —— 42 款客户端，链接全部为官方 GitHub / App Store / 官网
   3) TUTORIALS  —— 四类教程：入门 / 导入订阅 / 自建与协议 / 故障排查
   只改本文件即可维护内容，结构与样式不用动。
   ============================================================ */

window.SITE = {
  name: '工具雷达',
  tagline: '客户端 · 教程 · 排障',
  url: 'https://720.loc.cc/',
  updated: '2026-12-10',
  links: {
    main: 'https://10010.loc.cc/',
    free: 'https://look-ai.loc.cc/',
    tg: 'https://t.me/tittwitt827'
  }
};

window.CLIENTS = [
  {name:"Clash Verge Rev", mono:"CVR", badge:"装机必装", tagline:"桌面端首选 Mihomo 客户端", price:"免费", free:true,
   desc:"基于 Tauri 2 构建的现代桌面端 Mihomo (Clash Meta) 客户端，内存占用极低，支持 TUN 虚拟网卡模式、订阅覆写与内核无缝切换。", core:"Mihomo", open:true, protos:["全协议", "TUN"],
   platforms:["Windows", "macOS", "Linux"], metric:"58k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-clash-verge", top:true,
   url:"https://github.com/clash-verge-rev/clash-verge-rev/releases"},
  {name:"Clash (Mihomo 核心)", mono:"MH", badge:"装机必装", tagline:"经典 Clash 规则分流引擎与全平台客户端生态", price:"免费", free:true,
   desc:"规则分流代理鼻祖及官方社区继任 Mihomo (Clash Meta) 核心，全面兼容 YAML 机场订阅、Shadowsocks / VMess / VLESS Reality / Trojan / Hysteria2 / TUIC 协议。", core:"Clash / Mihomo", open:true, protos:["全协议"],
   platforms:["Windows", "macOS", "Linux", "iOS", "Android", "OpenWrt"], metric:"21k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-clash-verge", top:true,
   url:"https://github.com/MetaCubeX/mihomo/releases"},
  {name:"Clash Plus", mono:"CP", badge:"装机必装", tagline:"App Store 免费智能 Clash / Mihomo 代理工具", price:"免费", free:true,
   desc:"基于 Mihomo 核心的智能规则代理客户端，美区 App Store 免费上架无广告，支持一键导入 Clash 机场订阅及 VLESS、VMess、Trojan、Hysteria2 与自动故障切换。", core:"Mihomo (Clash)", open:false, protos:["全协议"],
   platforms:["iOS", "macOS", "Windows", "Android"], metric:"4.6 ★", metricSub:"App Store 热门·App Store", cta:"官方下载", tut:"", top:true,
   url:"https://apps.apple.com/us/app/clash-plus-smart-proxy-tool/id6774378761"},
  {name:"ClashX.Meta", mono:"CXM", badge:"装机必装", tagline:"macOS 原生状态栏轻量 Clash 客户端", price:"免费", free:true,
   desc:"MetaCubeX 官方维护的 macOS 原生 Swift 状态栏客户端，延续经典 ClashX 极简菜单交互并内置最新 Mihomo 内核，支持增强模式（TUN）与一键复制终端代理命令。", core:"Mihomo", open:true, protos:["全协议", "TUN"],
   platforms:["macOS"], metric:"19k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-clash-verge", top:true,
   url:"https://github.com/MetaCubeX/ClashX.Meta/releases"},
  {name:"Shadowrocket", mono:"SR", badge:"装机必装", tagline:"小火箭 · 苹果生态国民级工具", price:"$2.99 买断", free:false,
   desc:"适用于 iPhone、iPad、Apple Silicon Mac 与 Apple TV 的全协议规则代理工具，兼容机场订阅与自建 VLESS Reality / Hysteria2 节点。", core:"自研", open:false, protos:["VLESS", "Hysteria2", "Trojan", "SS"],
   platforms:["iOS", "macOS", "tvOS"], metric:"4.7 ★", metricSub:"美区 App Store·App Store", cta:"官方下载", tut:"t-shadowrocket", top:true,
   url:"https://apps.apple.com/us/app/shadowrocket/id932747118"},
  {name:"v2rayN", mono:"V2N", badge:"装机必装", tagline:"老牌全能多内核桌面客户端", price:"免费", free:true,
   desc:"面向 Windows、macOS 与 Linux 的老牌图形客户端，原生集成 Xray、sing-box 与 Mihomo 多核心，自建 VPS 节点调试与测速神器。", core:"Xray / 多内核", open:true, protos:["VLESS", "VMess", "Trojan", "Hysteria2"],
   platforms:["Windows", "macOS", "Linux"], metric:"79k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-v2rayn", top:true,
   url:"https://github.com/2dust/v2rayN/releases"},
  {name:"FlClash", mono:"FC", badge:"装机必装", tagline:"高颜值跨平台 Mihomo 客户端", price:"免费", free:true,
   desc:"基于 Flutter 与 Mihomo 内核开发的跨平台客户端，界面清爽自适应桌面与安卓手机，支持 WebDAV 云端同步配置与一键 TUN。", core:"Mihomo", open:true, protos:["全协议"],
   platforms:["Windows", "macOS", "Linux", "Android"], metric:"23k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:true,
   url:"https://github.com/chen08209/FlClash/releases"},
  {name:"v2rayNG", mono:"V2NG", badge:"装机必装", tagline:"安卓端最稳 Xray 轻量工具", price:"免费", free:true,
   desc:"Android 平台装机量最高的轻量级 Xray 客户端，完美支持 VLESS XTLS-Vision-Reality、VMess、Trojan、Shadowsocks 与扫码导入。", core:"Xray", open:true, protos:["VLESS", "VMess", "Trojan", "SS"],
   platforms:["Android"], metric:"41k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-v2rayng", top:true,
   url:"https://github.com/2dust/v2rayNG/releases"},
  {name:"Clash Meta for Android", mono:"CMFA", badge:"装机必装", tagline:"CMFA · 安卓官方 Meta 客户端", price:"免费", free:true,
   desc:"MetaCubeX 官方维护的 Android 端 Mihomo 图形客户端，完整兼容最新 Clash Meta 分流规则集、GeoIP/GeoSite 与机场一键导入。", core:"Mihomo", open:true, protos:["全协议"],
   platforms:["Android"], metric:"24k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-cmfa", top:true,
   url:"https://github.com/MetaCubeX/ClashMetaForAndroid/releases"},
  {name:"Mihomo Party (Sparkle)", mono:"MP", badge:"", tagline:"免折腾覆写 · 桌面新锐客户端", price:"免费", free:true,
   desc:"主打开箱即用与可视化 Sub-Store 订阅管理的桌面 Mihomo 客户端，内置深度主题定制、覆写市场与快捷规则编辑。", core:"Mihomo", open:true, protos:["全协议", "覆写"],
   platforms:["Windows", "macOS", "Linux"], metric:"19k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-mihomo-party", top:false,
   url:"https://github.com/mihomo-party-org/mihomo-party/releases"},
  {name:"Hiddify", mono:"HD", badge:"", tagline:"全平台傻瓜式一键连接客户端", price:"免费", free:true,
   desc:"基于 sing-box 核心的全平台免费无广告客户端，一个大按钮即可连接，自动识别 Clash / V2Ray / Sing-box 等几乎所有订阅格式。", core:"sing-box", open:true, protos:["全协议", "Hysteria2"],
   platforms:["Windows", "macOS", "Linux", "iOS", "Android"], metric:"22k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-hiddify", top:false,
   url:"https://github.com/hiddify/hiddify-app/releases"},
  {name:"Karing", mono:"KR", badge:"", tagline:"兼容 Clash 订阅的免费全平台工具", price:"免费", free:true,
   desc:"基于 sing-box 内核且原生兼容 Clash/V2Ray 订阅的高易用客户端，iOS/Apple TV 美区完全免费下载，适合不想付费买小火箭的新手。", core:"sing-box", open:true, protos:["全协议", "Clash 订阅"],
   platforms:["iOS", "Android", "Windows", "macOS", "tvOS"], metric:"6.8k+", metricSub:"GitHub Stars·GitHub / App Store", cta:"官方下载", tut:"t-karing", top:false,
   url:"https://github.com/KaringX/karing/releases"},
  {name:"sing-box", mono:"SB", badge:"", tagline:"SFI / SFA / SFM · 新一代通用代理核心", price:"免费", free:true,
   desc:"SagerNet 出品的高性能通用代理平台官方客户端，iOS / macOS / Apple TV App Store 免费上架，原生支持 Hysteria2、TUIC 与 Reality。", core:"sing-box", open:true, protos:["全协议", "Hysteria2", "TUIC"],
   platforms:["iOS", "Android", "macOS", "tvOS", "Linux"], metric:"24k+", metricSub:"GitHub Stars·官方下载页", cta:"官方下载", tut:"t-singbox", top:false,
   url:"https://sing-box.sagernet.org/zh/clients/"},
  {name:"Stash", mono:"ST", badge:"", tagline:"iOS / Apple TV 原生 Clash 客户端", price:"$3.99 买断", free:false,
   desc:"专为 Apple 生态打造的原生 Clash 配置兼容客户端，无需转换订阅直接导入机场 Clash 规则，Apple TV 客厅电视科学上网神器。", core:"Clash 原生兼容", open:false, protos:["Clash 配置兼容"],
   platforms:["iOS", "macOS", "tvOS"], metric:"4.8 ★", metricSub:"美区 App Store·App Store", cta:"官方下载", tut:"t-ios-paid", top:false,
   url:"https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349"},
  {name:"Quantumult X", mono:"QX", badge:"", tagline:"圈 X · iOS 进阶分流与重写标杆", price:"$7.99 买断", free:false,
   desc:"强大的 iOS / iPadOS / tvOS 网络调试与规则代理工具，支持精细策略组分流、MITM 重写去广告与丰富的第三方脚本生态。", core:"自研", open:false, protos:["SS", "VMess", "Trojan", "重写"],
   platforms:["iOS", "macOS", "tvOS"], metric:"4.8 ★", metricSub:"美区 App Store·App Store", cta:"官方下载", tut:"t-ios-paid", top:false,
   url:"https://apps.apple.com/us/app/quantumult-x/id1443988620"},
  {name:"Loon", mono:"LN", badge:"", tagline:"插件生态丰富 + 新协议跟进快", price:"$5.99 买断", free:false,
   desc:"苹果全平台进阶代理工具，不仅拥有去广告插件一键安装能力，且对 VLESS Reality、Hysteria2 等自建新协议跟进速度极快。", core:"自研", open:false, protos:["VLESS", "Hysteria2", "SS", "Trojan"],
   platforms:["iOS", "macOS", "tvOS"], metric:"4.7 ★", metricSub:"美区 App Store·App Store", cta:"官方下载", tut:"t-ios-paid", top:false,
   url:"https://apps.apple.com/us/app/loon/id1373567447"},
  {name:"Surge 5", mono:"SG", badge:"", tagline:"苹果生态旗舰级网络网关与调试器", price:"$49.99 起", free:false,
   desc:"macOS / iOS / tvOS 殿堂级网络开发与透明网关工具，Mac 版支持充当全屋局域网旁路由（Ponte 内网穿透 + DHCP 网关接管）。", core:"自研", open:false, protos:["SS", "VMess", "Trojan", "网关"],
   platforms:["iOS", "macOS", "tvOS"], metric:"Pro 旗舰", metricSub:"开发者首选·官方网站", cta:"官方下载", tut:"", top:false,
   url:"https://nssurge.com/"},
  {name:"NekoBox for Android", mono:"NB", badge:"", tagline:"安卓极客多协议工具箱", price:"免费", free:true,
   desc:"基于 sing-box 的通用 Android 代理工具，适合自建 VPS 玩家使用 Hysteria2、TUIC、WireGuard、SSH 与链式代理前置中转。", core:"sing-box", open:true, protos:["VLESS", "Hysteria2", "TUIC", "WireGuard"],
   platforms:["Android"], metric:"14k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-nekobox", top:false,
   url:"https://github.com/MatsuriDayo/NekoBoxForAndroid/releases"},
  {name:"OpenClash", mono:"OC", badge:"装机必装", tagline:"OpenWrt 软路由头号图形分流插件", price:"免费", free:true,
   desc:"运行在 OpenWrt 软路由与硬路由上的 Mihomo 透明代理客户端，提供完整的 Fake-IP / Redir-Host 分流、面板控制与多订阅合并。", core:"Mihomo", open:true, protos:["全协议", "透明代理"],
   platforms:["OpenWrt"], metric:"20k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"t-openclash", top:true,
   url:"https://github.com/vernesong/OpenClash/releases"},
  {name:"PassWall / PassWall2", mono:"PW", badge:"", tagline:"软路由轻量高速透明代理插件", price:"免费", free:true,
   desc:"OpenWrt 软路由经典轻量级科学上网插件，CPU 与内存开销极低，支持 Xray 与 sing-box 分流及国内外 DNS 防污染。", core:"Xray / sing-box", open:true, protos:["VLESS", "VMess", "Trojan", "Hysteria2"],
   platforms:["OpenWrt"], metric:"8.2k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/xiaorouji/openwrt-passwall/releases"},
  {name:"Nikki (OpenWrt)", mono:"NK", badge:"", tagline:"新一代极简极速软路由 Mihomo 插件", price:"免费", free:true,
   desc:"针对新版 OpenWrt 23.05 / 24.10 nftables 原生架构编写的新一代轻量 Mihomo 插件，安装干净、启动秒级、性能损耗极小。", core:"Mihomo", open:true, protos:["全协议"],
   platforms:["OpenWrt"], metric:"4.8k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/nikkinikki-org/OpenWrt-nikki/releases"},
  {name:"Clash Mi", mono:"CMI", badge:"装机必装", tagline:"美区免费 · 极简跨平台 Mihomo 客户端", price:"免费", free:true,
   desc:"Karing 团队专为 Mihomo (Clash Meta) 内核打造的新一代极简客户端，iOS / Apple TV 美区完全免费无内购，导入机场 Clash 订阅即开即用。", core:"Mihomo", open:true, protos:["全协议"],
   platforms:["iOS", "Android", "Windows", "macOS", "tvOS"], metric:"4.8 ★", metricSub:"iOS 免费新星·GitHub / App Store", cta:"官方下载", tut:"t-singbox", top:true,
   url:"https://github.com/KaringX/clashmi/releases"},
  {name:"Clash Nyanpasu", mono:"CNP", badge:"", tagline:"高颜值现代动画桌面 Mihomo 工具", price:"免费", free:true,
   desc:"基于 Tauri 与 Material You 设计语言的桌面多内核客户端，支持 Mihomo / Clash Rust 切换、JavaScript/Lua 覆写脚本与丝滑图表监控。", core:"Mihomo / 多内核", open:true, protos:["全协议", "覆写"],
   platforms:["Windows", "macOS", "Linux"], metric:"15k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/libnyanpasu/clash-nyanpasu/releases"},
  {name:"GUI.for.SingBox", mono:"GSB", badge:"", tagline:"桌面端最专业的图形化 sing-box 客户端", price:"免费", free:true,
   desc:"专为 sing-box 核心量身打造的跨平台桌面 GUI，提供完整的可视化规则集路由编排、TUN 网卡接管、机场订阅自动转换与核心在线升级。", core:"sing-box", open:true, protos:["全协议", "Hysteria2"],
   platforms:["Windows", "macOS", "Linux"], metric:"5.6k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/GUI-for-Cores/GUI.for.SingBox/releases"},
  {name:"Surfboard (冲浪板)", mono:"SBD", badge:"", tagline:"安卓端高颜值 Surge 规则兼容客户端", price:"免费", free:true,
   desc:"Android 平台界面最精致的规则代理客户端之一，原生兼容 Surge 订阅配置格式与 VMess / Trojan / Shadowsocks，省电稳定不杀后台。", core:"Surge 兼容核心", open:false, protos:["SS", "VMess", "Trojan", "Surge 兼容"],
   platforms:["Android"], metric:"6.5k+", metricSub:"GitHub Stars·GitHub / Play", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/getsurfboard/surfboard/releases"},
  {name:"Exclave", mono:"EX", badge:"", tagline:"NekoBox 社区活跃继任 · 安卓新协议利器", price:"免费", free:true,
   desc:"原 NekoBox 停更后最活跃的现代化 Android 分支，第一时间跟进 Hysteria2、AnyTLS、ShadowTLS、VLESS Reality 与分应用代理。", core:"sing-box", open:true, protos:["Hysteria2", "AnyTLS", "VLESS Reality"],
   platforms:["Android"], metric:"3.9k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/dyhkwong/Exclave/releases"},
  {name:"Husi (虎兕)", mono:"HS", badge:"", tagline:"SagerNet 生态新一代安卓插件化客户端", price:"免费", free:true,
   desc:"基于最新 sing-box 核心与 Jetpack Compose 重写的 Android 极客客户端，支持 Juicity / NaiveProxy / Mieru 等扩展插件与链式转发。", core:"sing-box", open:true, protos:["VLESS", "Hysteria2", "Juicity"],
   platforms:["Android"], metric:"3.6k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/xchacha20-poly1305/husi/releases"},
  {name:"Egern", mono:"EG", badge:"", tagline:"苹果生态现代 YAML 模块与脚本强将", price:"$3.99 买断", free:false,
   desc:"适用于 iOS、macOS 与 Apple TV 的高性能规则网络工具，采用清晰 YAML 配置并兼容 Surge 模块与小火箭规则，自带丰富去广告组件。", core:"自研", open:false, protos:["规则模块", "YAML"],
   platforms:["iOS", "macOS", "tvOS"], metric:"4.8 ★", metricSub:"美区 App Store·App Store", cta:"官方下载", tut:"", top:false,
   url:"https://apps.apple.com/us/app/egern/id1616105820"},
  {name:"OneClick", mono:"1C", badge:"", tagline:"美区永久免费 · 零门槛 iOS 备用客户端", price:"免费", free:true,
   desc:"美区 App Store 免费下载的轻量级苹果代理工具，无广告免内购，支持扫码或粘贴导入 Trojan / VMess / Shadowsocks 机场订阅。", core:"自研", open:false, protos:["Trojan", "VMess", "SS"],
   platforms:["iOS", "macOS", "Android"], metric:"4.5 ★", metricSub:"美区免费工具·App Store", cta:"官方下载", tut:"", top:false,
   url:"https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197"},
  {name:"Potatso", mono:"PT", badge:"", tagline:"老牌无广告免费 iOS 轻量节点工具", price:"免费", free:true,
   desc:"苹果生态经典全免费无广告网络代理客户端，界面干净纯粹，适合快速测试自建 Shadowsocks / SSR 节点与轻度分流。", core:"自研", open:false, protos:["SS", "SSR"],
   platforms:["iOS", "macOS"], metric:"4.6 ★", metricSub:"美区免费工具·App Store", cta:"官方下载", tut:"", top:false,
   url:"https://apps.apple.com/us/app/potatso/id1239860606"},
  {name:"v2rayA", mono:"V2A", badge:"", tagline:"Linux 服务器 / 群晖飞牛 NAS 透明代理神器", price:"免费", free:true,
   desc:"专为 Linux、Docker、群晖/飞牛 NAS 与旁路由设计的 Web 图形面板客户端，浏览器打开即可完成全局透明代理与分流设置。", core:"Xray / V2Ray", open:true, protos:["VLESS", "VMess", "Trojan", "SS"],
   platforms:["Linux", "OpenWrt"], metric:"13k+", metricSub:"GitHub Stars·GitHub / Docker", cta:"官方下载", tut:"t-v2raya", top:false,
   url:"https://github.com/v2rayA/v2rayA/releases"},
  {name:"HomeProxy", mono:"HP", badge:"", tagline:"ImmortalWrt 官方现代软路由 sing-box 插件", price:"免费", free:true,
   desc:"ImmortalWrt 官方团队针对最新 OpenWrt fw4 (nftables) 打造的原生 sing-box 透明分流插件，配置直观、内核精简极速。", core:"sing-box", open:true, protos:["全协议", "Hysteria2"],
   platforms:["OpenWrt"], metric:"4.3k+", metricSub:"GitHub Stars·GitHub Repo", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/immortalwrt/homeproxy"},
  {name:"Tailscale", mono:"TS", badge:"装机必装", tagline:"VPS 一键变身专属出口 VPN + 异地组网神器", price:"免费 (个人100台)", free:true,
   desc:"基于 WireGuard 的零配置虚拟组网工具：在海外 VPS 开启 Exit Node 后，手机电脑点一下即可走该 VPS 原生 IP 上网，同时打通家里 NAS。", core:"WireGuard 组网", open:true, protos:["WireGuard", "出口节点"],
   platforms:["Windows", "macOS", "iOS", "Android", "Linux", "tvOS", "OpenWrt"], metric:"22k+", metricSub:"自建VPS必装·官方全平台下载", cta:"官方下载", tut:"", top:true,
   url:"https://tailscale.com/download"},
  {name:"WireGuard", mono:"WG", badge:"", tagline:"内核级极速加密 VPN 隧道官方客户端", price:"免费", free:true,
   desc:"现代操作系统内核级轻量级 VPN 协议官方全平台客户端，握手毫秒级、漫游切网不断连，自建海外解锁落地与回国回家隧道标配。", core:"WireGuard 内核", open:true, protos:["WireGuard"],
   platforms:["Windows", "macOS", "iOS", "Android", "Linux", "OpenWrt"], metric:"官方标杆", metricSub:"全平台覆盖·官方网站", cta:"官方下载", tut:"", top:false,
   url:"https://www.wireguard.com/install/"},
  {name:"Sub-Store", mono:"SS", badge:"", tagline:"多机场与自建 VPS 节点聚合订阅转换中心", price:"免费", free:true,
   desc:"玩转多家机场 + 自建 VPS 节点的终极订阅管理面板，支持合并多份订阅、正则重命名国旗倍率、Emoji 美化并一键输出给任意客户端。", core:"订阅转换中枢", open:true, protos:["订阅转换"],
   platforms:["Linux", "macOS", "Windows", "iOS", "OpenWrt"], metric:"7.5k+", metricSub:"GitHub Stars·GitHub / Docker", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/sub-store-org/Sub-Store/releases"},
  {name:"V2Box", mono:"VB", badge:"", tagline:"苹果 / 安卓双端免费高分多协议客户端", price:"免费", free:true,
   desc:"美区 App Store 4.7 高分免费无内购工具，同时覆盖 iOS、macOS 与 Android，支持 VLESS Reality、VMess、Trojan、Hysteria2 节点与机场订阅导入。", core:"Xray / 多协议", open:false, protos:["VLESS Reality", "VMess", "Trojan", "Hysteria2"],
   platforms:["iOS", "macOS", "Android"], metric:"4.7 ★", metricSub:"美区免费高分·App Store", cta:"官方下载", tut:"", top:false,
   url:"https://apps.apple.com/us/app/v2box-v2ray-client/id6446814690"},
  {name:"Streisand", mono:"STR", badge:"", tagline:"iOS 美区免费无广告 Reality / Hysteria2 利器", price:"免费", free:true,
   desc:"苹果生态口碑极佳的免费无广告规则代理客户端，对自建 VPS 常用的 VLESS XTLS-Reality、Hysteria2、TUIC、WireGuard 与订阅分组支持完善。", core:"Xray / sing-box", open:false, protos:["VLESS Reality", "Hysteria2", "TUIC"],
   platforms:["iOS", "macOS"], metric:"4.4 ★", metricSub:"美区免费工具·App Store", cta:"官方下载", tut:"", top:false,
   url:"https://apps.apple.com/us/app/streisand/id6450534064"},
  {name:"NekoRay (NekoBox PC)", mono:"NR", badge:"", tagline:"Windows / Linux 极客链式转发桌面客户端", price:"免费", free:true,
   desc:"基于 Qt 与 sing-box 核心的轻量桌面代理工具，擅长配置「机场中转前置 + 海外家宽 VPS 落地」链式代理、TUN 虚拟网卡与批量节点真延迟测速。", core:"sing-box", open:true, protos:["全协议", "链式代理"],
   platforms:["Windows", "Linux"], metric:"15k+", metricSub:"GitHub Stars·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/MatsuriDayo/nekoray/releases"},
  {name:"AmneziaVPN", mono:"AZ", badge:"", tagline:"填入 VPS 密码即可全自动部署抗封锁自建 VPN", price:"免费", free:true,
   desc:"专为海外 VPS 玩家设计的开源自建 VPN 神器：无需手敲命令行，填入 VPS IP 与 SSH 密码即可自动部署 Xray Reality / AmneziaWG 抗识别协议并一键连接。", core:"AmneziaWG / Xray", open:true, protos:["AmneziaWG", "VLESS Reality"],
   platforms:["Windows", "macOS", "Linux", "iOS", "Android"], metric:"7.8k+", metricSub:"自建VPS利器·GitHub Releases", cta:"官方下载", tut:"", top:false,
   url:"https://github.com/amnezia-vpn/amnezia-client/releases"},
  {name:"Outline", mono:"OL", badge:"", tagline:"Google Jigsaw 孵化 · 极简自建 Shadowsocks VPN", price:"免费", free:true,
   desc:"由 Google Jigsaw 团队开源孵化的自建服务器 VPN 工具，两分钟在 VPS 生成专属访问密钥（ss://），全平台客户端一键连接，非常适合团队与家人共享。", core:"Shadowsocks", open:true, protos:["Shadowsocks"],
   platforms:["Windows", "macOS", "Linux", "iOS", "Android"], metric:"官方开源", metricSub:"Jigsaw 出品·官方网站", cta:"官方下载", tut:"", top:false,
   url:"https://getoutline.org/zh-CN/get-started/#step-3"},
  {name:"OpenVPN Connect", mono:"OV", badge:"", tagline:"企业远程内网与云主机标准 VPN 官方客户端", price:"免费", free:true,
   desc:"OpenVPN 官方维护的全平台客户端，广泛用于海外云服务器私有 VPC 组网、企业远程办公网关及标准 .ovpn 配置文件一键导入。", core:"OpenVPN 协议", open:false, protos:["OpenVPN"],
   platforms:["Windows", "macOS", "Linux", "iOS", "Android"], metric:"4.8 ★", metricSub:"行业通用标准·官方网站", cta:"官方下载", tut:"", top:false,
   url:"https://openvpn.net/client/"},
  {name:"Passepartout", mono:"PPA", badge:"", tagline:"Apple 全家桶原生开源 WireGuard & OpenVPN 客户端", price:"免费", free:true,
   desc:"专为 iPhone、iPad、Mac 与 Apple TV 原生打造的开源轻量 VPN 客户端，支持 iCloud 自动同步配置与按 Wi-Fi / 蜂窝网络智能按需重连。", core:"WireGuard / OpenVPN", open:true, protos:["WireGuard", "OpenVPN"],
   platforms:["iOS", "macOS", "tvOS"], metric:"4.8 ★", metricSub:"Apple 生态精品·App Store", cta:"官方下载", tut:"", top:false,
   url:"https://apps.apple.com/us/app/passepartout-vpn-client/id1433648537"},
];
/* ============================================================
   教程内容 · 按四类归档
   结构：{ id, cat, title, sub, tag, mins, steps: [[标题, 说明]…], note, links: [[文字, 链接]…] }
   ============================================================ */

window.TUTORIAL_CATS = [
  { id: 'start',  label: '入门新手',   icon: '01', note: '第一次用代理：名词、流程、订阅与被墙常识' },
  { id: 'import', label: '导入订阅',   icon: '02', note: '各客户端一步步导入机场 / 自建订阅' },
  { id: 'self',   label: '自建与协议', icon: '03', note: '协议差异、内核、三网线路与买前买后验机' },
  { id: 'fix',    label: '故障排查',   icon: '04', note: '延迟、证书、地区解锁、掉线与全部超时' }
];

window.TUTORIALS = [

  /* ---------------- 01 入门新手 ---------------- */
  {
    id: 't-what', cat: 'start', tag: '新手必读', mins: '3 分钟',
    title: '代理、机场、自建 VPS：先分清三件事',
    sub: '你买的到底是什么，为什么还要单独装一个客户端',
    steps: [
      ['代理客户端只管「怎么走」', '装在本机的软件，把符合条件的流量按规则送进隧道。它本身不卖线路，也不提供节点。'],
      ['机场 = 现成的订阅服务', '按月或按量卖线路，给你一条订阅链接，里面是几十个节点。上手最快，但线路质量与跑路风险由商家决定。'],
      ['自建 VPS = 自己搭一条线', '自己买一台海外服务器，用 Xray 或 sing-box 搭协议。IP 独享、协议可控，年付从十几美元起，代价是要会一点 SSH。'],
      ['怎么选', '只想稳定上网、看流媒体、临时用 → 先买机场；要固定出口 IP、跑 AI、跨境电商、长期落地 → 自建。'],
      ['也可以两个都要', '机场兜底、自建做主线路，客户端里同时导入两套订阅，用规则分流各走各的。']
    ],
    note: '客户端和线路是分开的：换机场不用换客户端，换客户端也不用重新买订阅。',
    links: [['去主站看 VPS 与机场', 'https://10010.loc.cc/']]
  },
  {
    id: 't-3steps', cat: 'start', tag: '新手必读', mins: '5 分钟',
    title: '三步上线：订阅 → 客户端 → 导入',
    sub: '从零到能打开网页，最快的一条路径',
    steps: [
      ['第一步：拿到订阅链接', '服务商后台一般给三条：Clash（YAML）、sing-box、通用（V2Ray / base64）。不确定就选 Clash，兼容的客户端最多。'],
      ['第二步：装对应客户端', 'Windows / macOS 用 Clash Verge Rev，iPhone 用 Shadowrocket 或 Karing，Android 用 v2rayNG / CMFA，软路由用 OpenClash。'],
      ['第三步：导入并连接', '把链接粘进客户端的「订阅 / 配置」页 → 更新 → 选中一个节点 → 桌面端打开系统代理，手机端点 VPN 开关。'],
      ['验收', '浏览器打开任意 IP 查询页，出口变成节点所在国家，并能打开 Google，即成功。打不开就看「故障排查」里的「连上了但网页打不开」。']
    ],
    note: '手机第一次连接会弹出「添加 VPN 配置」，必须允许，否则客户端拿不到任何流量。',
    links: [['01 · 客户端下载', '#clients'], ['导入订阅教程', '#tutorials']]
  },
  {
    id: 't-sub-link', cat: 'start', tag: '安全', mins: '3 分钟',
    title: '订阅链接与二维码：复制、更新、别外泄',
    sub: '一条链接就是账号密码，截图前先想一想',
    steps: [
      ['订阅链接等同账号密码', '末尾通常带一长串 token，公开分享等于把流量额度送给别人用，还可能被同时在线挤掉。'],
      ['二维码只是图形版', '机场的「一键导入」按钮本质也是把同一条链接交给客户端，导入后浏览器并不会留下记录。'],
      ['同一账号常有多种格式', 'Clash 订阅给 Mihomo 系客户端，sing-box 订阅给 sing-box / Hiddify，通用订阅是 base64 节点列表。格式不对会显示 0 个节点。'],
      ['更新会覆盖本地改动', '自己加的自定义节点，建议单独建配置，或写进客户端的覆写里维护。'],
      ['订阅被墙时怎么办', '客户端连订阅都更新不了：先连上一个可用节点，或用手机流量、换网络再点更新。']
    ],
    note: '不要发机场后台截图到群里，token 常常就露在二维码旁边那行链接里。',
    links: []
  },
  {
    id: 't-choose', cat: 'start', tag: '决策表', mins: '4 分钟',
    title: '按设备选客户端（一张决策表）',
    sub: '别装五个客户端，一个设备只留一个主客户端',
    steps: [
      ['Windows', 'Clash Verge Rev（首选，TUN + 覆写）／ v2rayN（自建多内核调试）／ FlClash（颜值党）。'],
      ['macOS', 'Clash Verge Rev、Mihomo Party（现名 Clash Party）、ClashX.Meta（极简菜单栏）。'],
      ['iPhone / iPad', 'Shadowrocket（$2.99 买断，协议最全）／ Karing、sing-box、Clash Mi（美区免费替代）。'],
      ['Android', 'v2rayNG（轻）、Clash Meta for Android（跟桌面同一套规则）、FlClash、NekoBox（进阶新协议）。'],
      ['OpenWrt 软路由', 'OpenClash（功能全）／ Nikki（轻量）／ PassWall（省资源），选一个装，别叠加。'],
      ['Apple TV / Linux', 'Apple TV：sing-box、Stash、Loon、Clash Mi；Linux / NAS：v2rayA（浏览器面板）。']
    ],
    note: '多个客户端同时开 TUN 会互相抢路由，表现为「明明连上了却时快时慢」或直接断网。',
    links: [['去 01 · 客户端下载', '#clients']]
  },
  {
    id: 't-rules', cat: 'start', tag: '进阶', mins: '5 分钟',
    title: '规则分流、Fake-IP 与 TUN：三个必懂的开关',
    sub: '理解这三个词，九成的「国内网站也走代理」都能自己修',
    steps: [
      ['规则分流', '按域名 / IP 决定直连还是走代理。国内站点直连省延迟，国外走节点，这一层决定了你日常体感快不快。'],
      ['Fake-IP 与 Redir-Host', 'Fake-IP 先返回一个假地址给应用，按域名规则转发，解析快、分流准；Redir-Host 更接近传统 DNS，兼容性好但更容易被污染。'],
      ['TUN 模式', '虚拟网卡接管全系统流量，能代理不认系统代理的程序（游戏、Docker、部分 IDE），需要管理员权限或安装系统服务。'],
      ['系统代理', '只影响懂系统代理设置的程序（浏览器、多数桌面软件），更轻量，不碰其他流量，排障时可以先切回它。'],
      ['GEOIP / GEOSITE', '规则集决定「哪些算国内」。更新规则集能修好国内网站绕路、App 登录失败这类问题。']
    ],
    note: '手机上没有系统代理的概念，客户端开机即用 VPN 接口接管，等价于桌面端的 TUN。',
    links: []
  },

  /* ---------------- 02 导入订阅 ---------------- */
  {
    id: 't-clash-verge', cat: 'import', tag: 'Win / Mac / Linux', mins: '4 分钟',
    title: 'Clash Verge Rev：桌面端首选',
    sub: 'Mihomo 内核 + TUN + 订阅覆写，Windows / macOS / Linux 通用',
    steps: [
      ['下载安装', '到 GitHub Releases 选对应安装包：Windows 用 .exe，macOS 用 .dmg（Apple Silicon 与 Intel 分开），Linux 用 .deb 或 .AppImage。'],
      ['导入订阅', '左侧「订阅」→ 顶部「新建」→ 粘贴订阅链接 → 导入。成功后卡片显示节点数与到期时间。'],
      ['选节点', '点一下配置卡片选中，回到「代理」页，选延迟最低的节点，或用「自动选择」分组让它自己挑。'],
      ['打开代理', '「设置 → 系统设置」打开系统代理；要用 TUN，先在「服务模式」里安装服务，再打开 TUN 模式。'],
      ['更新', '订阅页点卡片右侧刷新图标更新节点；规则集在「设置 → 订阅」里单独更新。']
    ],
    note: 'Windows 首次开 TUN 会要求安装服务并重启客户端；macOS 需要在「隐私与安全性」里允许系统扩展。',
    links: [['GitHub Releases 下载', 'https://github.com/clash-verge-rev/clash-verge-rev/releases']],
    clients: ['Clash Verge Rev']
  },
  {
    id: 't-mihomo-party', cat: 'import', tag: 'Win / Mac / Linux', mins: '3 分钟',
    title: 'Mihomo Party / Clash Party：开箱即用',
    sub: '可视化订阅管理 + 覆写市场，适合不想手改 YAML 的人',
    steps: [
      ['下载安装', '官网或 GitHub Releases 下载，Windows / macOS / Linux 都有安装包。'],
      ['导入订阅', '左侧「订阅管理」→「新建」→ 粘贴 Clash 订阅链接 → 保存 → 点「应用」。'],
      ['连接', '「代理」页选节点；「设置」里打开系统代理，要全局接管就开 TUN（首次会引导安装服务）。'],
      ['用覆写维护自定义', '「覆写」里可以给订阅加规则、改 DNS，机场更新订阅时不会把这些改动冲掉。']
    ],
    note: 'Mihomo Party 已更名为 Clash Party，两个名字是同一个项目，旧版本仍可继续使用。',
    links: [['GitHub Releases 下载', 'https://github.com/mihomo-party-org/mihomo-party/releases']],
    clients: ['Mihomo Party (Sparkle)']
  },
  {
    id: 't-v2rayn', cat: 'import', tag: 'Windows', mins: '4 分钟',
    title: 'v2rayN：Windows 自建调试神器',
    sub: '多内核切换，看真实延迟、测单个节点最方便',
    steps: [
      ['下载运行', '下载压缩包解压（Windows 需先装 .NET Desktop Runtime），双击 v2rayN.exe。'],
      ['添加订阅', '「订阅」分组 →「订阅设置」→「添加」→ 备注随意，地址粘贴订阅链接 → 确定。'],
      ['更新订阅', '顶部「订阅」→「更新订阅（不通过代理）」，成功后左侧出现节点列表。'],
      ['启用', '右键节点 →「设为活动服务器」；托盘图标右键 →「系统代理」→「自动配置系统代理」。'],
      ['全局接管', '设置里打开 TUN 模式（需管理员），并按需在「内核」里切 sing-box 或 Xray。']
    ],
    note: 'Hysteria2 需要切到 sing-box 内核；测速用「测试服务器真连接延迟」，比 ping 更接近实际体验。',
    links: [['GitHub Releases 下载', 'https://github.com/2dust/v2rayN/releases']],
    clients: ['v2rayN']
  },
  {
    id: 't-v2rayng', cat: 'import', tag: 'Android', mins: '3 分钟',
    title: 'v2rayNG：安卓最轻的主力',
    sub: '占用小、启动快，扫码或订阅都行',
    steps: [
      ['安装', 'GitHub Releases 下载 arm64-v8a 的 APK 安装（不确定架构就选 universal）。'],
      ['添加订阅', '左上角菜单 →「订阅分组设置」→ 右上「+」→ 填备注与订阅链接 → 返回。'],
      ['更新', '点右上「⋮」→「更新订阅」，回主界面能看到节点列表。'],
      ['连接', '点一个节点选中，再点右下角圆形按钮，系统请求 VPN 权限时允许。'],
      ['分应用代理', '设置里开启后，可以只让指定 App 走代理，其余直连。']
    ],
    note: '订阅更新失败多数是当前网络被墙：先连上一个可用节点，或切到移动数据再更新。',
    links: [['GitHub Releases 下载', 'https://github.com/2dust/v2rayNG/releases']],
    clients: ['v2rayNG']
  },
  {
    id: 't-cmfa', cat: 'import', tag: 'Android', mins: '3 分钟',
    title: 'Clash Meta for Android（CMFA）',
    sub: '和桌面 Clash 同一套规则，配置可以直接搬',
    steps: [
      ['安装', 'GitHub Releases 下载 universal APK 安装。'],
      ['导入配置', '「配置」→ 右下「+」→「从 URL 导入」→ 粘贴 Clash 订阅链接 → 保存。'],
      ['选中并连接', '点一下刚导入的配置使其选中，「代理」页选节点，再点顶部启动按钮，允许 VPN 权限。'],
      ['路由模式', '「设置 → 网络」里选 VPN（全局接管）或「仅代理」（配合其他代理工具）。']
    ],
    note: 'CMFA 与 Clash Verge 共用 Mihomo 内核，YAML 规则、覆写语法完全一致，可以在两边复用同一份配置。',
    links: [['GitHub Releases 下载', 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases']],
    clients: ['Clash Meta for Android']
  },
  {
    id: 't-shadowrocket', cat: 'import', tag: 'iPhone / iPad', mins: '4 分钟',
    title: 'Shadowrocket（小火箭）：iOS 首选',
    sub: '$2.99 买断，协议覆盖最全，订阅/扫码都能导',
    steps: [
      ['购买安装', '用美区 Apple ID 在 App Store 购买并安装，同账号的 iPhone / iPad / Mac 都能装。'],
      ['添加订阅', '右上角「+」→ 类型选「Subscribe」→ URL 粘贴订阅链接 → 右上「保存」。'],
      ['更新并选节点', '首页左滑订阅条目点「更新」，节点出现后点一下选中。'],
      ['连接', '打开顶部「未连接」开关，首次会要求添加 VPN 配置，允许。'],
      ['按规则分流', '「设置」里可开「始终开启 VPN」；「全局路由」选「配置」（按规则）或「代理」（全走代理）。']
    ],
    note: '机场只给 sing-box 或通用订阅也能用：扫单个节点二维码或粘贴 vless:// / hy2:// 链接即可，不一定要 Clash 格式。',
    links: [['App Store 页面', 'https://apps.apple.com/us/app/shadowrocket/id932747118']],
    clients: ['Shadowrocket']
  },
  {
    id: 't-singbox', cat: 'import', tag: 'iOS / macOS / tvOS', mins: '3 分钟',
    title: 'sing-box（SFI / SFM）：官方免费客户端',
    sub: 'Apple 全平台免费，原生支持 Hysteria2 与 Reality',
    steps: [
      ['安装', 'iOS / macOS / Apple TV 从 App Store 免费安装（SFI / SFM）；Android 用 SFA，桌面可用 GUI.for.SingBox。'],
      ['导入配置', '「配置」→「新建配置」→「从 URL 导入」或「扫描二维码」。'],
      ['启动', '保存后回到首页点「启动」，允许 VPN 权限。'],
      ['自定义', '需要精细规则时导入完整 JSON 配置；机场一般会单独提供 sing-box 专用订阅。']
    ],
    note: '官方客户端同时只加载「生效中」的那份配置，多份配置要手动切换；新协议支持比 Clash 系更快。',
    links: [['官方客户端下载页', 'https://sing-box.sagernet.org/zh/clients/']],
    clients: ['sing-box', 'Clash Mi']
  },
  {
    id: 't-hiddify', cat: 'import', tag: '全平台', mins: '2 分钟',
    title: 'Hiddify：一个按钮搞定',
    sub: '自动识别 Clash / V2Ray / sing-box 三种订阅格式',
    steps: [
      ['安装', 'GitHub Releases 下载对应系统安装包，Windows / macOS / Linux / iOS / Android 都有。'],
      ['添加配置', '打开后点「+」→「从剪贴板添加」或「添加订阅链接」→ 粘贴 → 保存。'],
      ['连接', '首页选中配置，点中间大按钮，允许 VPN 权限。'],
      ['模式', '「设置」里可选全局 / 规则模式，也能改 DNS 与分应用代理。']
    ],
    note: '新手最省事的跨平台选择：不用纠结订阅格式，它自己会认。',
    links: [['GitHub Releases 下载', 'https://github.com/hiddify/hiddify-app/releases']],
    clients: ['Hiddify']
  },
  {
    id: 't-nekobox', cat: 'import', tag: 'Android', mins: '4 分钟',
    title: 'NekoBox / Exclave：安卓进阶玩法',
    sub: '链式代理、分应用、Hysteria2 与 AnyTLS 都能玩',
    steps: [
      ['安装', 'NekoBox for Android：GitHub Releases 下载；要更新更快的新协议支持，可换社区分支 Exclave 或 Husi。'],
      ['添加订阅', '右侧「+」→「新建分组」→ 类型选「订阅」→ 填链接 → 保存后点分组右侧刷新图标。'],
      ['连接', '点节点选中，右下角按钮连接，允许 VPN 权限。'],
      ['链式代理', '「设置」里配置「前置代理 + 落地」：机场节点做前置，自建 VPS 做落地，适合需要干净出口的场景。']
    ],
    note: 'NekoBox 官方版已停止更新，新协议优先在 Exclave / Husi 上支持。',
    links: [['NekoBox Releases', 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases'], ['Exclave Releases', 'https://github.com/dyhkwong/Exclave/releases']],
    clients: ['NekoBox for Android', 'Exclave']
  },
  {
    id: 't-openclash', cat: 'import', tag: 'OpenWrt', mins: '6 分钟',
    title: 'OpenClash：软路由全屋接管',
    sub: '一次配好，家里所有设备都不用再装客户端',
    steps: [
      ['安装依赖', 'OpenWrt「系统 → 软件包」补齐依赖，或上传 ipk 安装，装完重启路由器。'],
      ['添加订阅', '「服务 → OpenClash → 配置文件订阅」→ 添加订阅 → 粘贴链接 → 保存。'],
      ['更新并启用', '点「更新配置」，选中刚下载的配置文件，点「启用」。'],
      ['运行模式', '「运行设置」里选 Fake-IP 或 Redir-Host，「应用设置」后启动。'],
      ['更新规则集', '「插件设置 → 规则集」更新 GEOIP / GEOSITE，避免国内站点误走代理。']
    ],
    note: '软路由是全局接管：先在电脑上验证这台路由的代理网络正常，再启用给全家用，避免一次配错全家断网。',
    links: [['GitHub Releases 下载', 'https://github.com/vernesong/OpenClash/releases']],
    clients: ['OpenClash']
  },
  {
    id: 't-ios-paid', cat: 'import', tag: 'iOS 进阶', mins: '5 分钟',
    title: 'Stash / Quantumult X / Loon：iOS 进阶三件套',
    sub: '策略组、重写、去广告，机场订阅怎么导入',
    steps: [
      ['购买安装', 'App Store 购买：Stash $3.99、Quantumult X $7.99、Loon $5.99，都支持 iPhone / iPad / Apple TV（以商店说明为准）。'],
      ['导入订阅', 'Stash：「配置」页右上「+」粘贴 Clash 配置链接；QX：「设置 → 订阅」添加后点更新；Loon：「配置」页「+」添加订阅。'],
      ['连接', '选中配置后回首页打开开关，允许 VPN 权限。'],
      ['策略组', '在「策略」里选自动 / 手动分组，也可以给单个域名指定出口。']
    ],
    note: 'QX 与 Loon 的配置语法与 Clash 不同：机场只给 Clash 订阅时，先用 Sub-Store 转一份再导入。',
    links: [['Stash', 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349'], ['Quantumult X', 'https://apps.apple.com/us/app/quantumult-x/id1443988620'], ['Loon', 'https://apps.apple.com/us/app/loon/id1373567447']],
    clients: ['Stash', 'Quantumult X', 'Loon']
  },
  {
    id: 't-v2raya', cat: 'import', tag: 'Linux / NAS', mins: '5 分钟',
    title: 'v2rayA：NAS 与 Linux 的网页面板',
    sub: '浏览器里点几下，群晖 / 飞牛 / 小主机都能当代理网关',
    steps: [
      ['部署', 'Docker 一条命令起容器（需要 NET_ADMIN 权限），或按官方脚本安装到 Linux。'],
      ['建管理员', '浏览器打开面板地址，创建管理员账号并登录。'],
      ['添加订阅', '「订阅」→ 新建订阅 → 粘贴链接 → 保存并更新。'],
      ['启动内核', '「节点」里选节点，「导入」到运行配置，点「启动」。'],
      ['模式', '「设置」里选透明代理或系统代理；局域网设备把网关 / 代理指向这台机器即可。']
    ],
    note: '群晖 / 飞牛 NAS 用 v2rayA 最省事：一次部署，全屋设备填 NAS 的 IP 当代理就能用。',
    links: [['GitHub / Docker 说明', 'https://github.com/v2rayA/v2rayA/releases']],
    clients: ['v2rayA']
  },
  {
    id: 't-karing', cat: 'import', tag: 'iOS / 全平台', mins: '3 分钟',
    title: 'Karing：不想买小火箭的免费替代',
    sub: '美区免费、兼容 Clash 与 sing-box 订阅',
    steps: [
      ['安装', '美区 App Store 免费下载（iOS / Apple TV），桌面与安卓版在 GitHub Releases。'],
      ['导入', '「配置」→「添加配置」→ 从 URL、二维码或剪贴板导入订阅。'],
      ['连接', '选中配置，回首页点连接，允许 VPN 权限。'],
      ['自动化', '设置里可开「自动更新订阅」与「按规则路由」。']
    ],
    note: '兼容 Clash 与 sing-box 订阅，是 iOS 上最接近 Shadowrocket 体验的免费选择。',
    links: [['GitHub Releases 下载', 'https://github.com/KaringX/karing/releases']],
    clients: ['Karing']
  },

  /* ---------------- 03 自建与协议 ---------------- */
  {
    id: 't-proto', cat: 'self', tag: '协议科普', mins: '6 分钟',
    title: '协议对比：VLESS Reality / Hysteria2 / Trojan / SS',
    sub: '什么网络环境配什么协议，别一上来就选错',
    steps: [
      ['VLESS + Reality', '不需要证书，借用真实网站的 TLS 指纹伪装，抗主动探测，目前最主流的自建方案。服务端配 dest / SNI，客户端导入链接即用。'],
      ['Hysteria2', '基于 QUIC / UDP，弱网与高丢包下速度优势明显；缺点是 UDP 被 QoS 或封禁时直接不可用。'],
      ['Trojan', '走标准 TLS，需要自己的域名和证书，伪装成普通 HTTPS 站点，配置简单、稳定性好。'],
      ['Shadowsocks / SS2022', '轻量、开销小、兼容性最好；特征明显，长期高强度使用容易被识别。'],
      ['VMess', '老牌协议，Xray / V2Ray 生态最广，但已有较多识别特征，新部署不建议首选。'],
      ['TUIC / AnyTLS', 'QUIC 系与 TLS 伪装系的新选择，对客户端内核版本要求较高。'],
      ['WireGuard / OpenVPN', '标准 VPN，不适合穿透封锁，但适合组网（Tailscale）与访问自有内网。']
    ],
    note: '一台机器可以同时跑多个协议、多个端口；协议越新，对客户端版本要求越高，先确认你的客户端支持再部署。',
    links: [['去主站选一台 VPS', 'https://10010.loc.cc/#vps']]
  },
  {
    id: 't-core', cat: 'self', tag: '内核', mins: '4 分钟',
    title: 'Mihomo / sing-box / Xray：客户端能力由内核决定',
    sub: '「不支持的协议」多半是内核版本问题，不是客户端坏了',
    steps: [
      ['内核决定协议', '客户端支持哪些协议，由它内置的内核决定，跟客户端名字关系不大。'],
      ['Mihomo（原 Clash Meta）', 'YAML 配置 + 规则分流，支持 SS / VMess / VLESS / Trojan / Hysteria2 / TUIC，机场订阅最通用。'],
      ['sing-box', '新一代通用内核，原生支持 Hysteria2 / TUIC / Reality 等新协议，配置是 JSON，规则表达力强。'],
      ['Xray', 'VLESS / Reality 的主力实现，性能好，但不支持 Hysteria2（需要 sing-box 内核配合）。'],
      ['多内核客户端', 'v2rayN、NekoRay 可以在设置里切换内核，从而获得不同的协议支持。']
    ],
    note: '遇到「导入失败 / 不支持的协议」，先看客户端内核版本，再考虑换客户端。',
    links: [['sing-box 官方客户端', 'https://sing-box.sagernet.org/zh/clients/']]
  },
  {
    id: 't-line', cat: 'self', tag: '线路', mins: '5 分钟',
    title: '三网回国线路：CN2 GIA / AS9929 / CMIN2',
    sub: '先看自家宽带是哪家，再选对应优化线路',
    steps: [
      ['电信', '认 CN2 GIA（路由里出现 59.43），晚高峰最稳、价格最高；典型是搬瓦工 DC6/DC9、DMIT Pro。次选 AS9929 / CMIN2。'],
      ['联通', '国际出口最友好：AS9929 / CUII、AS4837 性价比高，日本软银（SoftBank）晚高峰也稳。'],
      ['移动', '亚太优先：香港 / 日本 CMI 直连通常 30~60ms，美西选 CMIN2 回程，大带宽性价比高。'],
      ['普通 163 与国际 BGP', '便宜，但晚高峰容易丢包，适合做备份线路或对延迟不敏感的业务。'],
      ['双 ISP / 住宅 IP', '出口更像真实家庭宽带，跑 AI、流媒体、跨境账号更少被风控，价格通常高一些。'],
      ['别只看配置', '同样 2 核 2G，线路不同体感能差十倍；选机先看线路，再看硬件。']
    ],
    note: '测试 IP 只代表那个 IP：同机房不同段质量可能差很多，下单前问清楚是否同段。',
    links: [['主站按线路筛选 VPS', 'https://10010.loc.cc/#vps']]
  },
  {
    id: 't-testip', cat: 'self', tag: '买前必做', mins: '4 分钟',
    title: '买前测延迟：用 ITDOG 看晚高峰丢包',
    sub: '商家的宣传图不算数，自己测一遍最省事',
    steps: [
      ['拿到测试 IP', '问商家要「测试 IP」，不要只看宣传截图与测速图。'],
      ['全国三网 Ping', '打开 ITDOG（itdog.cn），填入测试 IP，选电信 / 联通 / 移动多省份节点做 Ping 与 TCPing。'],
      ['看晚高峰', '重点看 20:00–23:00 的丢包率：稳定线路应低于 2%，延迟曲线不要大面积飘红。'],
      ['看回程路由', 'CN2 GIA 应出现 59.43 节点，9929 应走 AS9929，CMIN2 应走移动 AS58807；只有去程优化、回程绕路的标「单程优化」。'],
      ['多测一次', '手机流量与家宽各测一次，排除本地网络问题。']
    ],
    note: '测试 IP 与实际分配 IP 可能不同段；下单前问清是否同段，能少踩一次坑。',
    links: [['ITDOG 全国 Ping', 'https://www.itdog.cn/']]
  },
  {
    id: 't-check', cat: 'self', tag: '买后必做', mins: '6 分钟',
    title: '买后验机：一键脚本与回程核验',
    sub: '趁退款期内把该跑的都跑完',
    steps: [
      ['IP 质量体检', 'IP.Check.Place：一条命令聚合 MaxMind、IPinfo、Scamalytics、IPQS、AbuseIPDB 等库，输出 IP 质量、黑名单与流媒体 / AI 连通性。'],
      ['综合质量报告', 'NodeQuality（run.NodeQuality.com）：硬件跑分 + IP 风险 + 三网回程 + 流媒体解锁，生成可分享的报告图。'],
      ['回程路由', 'NextTrace（nxtrace.org/nt）：逐跳查看回程，验证 CN2 GIA / 9929 是真精品还是普通骨干。'],
      ['硬件与带宽', '融合怪 ECS 脚本：Geekbench、磁盘 FIO、国内外带宽测速，判断是否超售。'],
      ['开 BBR', '写入 net.core.default_qdisc=fq 与 net.ipv4.tcp_congestion_control=bbr，跨洋链路吞吐会明显改善。'],
      ['再决定是否续费', '以上都在 SSH 里跑，结果比网页隔空测更准。']
    ],
    note: '这些是第三方公开脚本，运行前建议先看一眼内容，不要在来路不明的机器上直接 root 执行。',
    links: [['IP.Check.Place', 'https://ip.check.place/'], ['NodeQuality', 'https://run.NodeQuality.com/'], ['NextTrace', 'https://nxtrace.org/nt']]
  },
  {
    id: 't-ipure', cat: 'self', tag: 'IP 纯净度', mins: '5 分钟',
    title: 'IP 纯净度与解锁：流媒体 / AI 风控看什么',
    sub: '不是「哪个国家」的问题，而是这个 IP 干不干净',
    steps: [
      ['Net.Coffee', 'ip.net.coffee：0–100 信任分量化纯净度，区分真实家宽 ISP 与机房 IP，内置 Claude / ChatGPT 专项检测；风险分低于 40 更稳。'],
      ['IPPure', 'ippure.com：快速判断原生 IP / 广播 IP、住宅 / 机房属性，并检查 WebRTC 与 DNS 泄露。'],
      ['Ping0', 'ping0.cc：查 ASN 归属、风控分与同 IP 共享人数，判断是不是被很多人用过的「脏 IP」。'],
      ['Scamalytics', '欧美支付与跨境平台常用的反欺诈库，直接看原始欺诈分。'],
      ['BGP.Tools', '查 ASN 与上游 Tier-1 运营商，辨别一手自有机房还是二道贩子。']
    ],
    note: '换 IP 往往比换节点更能解决「地区不支持」；但住宅 IP 也不保证 100% 过风控。',
    links: [['Net.Coffee', 'https://ip.net.coffee/'], ['IPPure', 'https://ippure.com/'], ['Ping0', 'https://ping0.cc/']]
  },
  {
    id: 't-tailscale', cat: 'self', tag: '组网', mins: '4 分钟',
    title: 'Tailscale：把 VPS 变成你的出口与内网',
    sub: '不装代理客户端，也能用 VPS 原生 IP 上网',
    steps: [
      ['装好并登录', 'VPS 与手机 / 电脑安装 Tailscale，登录同一个账号，设备自动组成虚拟内网。'],
      ['开启 IP 转发', '在 VPS 上打开 net.ipv4.ip_forward 与 net.ipv6.conf.all.forwarding，再 tailscale up --advertise-exit-node。'],
      ['批准出口节点', 'Tailscale 管理后台 → Machines → 该机器 → 启用 Exit Node。'],
      ['使用', '客户端里选「使用出口节点」，全设备流量走 VPS 原生 IP；同时能直接访问家里 NAS，不用公网 IP。']
    ],
    note: '出口节点是全局接管，和代理客户端同时开会冲突；临时用完记得关掉。',
    links: [['Tailscale 下载', 'https://tailscale.com/download']]
  },
  {
    id: 't-selfvps', cat: 'self', tag: '成本', mins: '3 分钟',
    title: '自建和机场，到底选哪个',
    sub: '成本、维护、风险三件事摊开算',
    steps: [
      ['机场', '月付十几元起，节点多、维护零成本；但 IP 共享、可能跑路、晚高峰看运气。'],
      ['自建', '年付 $10–$40 一台，IP 独享、协议可控、可多协议并存；需要会 SSH、会看路由与证书。'],
      ['折中', '机场兜底 + 一台便宜 VPS 做主力落地，客户端里两套订阅并存，按规则分流。'],
      ['别押单点', '重要业务至少准备一个备用节点，DNS 做好多 A 记录，避免一台机器被封就全断。']
    ],
    note: '自建机器被封 IP 是常态，选支持换 IP 或按小时计费的主机商能少亏。',
    links: [['主站 VPS 精选', 'https://10010.loc.cc/#vps']]
  },

  /* ---------------- 04 故障排查 ---------------- */
  {
    id: 't-fix-slow', cat: 'fix', tag: '延迟高', mins: '4 分钟',
    title: '延迟高、晚高峰卡：先分清是线路还是本地',
    sub: '换节点之前，先做这三个对比',
    steps: [
      ['先测本地', '关掉代理测一次本地带宽，再换 3 个不同地区节点对比，确认是全局慢还是某个节点慢。'],
      ['测线路', '用 ITDOG 测节点 IP 的三网延迟与丢包，晚高峰丢包超过 5% 就是线路问题，换线路而不是换客户端。'],
      ['换协议', 'UDP 协议（Hysteria2 / TUIC）在部分运营商晚高峰被限速，改用 TCP 系（VLESS + Reality、Trojan）常能缓解。'],
      ['桌面端微调', '开 TUN 后变慢，试着关闭「严格路由」，或把 MTU 调到 1400 左右。'],
      ['手机端', '关掉低电量模式，并确认没有同时开两个 VPN。']
    ],
    note: '单个节点慢不代表机场不行，先看同机场其他地区节点是否正常。',
    links: []
  },
  {
    id: 't-fix-sub', cat: 'fix', tag: '订阅', mins: '3 分钟',
    title: '订阅更新失败、导入报错、节点数为 0',
    sub: '九成是链接、格式或过期，不用重装',
    steps: [
      ['链接不完整', '「下载配置失败」多半是复制时漏了字符或带了空格、中文标点，重新复制整条 https 链接。'],
      ['更新需要代理', '订阅域名被墙时先连一个可用节点，或用手机流量再点更新。'],
      ['格式不匹配', 'Clash 客户端要 Clash / YAML 订阅，sing-box 客户端要 sing-box 订阅；格式不对会显示 0 个节点，用 Sub-Store 转换。'],
      ['账号问题', '节点数为 0 也可能是到期、流量用尽或被限速，去机场后台看剩余流量与到期日。'],
      ['时间偏差', '系统时间差太多会导致 TLS 失败，把自动对时打开。']
    ],
    note: '更新订阅前先记下自己的自定义规则，避免被覆盖。',
    links: []
  },
  {
    id: 't-fix-cert', cat: 'fix', tag: '证书', mins: '3 分钟',
    title: 'TLS 证书错误、Reality 握手失败',
    sub: '基本都在服务端配置和系统时间，不在客户端',
    steps: [
      ['先对时间', '系统时间不准是最常见的证书错误来源，把自动同步打开，误差控制在 1 分钟内。'],
      ['Reality 参数', '客户端与服务端的 SNI / dest 必须匹配；链接被手动改过就重新复制一次。'],
      ['Trojan / VLESS + TLS', '报证书错误通常是域名证书过期或 CDN 回源配置变了，需要服务端更新。'],
      ['自签证书', '自签需要客户端「允许不安全」，但公用机场不应该让你这么做。'],
      ['网络中间人', '公司 / 校园网做 TLS 中间人时也会报错，换网络测试。']
    ],
    note: '证书报错时反复重装客户端没有意义，先看服务端配置和系统时间。',
    links: []
  },
  {
    id: 't-fix-nonet', cat: 'fix', tag: '连上没网', mins: '4 分钟',
    title: '连上了但网页打不开：DNS、TUN 与规则',
    sub: '能连上不等于流量走对了',
    steps: [
      ['先分类型', '访问一个 http 站点：能打开说明是 TLS 或规则问题，完全打不开说明流量没进隧道。'],
      ['DNS 污染', '客户端 DNS 改成 DoH（如 1.1.1.1/dns-query 或机场提供的 DNS），并开启 Fake-IP。'],
      ['规则误判', '更新 GEOIP / GEOSITE 规则集，检查是不是切到了「全局」模式导致国内站点也绕路。'],
      ['TUN 没接管', '确认服务已安装、网卡列表里出现 Mihomo 或 sing-box 的虚拟网卡。'],
      ['IPv6 泄漏', '本地有 IPv6 而节点不支持时，关掉客户端 IPv6，或让 DNS 只返回 A 记录。']
    ],
    note: '浏览器装了代理插件时，插件会和客户端互相覆盖，先禁用插件排查。',
    links: []
  },
  {
    id: 't-fix-unlock', cat: 'fix', tag: '地区解锁', mins: '4 分钟',
    title: 'Netflix / ChatGPT 提示地区不支持或被风控',
    sub: '流媒体和 AI 看的是 IP 的「身份」，不只是国家',
    steps: [
      ['先查 IP 属性', '看出口 IP 的国家与类型，机房 IP 常被流媒体直接拉黑，家宽 / 住宅 IP 更容易过。'],
      ['查纯净度', '用 Net.Coffee 或 Ping0 看信任分与共享人数，分数差就换节点或换 IP。'],
      ['不只看 IP', 'AI 服务还会看浏览器指纹、账号地区与支付方式，换 IP 不一定能解决「降智」。'],
      ['住宅 IP 的代价', '双 ISP / 住宅节点更适合跨境账号与 AI，但更贵，也不保证 100% 通过。']
    ],
    note: '频繁切换国家登录同一账号容易触发风控，固定一个干净出口更稳。',
    links: [['Net.Coffee 检测', 'https://ip.net.coffee/']]
  },
  {
    id: 't-fix-mobile', cat: 'fix', tag: '掉线', mins: '3 分钟',
    title: '手机熄屏断连、后台被杀',
    sub: '多数是系统省电策略，不是节点问题',
    steps: [
      ['iOS', '给客户端开「后台 App 刷新」，关闭低电量模式；Shadowrocket 里可开「始终开启 VPN」。'],
      ['Android', '把客户端加入电池优化白名单（设为不受限制），关闭厂商的「智能省电」。'],
      ['系统级保活', 'Android 可在「设置 → VPN」里开 Always-on VPN，降低被杀的几率。'],
      ['切网短暂断流', 'Wi-Fi 与蜂窝切换时会短暂重连，长时间不恢复就手动断开再连一次。']
    ],
    note: '手机同时装两个 VPN 类 App 会互相顶掉，只保留一个。',
    links: []
  },
  {
    id: 't-fix-alltimeout', cat: 'fix', tag: '全部超时', mins: '3 分钟',
    title: '所有节点全部超时：按这个顺序查',
    sub: '从本地网络查到订阅，再到备份方案',
    steps: [
      ['本地网络', '关掉代理，确认能正常访问国内站点，再排除路由器与 DNS 问题。'],
      ['订阅与时间', '检查订阅是否过期、系统时间是否准确；机场公告里常有维护通知。'],
      ['订阅域名被墙', '客户端连订阅都更新不了：换备用订阅域名，或先连其他节点再更新。'],
      ['换网络验证', '用手机热点测试，排除本地宽带的 TCP / UDP 封锁。'],
      ['准备备份', '长期如此就再备一家机场或一台自建节点，别等全断了才找。']
    ],
    note: '不要在没有备份线路时删掉唯一订阅，先导出配置再折腾。',
    links: [['主站选备用机场', 'https://10010.loc.cc/#airports']]
  }
];

/* ---------- 03 生态互通 ---------- */
window.ECOSYSTEM = [
  {
    id: 'main', icon: '📡', name: '节点雷达 · 主站',
    url: 'https://10010.loc.cc/', cta: '去主站选线路',
    tagline: 'VPS 精选 · 机场专线 · AI 代充',
    desc: '海外 VPS 在售特价、机场直达邀请与 AI 账号代充，配置、线路与参考价一屏看完。教程里提到的「选机」「买机场」都从这里进。',
    points: ['01 VPS 精选：6 家主机商的代表性套餐', '02 机场专线：直达邀请与邀请码', '03 AI 代充：人工一对一接单'],
    primary: true
  },
  {
    id: 'free', icon: '🐑', name: '羊毛雷达 · 免费资源',
    url: 'https://look-ai.loc.cc/', cta: '看今日 AI 羊毛',
    tagline: '免费额度 · 学生计划 · 限时直领',
    desc: 'AI 免费额度、学生认证与限免活动按到期时间排序，每天筛一遍；想零成本试新模型、白嫖额度就从这里开始。',
    points: ['按到期时间倒序，先到期的先看', '免费主机、学生计划、限时活动', '与主站免费雷达实时联动']
  },
  {
    id: 'tg', icon: '✈️', name: 'TG 客服 · @tittwitt827',
    url: 'https://t.me/tittwitt827', cta: '在 Telegram 找客服',
    tagline: '选机 / 机场 / 代充 售前售后',
    desc: '不知道怎么选、订阅导入卡住、要确认当日代充价，都可以直接问；把设备、系统、报错截图一起发过去，回复会快很多。',
    points: ['选机：报预算与用途，帮你挑线路', '机场：确认套餐与邀请码权益', '代充：当日汇率与库存']
  }
];

window.FLOW = [
  { i: '01', h: '选线路', p: '在主站挑一台 VPS 或一家机场，拿测试 IP 先测延迟。' },
  { i: '02', h: '装客户端', p: '按设备到 01 区下载官方版，认准 GitHub / App Store 直链。' },
  { i: '03', h: '导入订阅', p: '照 02 区对应教程导入，选中节点并打开代理。' },
  { i: '04', h: '排障验机', p: '慢就测线路，打不开就查 DNS，解锁问题就查 IP 纯净度。' }
];
