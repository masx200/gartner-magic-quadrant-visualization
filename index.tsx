import React, { useState } from "react";
import { createRoot } from "react-dom/client";

// Types
interface Technology {
  id: string;
  name: string;
  shortName: string;
  // 0-100 scale. 
  // X: Completeness of Vision (Right is high)
  // Y: Ability to Execute (Top is high)
  x: number; 
  y: number;
  quadrant: string;
  summary: string;
  details: string[];
  recommendation: string;
}

interface QuadrantData {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  technologies: Technology[];
  summary: {
    core: string;
    future: string;
    niche: string;
  };
}

// Xray-core 协议魔力象限数据
const xrayData: QuadrantData = {
  id: "xray",
  title: "Xray-core 协议分析",
  subtitle: "Gartner 魔力象限 (2026版)",
  badge: "协议生态魔力象限",
  technologies: [
    {
      id: "vless-reality",
      name: "VLESS + REALITY",
      shortName: "VLESS+REALITY",
      x: 95,
      y: 95,
      quadrant: "Leaders",
      summary: "当前的'王者'。通过模仿真实合法网站的 TLS 握手，彻底解决服务器端证书特征被识别的问题。",
      details: [
        "执行力极强（各大主流客户端完美支持）",
        "愿景前瞻（从混淆转向拟态）",
        "无需域名证书，部署简单",
        "目前业界无法撼动的首选方案"
      ],
      recommendation: "核心首选 - 追求最高隐蔽性"
    },
    {
      id: "vless-vision",
      name: "VLESS + XTLS-Vision",
      shortName: "XTLS-Vision",
      x: 85,
      y: 90,
      quadrant: "Leaders",
      summary: "Xray 的基石。解决了'TLS 内嵌套 TLS'产生的流量特征问题（套娃特征）。",
      details: [
        "稳定性极佳，处理纯加密流量的首选",
        "解决 TLS 嵌套特征，更隐蔽",
        "成熟度高，客户端支持完善",
        "适合追求稳定运行的重度用户"
      ],
      recommendation: "稳定首选 - 核心投资"
    },
    {
      id: "trojan",
      name: "Trojan",
      shortName: "Trojan",
      x: 60,
      y: 85,
      quadrant: "Challengers",
      summary: "曾经的规则改变者。简单地将自己伪装成 HTTPS 网页。",
      details: [
        "极高的兼容性，几乎任何支持代理的软件都能跑",
        "配置简单，易于上手",
        "随着 DPI 进化，'类网页'特征逐渐被 AI 识别",
        "适合对抗强度较低区域的新手用户"
      ],
      recommendation: "新手友好 - 兼容性之王"
    },
    {
      id: "hysteria2",
      name: "Hysteria2 (UDP)",
      shortName: "Hysteria2",
      x: 65,
      y: 88,
      quadrant: "Challengers",
      summary: "暴力美学的代表。通过修改后的 QUIC 协议在恶劣网络下榨干带宽。",
      details: [
        "速度极快，延迟极低",
        "烂网救星，适合玩外服网游",
        "容易被运营商针对性限制 UDP 流量 (QoS)",
        "在稳定性执行上存在变数"
      ],
      recommendation: "速度优先 - 网络线路差者"
    },
    {
      id: "xhttp",
      name: "XHTTP (SplitHTTP)",
      shortName: "XHTTP",
      x: 90,
      y: 55,
      quadrant: "Visionaries",
      summary: "2025-2026 年最受瞩目的新星。实现了上行和下行流量的分离，完美适配边缘计算和 CDN。",
      details: [
        "愿景非常超前，能绕过几乎所有针对传统 TCP 隧道的检测",
        "CDN 兼容，流量分离，完美适配中转",
        "客户端支持尚不完整，配置复杂",
        "独特的 Padding 机制，特征过新可能引起关注"
      ],
      recommendation: "未来投资 - 追求'五年不掉线'"
    },
    {
      id: "tuic5",
      name: "TUIC v5",
      shortName: "TUIC v5",
      x: 75,
      y: 60,
      quadrant: "Visionaries",
      summary: "针对高性能传输设计的协议，试图在不损失安全性的前提下超越 Hysteria。",
      details: [
        "高性能传输设计",
        "试图在不损失安全性的前提下超越 Hysteria",
        "还在发展中，生态尚不完善",
        "技术前瞻性强"
      ],
      recommendation: "技术关注 - 实验性使用"
    },
    {
      id: "vmess",
      name: "VMess",
      shortName: "VMess",
      x: 40,
      y: 75,
      quadrant: "Niche Players",
      summary: "V2Ray 时代的元老。拥有强大的身份验证机制，适合多用户面板管理。",
      details: [
        "强大的身份验证机制，适合多用户面板管理",
        "过于笨重，流量指纹过重",
        "在强审查地区已不建议作为首选",
        "适合非强审查环境或历史兼容需求"
      ],
      recommendation: "特定场景 - 历史兼容"
    },
    {
      id: "shadowsocks",
      name: "Shadowsocks (2022)",
      shortName: "Shadowsocks",
      x: 35,
      y: 80,
      quadrant: "Niche Players",
      summary: "极致轻量化的代表。适合在非强审查环境下追求极致低功耗。",
      details: [
        "极致轻量化，性能优秀",
        "适合物联网设备等低功耗场景",
        "2022 标准版安全性提升",
        "适合非强审查环境"
      ],
      recommendation: "轻量场景 - 物联网设备"
    }
  ],
  summary: {
    core: "优先选择 <strong>VLESS + REALITY</strong> 和 <strong>XTLS-Vision</strong>。这是当前领导者象限中的王者，兼具强大的执行能力和前瞻的愿景，是目前业界无法撼动的首选方案。",
    future: "关注 <strong>XHTTP (SplitHTTP)</strong>。如果你追求\"五年不掉线\"的愿景，这是你该关注的黑马。愿景非常超前，能绕过几乎所有针对传统 TCP 隧道的检测。",
    niche: "<strong>Hysteria2</strong> 适合网络线路差、玩外服网游的用户（速度优先）；<strong>Trojan</strong> 和 <strong>Shadowsocks</strong> 适合对抗强度较低区域或轻量场景（兼容性优先）。"
  }
};

// 云服务平台魔力象限数据
const cloudData: QuadrantData = {
  id: "cloud",
  title: "容器与云服务平台分析",
  subtitle: "2025 全景魔力象限",
  badge: "云服务市场竞争格局",
  technologies: [
    {
      id: "aws",
      name: "AWS (ECS/EKS)",
      shortName: "AWS",
      x: 95,
      y: 90,
      quadrant: "Leaders",
      summary: "市场的巨无霸。拥有全球最庞大的基础设施、最稳定的 SLA 和最深的企业级客户渗透率。",
      details: [
        "执行力极强，占据 30%+ 市场份额",
        "定义了 Fargate（Serverless 容器）",
        "拥有最完整的企业级生态（数据库、AI、安全）",
        "永远不会掉线、支持所有遗留系统、全球部署"
      ],
      recommendation: "大型企业 - 不犯错的选择"
    },
    {
      id: "azure",
      name: "Microsoft Azure (AKS)",
      shortName: "Azure",
      x: 90,
      y: 85,
      quadrant: "Leaders",
      summary: "在企业内部增长迅猛的领导者。混合云（Arc）领域领先。",
      details: [
        "占据 20%+ 市场份额，企业级支持强大",
        "混合云和私有化部署能力领先",
        "与 Windows 生态深度集成",
        "适合已有微软技术栈的企业"
      ],
      recommendation: "企业应用 - 混合云首选"
    },
    {
      id: "gcp",
      name: "Google Cloud (GKE/Cloud Run)",
      shortName: "GCP",
      x: 80,
      y: 98,
      quadrant: "Leaders",
      summary: "Kubernetes 和 Cloud Run 的发明者，愿景完整性最高。",
      details: [
        "发明了 Kubernetes 和 Cloud Run（终极 Serverless）",
        "愿景完整性最高，技术创新能力强",
        "GKE 是业界最成熟、最稳定的 K8s 平台",
        "Cloud Run 是 Serverless 容器的标杆"
      ],
      recommendation: "技术创新 - Serverless 领导者"
    },
    {
      id: "alibaba",
      name: "阿里云 (ACK)",
      shortName: "阿里云",
      x: 70,
      y: 65,
      quadrant: "Challengers",
      summary: "区域性的领导者，在亚洲和中国市场占据领先地位。",
      details: [
        "在亚洲和中国市场份额领先",
        "执行力强，但在全球范围内生态和开发者影响力略逊",
        "满足特定的合规要求和私有化部署需求",
        "适合中国及亚洲市场的企业"
      ],
      recommendation: "亚洲市场 - 区域性首选"
    },
    {
      id: "openshift",
      name: "IBM / Red Hat (OpenShift)",
      shortName: "OpenShift",
      x: 75,
      y: 75,
      quadrant: "Challengers",
      summary: "深耕大型企业的混合云平台，适合遗留应用现代化。",
      details: [
        "深耕大型企业，混合云能力强",
        "愿景聚焦于“混合云”和“遗留应用现代化”",
        "很多大企业上云的首选",
        "适合拥有复杂传统 IT 架构的巨型传统企业"
      ],
      recommendation: "传统企业 - 混合云与现代化"
    },
    {
      id: "cloudflare",
      name: "Cloudflare (Workers/Pages/Containers)",
      shortName: "Cloudflare",
      x: 60,
      y: 95,
      quadrant: "Visionaries",
      summary: "边缘计算的颠覆者。代码离用户仅几毫秒，是未来十年的方向。",
      details: [
        "边缘计算愿景超前，全球节点数量领先",
        "代码离用户仅几毫秒，远超传统数据中心",
        "不仅是 CDN，更是下一代边缘平台",
        "适合边缘计算、AI 应用、零延迟场景"
      ],
      recommendation: "边缘计算 - 未来之星"
    },
    {
      id: "railway",
      name: "Railway / Render / Fly.io",
      shortName: "新兴平台",
      x: 40,
      y: 85,
      quadrant: "Visionaries",
      summary: "开发者体验优先的平台。消灭 kubectl，部署像 git push 一样简单。",
      details: [
        "愿景是“开发者体验优先”，极简部署",
        "消灭 kubectl 和 YAML 文件",
        "部署像 git push 一样简单",
        "适合初创公司、独立开发者、SaaS 创业团队"
      ],
      recommendation: "初创团队 - 开发体验优先"
    },
    {
      id: "oracle",
      name: "Oracle / VMware (Tanzu)",
      shortName: "Oracle/VMware",
      x: 65,
      y: 60,
      quadrant: "Niche Players",
      summary: "传统巨头的企业级容器平台，满足特定合规和私有化需求。",
      details: [
        "满足特定的合规和私有化部署需求",
        "已有大量 Oracle/VMware 硬件投资的企业",
        "适合拥有大型数据库和传统应用的企业",
        "在云服务市场份额中占据特定领域"
      ],
      recommendation: "特定合规 - 传统企业需求"
    }
  ],
  summary: {
    core: "大型企业 CTO 选择 <strong>AWS EKS / Azure AKS</strong>。稳定、合规、全球支持、生态完善，不会失业。这些是市场的巨无霸，执行力极强，愿景也很高。",
    future: "初创公司和边缘计算应用选择 <strong>Cloudflare</strong> 或 <strong>Railway/Render</strong>。速度就是生命。不要花时间配置 K8s，专注写代码。Cloudflare 的边缘计算愿景是未来十年的方向。",
    niche: "<strong>阿里云 ACK</strong> 适合中国及亚洲市场，满足特定合规要求；<strong>IBM OpenShift</strong> 适合拥有复杂传统 IT 架构的巨型传统企业，需要逐步迁移。"
  }
};

// 网络安全技术板块魔力象限数据
const securityData: QuadrantData = {
  id: "security",
  title: "网络安全技术板块分析",
  subtitle: "Gartner 魔力象限 (2025版)",
  badge: "安全技术能力域",
  technologies: [
    {
      id: "iam",
      name: "身份与访问管理 (IAM)",
      shortName: "IAM",
      x: 90,
      y: 85,
      quadrant: "Leaders",
      summary: "从 IP 中心向身份中心的根本性转变。身份成为新的安全边界。",
      details: [
        "非常成熟的市场，微软、Okta 等连续多年被列为 Leader",
        "覆盖 SSO、MFA、自适应认证、生命周期管理",
        "身份被视为新边界，是零信任、SASE、云原生安全的核心支柱",
        "对非人类身份（服务账号、AI 代理）的治理正在快速纳入主流"
      ],
      recommendation: "核心优先 - 最值得投入的 Leader"
    },
    {
      id: "ztna",
      name: "零信任网络访问 (ZTNA)",
      shortName: "ZTNA",
      x: 85,
      y: 90,
      quadrant: "Leaders",
      summary: "'永不信任，始终验证'。从 IP 边界转为基于身份+上下文的动态访问控制。",
      details: [
        "Gartner 已为 ZTNA 出了市场指南，主流厂商有成熟产品线",
        "基于身份与上下文（用户、设备、位置、行为）的动态访问",
        "与 SASE / SSE 路线深度融合",
        "对远程办公、混合云、多云场景的覆盖度高"
      ],
      recommendation: "顶层范式 - 现代安全模型"
    },
    {
      id: "cnapp",
      name: "云原生应用保护平台 (CNAPP)",
      shortName: "CNAPP",
      x: 80,
      y: 80,
      quadrant: "Leaders",
      summary: "集成开发态与运行态的云原生安全与合规能力。从代码到运行时的全生命周期保护。",
      details: [
        "市场发展非常快，Gartner 连续发布相关研究报告",
        "覆盖镜像扫描、配置合规检查（CSPM）、运行时行为分析",
        "针对 K8s、Serverless 工作负载的监控与保护",
        "与 CI/CD 流水线集成，支持'安全左移'"
      ],
      recommendation: "Serverless 主战场 - 事实上的 Leader"
    },
    {
      id: "ndr-xdr",
      name: "网络检测与响应 (NDR) + XDR",
      shortName: "NDR/XDR",
      x: 80,
      y: 75,
      quadrant: "Leaders",
      summary: "通过 IP + 域名 + 用户行为构建图，利用图算法和机器学习发现隐藏关联关系。",
      details: [
        "Gartner 有专门的 Magic Quadrant for Network Detection and Response",
        "支持流量/日志的持续采集与分析",
        "正在向 XDR 演进：从单一网络/日志数据向端点、云、身份等多维扩展",
        "非常契合'IP 作为线索 + 多维度上下文'的思路"
      ],
      recommendation: "智能风控 - 现代检测与响应"
    },
    {
      id: "sse-network",
      name: "云网络控制 (SSE/SASE)",
      shortName: "SSE/网络控制",
      x: 75,
      y: 80,
      quadrant: "Leaders",
      summary: "使用安全组、NACL、VPC、云防火墙实现纵深防御。默认拒绝、精细化访问限制。",
      details: [
        "各大云厂商都提供了非常成熟的 VPC、安全组、NACL、云防火墙能力",
        "SSE 市场成熟度高，融合 SWG、CASB、ZTNA 等能力",
        "与 SASE/SSE 愿景高度一致：从边界盒 + IP 列表升级为身份 + 上下文",
        "对于 Serverless+动态IP 的环境，提供了'不依赖固定 IP'的策略落地路径"
      ],
      recommendation: "新安全边界 - 零信任配合"
    },
    {
      id: "threat-intel",
      name: "IP 上下文与威胁情报 (TI)",
      shortName: "威胁情报",
      x: 70,
      y: 70,
      quadrant: "Visionaries",
      summary: "IP 地址作为分析线索：流量溯源、威胁情报、异常检测、关联分析。",
      details: [
        "市场上已形成较成熟的生态：IP/域名/文件/Hash 的信誉库",
        "Gartner 强调：使用不当会带来噪音和误报",
        "在零信任体系里，IP 从'核心信任判据'退后成'多维上下文之一'",
        "单独看偏 Visionaries，放在整体智能风控里向 Leaders 靠拢"
      ],
      recommendation: "增强维度 - 辅助线索而非判据"
    },
    {
      id: "de-ip-identity",
      name: "去 IP 化访问控制 (mTLS/SPIFFE)",
      shortName: "去 IP 化身份",
      x: 60,
      y: 65,
      quadrant: "Visionaries",
      summary: "IP 只能说明'你从哪来'，不能说明'你是谁'。使用 mTLS/SPIFFE 实现服务间身份认证与授权。",
      details: [
        "mTLS 在 Service Mesh（Istio、Linkerd）中广泛使用",
        "SPIFFE/SPIRE 是'去 IP 化身份'的标准实践之一",
        "非常契合'身份是新边界''IP 价值退居线索'的理念",
        "在企业中的整体落地尚处于爬坡期，需要改造现有服务，工程成本高"
      ],
      recommendation: "未来方向 - 关键技术载体"
    },
    {
      id: "ip-based",
      name: "传统 IP 基础访问控制",
      shortName: "传统 IP 控制",
      x: 30,
      y: 80,
      quadrant: "Niche Players",
      summary: "以 IP 地址为核心的访问控制（白名单、边界防火墙以 IP 为主）。",
      details: [
        "执行能力高（传统网络设备都很成熟），但理念已过时",
        "难以适配 Serverless、零信任、多云环境",
        "与业务驱动、数据驱动、身份驱动的安全趋势背道而驰",
        "只在非常有限的场景（如受限环境、纯传统数据中心）仍有价值"
      ],
      recommendation: "明确收缩 - 限定在少数必要场景"
    }
  ],
  summary: {
    core: "优先构建 <strong>Leaders 区</strong> 核心能力：零信任/ZTNA + 身份与访问管理（IAM/AM）+ CNAPP/CWPP + 云网络控制。这些是高执行 + 高愿景的领域，对应'从 IP 中心转向身份中心'的核心主张。",
    future: "有选择地试点与深耕 <strong>Visionaries 区</strong> 能力：'去 IP 化'工作负载身份（mTLS / SPIFFE / 服务网格身份）。虽然整体成熟度不如 IAM/ZTNA，但非常符合未来趋势，建议在新系统 / 新业务线、Serverless/微服务架构中优先试点。",
    niche: "强化与 Leader 级能力深度集成的<strong>检测与响应层</strong>：NDR + SIEM/XDR + 威胁情报（含 IP 上下文）。把 IP 当作'线索'而不是'判据'，纳入多维分析。明确收缩、重构'以 IP 为核心'的传统能力，限定在少数必要场景。"
  }
};

const quadrants: QuadrantData[] = [xrayData, cloudData, securityData];

// --- Components ---

const Header = ({ currentQuadrant, onSwitch }: { currentQuadrant: QuadrantData; onSwitch: (id: string) => void }) => (
  <header className="bg-slate-900 text-white p-6 shadow-md border-b border-slate-700">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex-1">
        <h1 className="text-2xl font-bold tracking-tight">{currentQuadrant.title}</h1>
        <p className="text-slate-400 text-sm mt-1">{currentQuadrant.subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-300 border border-slate-700">
          {currentQuadrant.badge}
        </div>
        <div className="flex gap-2">
          {quadrants.map(q => (
            <button
              key={q.id}
              onClick={() => onSwitch(q.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                currentQuadrant.id === q.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {q.id === 'xray' ? '网络通信协议' : q.id === 'cloud' ? '容器云服务' : '安全板块'}
            </button>
          ))}
        </div>
      </div>
    </div>
  </header>
);

const QuadrantChart = ({ 
  data, 
  selectedId, 
  onSelect 
}: { 
  data: Technology[], 
  selectedId: string | null, 
  onSelect: (id: string) => void 
}) => {
  const size = 500;
  const padding = 40;
  const plotSize = size - padding * 2;
  
  const getX = (val: number) => padding + (val / 100) * plotSize;
  const getY = (val: number) => padding + ((100 - val) / 100) * plotSize;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 aspect-square flex flex-col items-center justify-center relative overflow-hidden">
      <h3 className="absolute top-4 left-4 font-bold text-slate-700">Magic Quadrant</h3>
      
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full max-w-[600px]">
        <rect x={padding} y={padding} width={plotSize} height={plotSize} fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
        
        <line x1={padding + plotSize / 2} y1={padding} x2={padding + plotSize / 2} y2={size - padding} stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
        <line x1={padding} y1={padding + plotSize / 2} x2={size - padding} y2={padding + plotSize / 2} stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />

        <text x={padding + 10} y={padding + 20} className="text-xs font-bold fill-slate-400 uppercase">Challengers</text>
        <text x={size - padding - 10} y={padding + 20} textAnchor="end" className="text-xs font-bold fill-slate-400 uppercase">Leaders</text>
        <text x={padding + 10} y={size - padding - 10} className="text-xs font-bold fill-slate-400 uppercase">Niche Players</text>
        <text x={size - padding - 10} y={size - padding - 10} textAnchor="end" className="text-xs font-bold fill-slate-400 uppercase">Visionaries</text>

        <text x={size / 2} y={size - 5} textAnchor="middle" className="text-xs font-semibold fill-slate-600">Completeness of Vision &rarr;</text>
        <text x={10} y={size / 2} textAnchor="middle" transform={`rotate(-90 10 ${size/2})`} className="text-xs font-semibold fill-slate-600">Ability to Execute &rarr;</text>

        {data.map((tech) => (
          <g 
            key={tech.id} 
            onClick={() => onSelect(tech.id)} 
            className="cursor-pointer transition-all duration-300"
            style={{ opacity: selectedId && selectedId !== tech.id ? 0.4 : 1 }}
          >
            <circle 
              cx={getX(tech.x)} 
              cy={getY(tech.y)} 
              r={selectedId === tech.id ? 8 : 6} 
              fill={selectedId === tech.id ? "#3b82f6" : "#64748b"} 
              stroke="white" 
              strokeWidth="2"
              className="drop-shadow-sm hover:fill-blue-500"
            />
            <text 
              x={getX(tech.x)} 
              y={getY(tech.y) - 12} 
              textAnchor="middle" 
              className={`text-[10px] font-medium pointer-events-none ${selectedId === tech.id ? 'fill-blue-700 font-bold' : 'fill-slate-600'}`}
            >
              {tech.shortName}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

const DetailPanel = ({ tech }: { tech: Technology | null }) => {
  if (!tech) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 h-full flex flex-col items-center justify-center text-center text-slate-400">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-2xl">
          🔍
        </div>
        <p className="text-lg font-medium">Select a technology to view analysis</p>
        <p className="text-sm mt-2">Click on any dot in chart</p>
      </div>
    );
  }

  const getQuadrantColor = (q: string) => {
    switch(q) {
      case 'Leaders': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Visionaries': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Challengers': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-start justify-between">
          <div>
            <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold mb-2 border ${getQuadrantColor(tech.quadrant)}`}>
              {tech.quadrant}
            </span>
            <h2 className="text-2xl font-bold text-slate-800 leading-tight">{tech.name}</h2>
          </div>
          <div className="text-right">
             <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Score</div>
             <div className="text-sm text-slate-600 font-mono">
               X:{tech.x} Y:{tech.y}
             </div>
          </div>
        </div>
        <p className="mt-3 text-slate-600 italic border-l-4 border-blue-400 pl-3">
          "{tech.summary}"
        </p>
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center">
          <span className="w-1 h-4 bg-slate-800 mr-2 rounded-full"></span>
          Key Analysis
        </h3>
        <ul className="space-y-3 mb-6">
          {tech.details.map((detail, idx) => (
            <li key={idx} className="flex items-start text-slate-600 text-sm">
              <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0"></span>
              {detail}
            </li>
          ))}
        </ul>

        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center">
          <span className="w-1 h-4 bg-emerald-500 mr-2 rounded-full"></span>
          Strategic Verdict
        </h3>
        <div className="bg-emerald-50 rounded-lg border border-emerald-100 p-4 text-emerald-900 text-sm font-medium">
          {tech.recommendation}
        </div>
      </div>
    </div>
  );
};

const TechnologyList = ({ 
  data, 
  selectedId, 
  onSelect 
}: { 
  data: Technology[], 
  selectedId: string | null, 
  onSelect: (id: string) => void 
}) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
      {data.map(t => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={`text-left p-3 rounded-lg border transition-all text-xs sm:text-sm font-medium
            ${selectedId === t.id 
              ? 'bg-blue-600 text-white border-blue-700 shadow-md' 
              : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-slate-50'
            }`}
        >
          {t.shortName}
        </button>
      ))}
    </div>
  );
};

export default function App() {
  const [activeQuadrantId, setActiveQuadrantId] = useState<string>("xray");
  const [selectedId, setSelectedId] = useState<string | null>("vless-reality");

  const activeQuadrant = quadrants.find(q => q.id === activeQuadrantId) || xrayData;
  const initialSelection = { xray: "vless-reality", cloud: "aws", security: "iam" };
  const selectedTech = activeQuadrant.technologies.find(t => t.id === selectedId) || null;

  const handleSwitchQuadrant = (id: string) => {
    setActiveQuadrantId(id);
    const initialId = initialSelection[id as keyof typeof initialSelection];
    if (initialId) {
      setSelectedId(initialId);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header currentQuadrant={activeQuadrant} onSwitch={handleSwitchQuadrant} />
      
      <main className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-7 flex flex-col">
            <QuadrantChart 
              data={activeQuadrant.technologies} 
              selectedId={selectedId} 
              onSelect={setSelectedId} 
            />
            
            <div className="mt-4">
               <h3 className="text-xs font-bold uppercase text-slate-400 mb-2">Technologies</h3>
               <TechnologyList 
                 data={activeQuadrant.technologies} 
                 selectedId={selectedId} 
                 onSelect={setSelectedId} 
               />
            </div>
          </div>

          <div className="lg:col-span-5 h-[500px] lg:h-auto">
            <DetailPanel tech={selectedTech} />
          </div>
          
        </div>

        <section className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-xl font-bold mb-4">策略建议</h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-600">
             <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                   <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                   核心首选
                </h4>
                <p dangerouslySetInnerHTML={{ __html: activeQuadrant.summary.core }}></p>
             </div>
             <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                   <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                   未来投资
                </h4>
                <p dangerouslySetInnerHTML={{ __html: activeQuadrant.summary.future }}></p>
             </div>
             <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                   <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                   场景化选择
                </h4>
                <p dangerouslySetInnerHTML={{ __html: activeQuadrant.summary.niche }}></p>
             </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
