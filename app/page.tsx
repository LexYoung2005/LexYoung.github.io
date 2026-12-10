"use client";

import Image from "next/image";
import { setLanguage, useLanguage } from "@/lib/language";
import { useEffect, useState } from "react";
import { usePageMotion } from "@/lib/use-page-motion";

const content = {
  zh: {
    nav: {
      about: "关于",
      projects: "项目",
      focus: "方向",
      tools: "工具",
      contact: "联系",
    },
    hero: {
      badge: "杨乐行 · 个人主页",
      title1: "为真实工程系统构建",
      title2: "智能方法与学习系统",
      desc:
        "武汉理工大学智能制造专业本科生，已推免至北京航空航天大学软件工程博士。未来研究方向为数字孪生，当前工作围绕自主系统、强化学习与决策感知建模展开。",
      primary: "查看 GitHub",
      secondary: "联系我",
      chips: [
  "数字孪生",
  "具身智能",
  "强化学习",
  "决策感知学习"
],
    },
    about: {
      label: "关于我",
      title: "工程问题、学习方法与物理约束的交汇处。",
      p1:
        "我的兴趣主要位于机器学习与工程系统的交叉方向。我关注的不只是让模型学会拟合，而是让它们真正服务于复杂系统的建模、优化与控制，并尽量保留物理意义与工程可解释性。",
      p2:
        "目前我主要围绕 FLIT 无人机自主飞行与 YAW 轮足机器人强化学习开展研究，并通过“序工”排产与数字孪生系统探索制造过程的建模、仿真与优化。已推免至北京航空航天大学软件工程博士，未来研究方向为数字孪生。",
    },
    projects: {
      label: "代表项目",
      title: "我正在构建的工作。",
      desc:
        "关注上游模型如何影响下游行为，在物理系统中连接状态估计、奖励设计与学习控制。",
      more: "查看详情",
      items: [
  {
    "slug": "yaw",
    "title": "YAW · 面向轮足运动的预测奖励组合",
    "subtitle": "Predictive Reward Composition via Task-Advantage Alignment for Wheel-Legged Locomotion",
    "description": "将 22 个原子奖励组合为五组有界权重，通过虚拟 PPO 更新与任务优势对齐学习奖励组合，在双轮六动作机器人上探索稳定、平滑的学习控制。",
    "tag": "研究论文 · 第一作者",
    "image": "/images/research/yaw-overview.webp",
    "imageWidth": 1473,
    "imageHeight": 948
  },
  {
    "slug": "flit",
    "title": "FLIT · 部分可观测条件下的自主飞行",
    "subtitle": "Autonomous Flight under Partial Observability with Decision-Equivalent Goal Beliefs",
    "description": "通过局部运动信念估计器与参考导航策略，研究几何误差和飞行决策之间的关系。以决策等价监督连接递归状态估计与闭环导航。",
    "tag": "研究论文 · 第二作者",
    "image": "/images/research/flit-overview.webp",
    "imageWidth": 1482,
    "imageHeight": 669
  },
  {
    "slug": "digital-twin",
    "title": "序工 · 排产与数字孪生系统",
    "subtitle": "课程实践项目 · 基于排程驱动的三维仿真与回放",
    "description": "面向柔性制造，将订单与资源建模、多算法排产、物流过程和三维车间连接到统一的仿真时钟。支持规则与 HGNN 排产对照、动态重排和过程回放。",
    "tag": "数字孪生 · 柔性制造 · 课程实践",
    "image": "/images/digital-twin.webp",
    "imageWidth": 1920,
    "imageHeight": 1080
  },
  {
    "slug": "compressor",
    "title": "螺杆压缩机转子型线优化",
    "subtitle": "面向高维工程设计的物理一致性学习优化",
    "description": "构建了参数生成、SCORG仿真与代理模型训练相结合的闭环优化流程，用于加速转子型线设计与性能评估。",
    "tag": "优化 · 仿真 · 代理建模",
    "image": "/images/compressor-profile.webp",
    "imageWidth": 1600,
    "imageHeight": 976
  },
  {
    "slug": "vision",
    "title": "工业视觉测量",
    "subtitle": "基于透视补偿与逆映射建模的尺寸恢复",
    "description": "结合平面重建、视角归一化、目标检测与神经网络逆求解，实现低成本深度视觉条件下的工业尺寸测量。",
    "tag": "视觉 · 几何 · 测量",
    "image": "/images/vision-detection.webp",
    "imageWidth": 1179,
    "imageHeight": 1128
  }
],
    },
    focus: {
      cards: [
  {
    "label": "研究兴趣",
    "title": "物理约束下的学习方法",
    "text": "我更关心那些不仅能提升指标，还能够保持工程含义、支持分析与决策的方法。"
  },
  {
    "label": "当前重点",
    "title": "FLIT 与 YAW",
    "text": "从飞行导航到轮足运动，研究学习模型如何支持闭环决策。"
  },
  {
    "label": "长期目标",
    "title": "数字孪生",
    "text": "未来在北航聚焦数字孪生，探索物理过程、计算模型与决策优化之间的连接。"
  }
],
    },
    tools: {
      label: "工具小项目",
      title: "为日常使用做的小工具。",
      desc: "从自己的使用需求出发，补齐 Linux 下的硬件监控与桌面工具。",
      more: "查看源码",
      items: [
        {
          name: "MSI PSU Monitor",
          tag: "Python · GTK · USB HID",
          description: "面向 MSI MPG Ai1300TS PCIE5 的 Linux 原生电源监控工具，提供实时输出功率、温度、风扇转速、供电接口功率估算与本地历史记录。",
          url: "https://github.com/LexYoung2005/msi-psu-monitor",
          image: "/images/tools/msi-psu-monitor.webp",
          imageWidth: 1340,
          imageHeight: 860,
          imageAlt: "MSI PSU Monitor Linux desktop dashboard",
        },
        {
          name: "DS916 Linux",
          tag: "Python · 硬件监控 · 可视化编辑",
          description: "为乔思伯 DS916 副屏提供 Linux 监控与可视化主题编辑，支持 CPU、双 NVIDIA GPU 数据，以及图层拖拽、动态图像与实时预览。",
          url: "https://github.com/LexYoung2005/ds916-linux",
          image: "/images/tools/ds916-editor.webp",
          imageWidth: 1354,
          imageHeight: 1195,
          imageAlt: "DS916 Linux visual theme editor",
        },
      ],
    },
    contact: {
      label: "联系",
      title: "一起做点有价值的事情。",
      desc:
        "欢迎交流科研合作、工程项目，以及与学习驱动智能系统相关的话题。",
      email: "发送邮件",
      github: "GitHub",
    },
    langButton: "EN",
    orientationLabel: "研究导向",
    orientationTitle: "学习方法不只是拟合数据，也要服务真实系统。",
    orientationText:
      "我更关注那些能够连接数据、物理机理与工程决策的智能方法，希望让学习模型真正嵌入复杂系统的建模、优化与控制流程。",
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      focus: "Focus",
      tools: "Tools",
      contact: "Contact",
    },
    hero: {
      badge: "Lexing Yang · Homepage",
      title1: "Building intelligent methods",
      title2: "for real engineering systems",
      desc:
        "I study Intelligent Manufacturing at Wuhan University of Technology and have been admitted to the direct-entry Ph.D. program in Software Engineering at Beihang University. My future research will focus on digital twins; my current work explores autonomous systems, reinforcement learning, and decision-aware modeling.",
      primary: "View GitHub",
      secondary: "Contact Me",
      chips: [
  "Digital twins",
  "Embodied intelligence",
  "Reinforcement learning",
  "Decision-aware learning"
],
    },
    about: {
      label: "About",
      title: "Where engineering, learning, and physical reasoning meet.",
      p1:
        "My interests lie at the intersection of machine learning and engineering systems. I care not only about fitting models to data, but also about making them useful for modeling, optimization, and control in complex real-world systems while preserving physical meaning and engineering interpretability.",
      p2:
        "My current research centers on FLIT for autonomous flight and YAW for wheel-legged reinforcement learning. I also explore manufacturing simulation and optimization through the Xugong scheduling and digital twin system. I have been admitted to the direct-entry Ph.D. program in Software Engineering at Beihang University, with future research in digital twins.",
    },
    projects: {
      label: "Selected Projects",
      title: "What I am building now.",
      desc:
        "I study how upstream models shape downstream behavior, connecting state estimation, reward design, and learned control in physical systems.",
      more: "View details",
      items: [
  {
    "slug": "yaw",
    "title": "YAW · Predictive reward composition for locomotion",
    "subtitle": "Predictive Reward Composition via Task-Advantage Alignment for Wheel-Legged Locomotion",
    "description": "YAW composes 22 atomic rewards into five bounded groups. A virtual PPO update and task-advantage alignment train the composition for stable, smooth control of a two-wheel, six-action robot.",
    "tag": "Research manuscript · First author",
    "image": "/images/research/yaw-overview.webp",
    "imageWidth": 1473,
    "imageHeight": 948
  },
  {
    "slug": "flit",
    "title": "FLIT · Autonomous flight under partial observability",
    "subtitle": "Autonomous Flight under Partial Observability with Decision-Equivalent Goal Beliefs",
    "description": "A Local Motion Belief Estimator and a Reference Navigation Policy connect recursive motion estimation to closed-loop navigation through decision-equivalence supervision.",
    "tag": "Research manuscript · Second author",
    "image": "/images/research/flit-overview.webp",
    "imageWidth": 1482,
    "imageHeight": 669
  },
  {
    "slug": "digital-twin",
    "title": "Xugong · Scheduling & digital twin system",
    "subtitle": "Course project · Schedule-driven 3D simulation and replay",
    "description": "A flexible-manufacturing project connecting order and resource models, scheduling algorithms, logistics, and a 3D workshop through one simulation clock. It supports rule-based and HGNN scheduling, dynamic rescheduling, and replay.",
    "tag": "Digital twins · Manufacturing · Course project",
    "image": "/images/digital-twin.webp",
    "imageWidth": 1920,
    "imageHeight": 1080
  },
  {
    "slug": "compressor",
    "title": "Screw Compressor Rotor Optimization",
    "subtitle": "Physics-aware learning for high-dimensional engineering design",
    "description": "Built a closed-loop pipeline that integrates parameter generation, SCORG simulation, and surrogate modeling to accelerate rotor profile design and performance evaluation.",
    "tag": "Optimization · Simulation · Surrogate Modeling",
    "image": "/images/compressor-profile.webp",
    "imageWidth": 1600,
    "imageHeight": 976
  },
  {
    "slug": "vision",
    "title": "Industrial Vision Measurement",
    "subtitle": "Dimension recovery through perspective compensation and inverse modeling",
    "description": "Developed a measurement pipeline combining plane reconstruction, view normalization, object detection, and neural inverse solving for industrial dimension recovery with low-cost depth sensing.",
    "tag": "Vision · Geometry · Measurement",
    "image": "/images/vision-detection.webp",
    "imageWidth": 1179,
    "imageHeight": 1128
  }
],
    },
    focus: {
      cards: [
  {
    "label": "Research Interest",
    "title": "Learning under physical constraints",
    "text": "I am especially interested in methods that improve performance while remaining meaningful for engineering analysis and decision-making."
  },
  {
    "label": "Current Focus",
    "title": "FLIT and YAW",
    "text": "From aerial navigation to wheel-legged locomotion: learning for closed-loop decisions."
  },
  {
    "label": "Long-term Goal",
    "title": "Digital twins",
    "text": "At Beihang, I will focus on digital twins and the connections between physical processes, computational models, and decision optimization."
  }
],
    },
    tools: {
      label: "Small Tools",
      title: "Small tools for everyday work.",
      desc: "Practical Linux hardware and desktop tools built around my own day-to-day needs.",
      more: "View source",
      items: [
        {
          name: "MSI PSU Monitor",
          tag: "Python · GTK · USB HID",
          description: "A native Linux monitor for the MSI MPG Ai1300TS PCIE5, with live output power, temperature, fan speed, connector-power estimates, and local history.",
          url: "https://github.com/LexYoung2005/msi-psu-monitor",
          image: "/images/tools/msi-psu-monitor.webp",
          imageWidth: 1340,
          imageHeight: 860,
          imageAlt: "MSI PSU Monitor Linux desktop dashboard",
        },
        {
          name: "DS916 Linux",
          tag: "Python · Hardware monitoring · Visual editing",
          description: "Linux monitoring and a visual theme editor for the Jonsbo DS916 sensor panel, with CPU and dual NVIDIA GPU data, draggable layers, animated images, and live preview.",
          url: "https://github.com/LexYoung2005/ds916-linux",
          image: "/images/tools/ds916-editor.webp",
          imageWidth: 1354,
          imageHeight: 1195,
          imageAlt: "DS916 Linux visual theme editor",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let’s build something meaningful.",
      desc:
        "I am always open to research collaboration, engineering projects, and conversations about learning-based intelligent systems.",
      email: "Email Me",
      github: "GitHub",
    },
    langButton: "中",
    orientationLabel: "Research Orientation",
    orientationTitle:
      "Learning should do more than fit data — it should serve real systems.",
    orientationText:
      "I am interested in intelligent methods that connect data, physical reasoning, and engineering decision-making, making learning models genuinely useful for modeling, optimization, and control.",
  },
} as const;

export default function Home() {
  const lang = useLanguage();
  const rootRef = usePageMotion(lang);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const updateScroll = () => {
      setScrolled(window.scrollY > 80);
      const sections = ["about", "projects", "focus", "tools", "contact"];
      const current = sections.filter((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.4;
      }).at(-1) ?? "";
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      setActiveSection(atEnd ? "contact" : current);
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      rootRef.current?.style.setProperty("--scroll-progress", String(distance > 0 ? window.scrollY / distance : 0));
      frame = 0;
    };
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [rootRef, lang]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const t = content[lang];

  const toggleLanguage = () => {
    setLanguage(lang === "zh" ? "en" : "zh");
  };

  return (
    <main ref={rootRef} className="homepage min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <header className="fixed inset-x-0 top-0 z-50" data-scrolled={scrolled}>
        <div className="mx-auto max-w-7xl px-4 pt-4 md:px-8">
          <div className={`site-nav relative flex items-center justify-between rounded-full border px-4 py-3 backdrop-blur-xl ${
            scrolled ? "border-black/10 bg-white/90 text-black shadow-lg" : "border-white/15 bg-white/8 text-white"
          }`}>
            <a href="#top" aria-label={lang === "zh" ? "返回首页顶部" : "Back to top"} className="text-sm font-medium uppercase tracking-[0.18em]">YLX</a>
            <nav aria-label={lang === "zh" ? "主要导航" : "Main navigation"} className="hidden items-center gap-1 md:flex">
              {(Object.keys(t.nav) as (keyof typeof t.nav)[]).map((id) => (
                <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} className="nav-link rounded-full px-4 py-2 text-sm">
                  {t.nav[id]}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button type="button" onClick={toggleLanguage} aria-label={lang === "zh" ? "Switch to English" : "切换到中文"} className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                scrolled ? "bg-black text-white hover:bg-black/80" : "border border-white/20 bg-white/5 text-white hover:bg-white/15"
              }`}>{t.langButton}</button>
              <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={lang === "zh" ? (menuOpen ? "关闭导航" : "打开导航") : (menuOpen ? "Close navigation" : "Open navigation")} className="menu-toggle flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full md:hidden">
                <span className={`h-px w-4 bg-current transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
                <span className={`h-px w-4 bg-current transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
              </button>
            </div>
          </div>
          {menuOpen && <nav id="mobile-navigation" aria-label={lang === "zh" ? "移动端导航" : "Mobile navigation"} className="mobile-navigation mt-3 grid grid-cols-2 gap-2 rounded-3xl border border-white/15 bg-[#161616]/95 p-3 text-white shadow-2xl backdrop-blur-xl md:hidden">
            {(Object.keys(t.nav) as (keyof typeof t.nav)[]).map((id) => (
              <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)} className="nav-link rounded-2xl px-4 py-3 text-sm">{t.nav[id]}</a>
            ))}
          </nav>}
        </div>
        <div className="reading-progress" aria-hidden="true" />
      </header>

      <section
        id="top"
        className="relative overflow-hidden px-6 pt-32 md:px-10 md:pt-40"
      >
        <div className="absolute inset-0 bg-black" />

        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-white/8 backdrop-blur-md" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_42%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/5 to-black/70" />
        <div className="absolute inset-x-8 top-8 h-24 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-5xl text-center">
            <p data-enter="1" className="mb-6 text-sm uppercase tracking-[0.26em] text-white/60">
              {t.hero.badge}
            </p>

            <h1 className="hero-title text-4xl font-semibold leading-[1.12] tracking-tight md:text-7xl lg:text-8xl">
              <span className="hero-line"><span>{t.hero.title1}</span></span>{" "}
              <span className="hero-line"><span>{t.hero.title2}</span></span>
            </h1>

            <p data-enter="3" className="mx-auto mt-8 max-w-3xl text-base leading-8 text-white/80 md:text-lg">
              {t.hero.desc}
            </p>

            <div data-enter="4" className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://github.com/lexyoung2005"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
              >
                {t.hero.primary}
              </a>
              <a
                href="mailto:z28120w@outlook.com"
                className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/15"
              >
                {t.hero.secondary}
              </a>
            </div>

            <div data-enter="5" className="mt-14 flex flex-wrap items-center justify-center gap-3">
              {t.hero.chips.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/80 backdrop-blur md:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div data-reveal className="orientation-panel mx-auto mt-20 max-w-6xl rounded-[2.5rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-xl md:mt-24 md:p-6">
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))] p-8 md:p-14">
              <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-white/50">
                    {t.orientationLabel}
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                    {t.orientationTitle}
                  </h2>
                </div>
                <div className="flex items-end">
                  <p className="text-base leading-8 text-white/80 md:text-lg">
                    {t.orientationText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-28 border-t border-white/10 bg-[#0a0a0a]"
      >
        <div data-reveal className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-white/45">
              {t.about.label}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              {t.about.title}
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-white/70 md:text-lg">
              {t.about.p1}
            </p>
            <p className="mt-6 text-base leading-8 text-white/70 md:text-lg">
              {t.about.p2}
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-28 bg-white text-black">
        <span id="research" className="block scroll-mt-28" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div data-reveal className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.24em] text-black/45">
              {t.projects.label}
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              {t.projects.title}
            </h2>
            <p className="mt-6 text-base leading-8 text-black/65 md:text-lg">
              {t.projects.desc}
            </p>
          </div>

          <div className="mt-14 grid gap-6">
            {t.projects.items.map((project) => (
              <div key={project.slug} data-reveal>
                <a href={`/projects/${project.slug}/${lang}/`} className="project-card group block rounded-[2rem] border border-black/8 bg-[#f5f5f7] p-6 md:p-10">
                  <div className="grid items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-12">
                    <div>
                      <p className="text-xs leading-6 tracking-wide text-black/60 md:text-sm">{project.tag}</p>
                      <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight lg:text-4xl">{project.title}</h3>
                      <p className="mt-4 text-base leading-relaxed text-black/60">{project.subtitle}</p>
                      <p className="mt-6 text-base leading-8 text-black/65">{project.description}</p>
                      <span className="mt-8 inline-flex items-center gap-3 text-sm font-medium text-black/65 transition group-hover:text-black">
                        {t.projects.more}<ArrowIcon />
                      </span>
                    </div>
                    <div className={`project-figure flex aspect-[8/5] items-center justify-center overflow-hidden rounded-2xl border border-black/5 p-3 md:p-4 ${project.slug === "compressor" ? "bg-black" : "bg-white"}`}>
                      <Image src={project.image} alt={`${project.title} — ${project.subtitle}`} width={project.imageWidth} height={project.imageHeight} sizes="(min-width: 1280px) 520px, (min-width: 768px) 45vw, 90vw" className="max-h-full w-full object-contain" />
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="focus" className="scroll-mt-28 bg-[#0b0b0b]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-6 md:grid-cols-3">
            {t.focus.cards.map((card) => (
              <div
                key={card.title}
                data-reveal
                className="glass-card rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                  {card.label}
                </p>
                <h3 className="mt-4 text-2xl font-semibold">{card.title}</h3>
                <p className="mt-4 leading-8 text-white/70">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="tools"
        className="scroll-mt-28 border-t border-white/10 bg-[#0a0a0a]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div data-reveal className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.24em] text-white/45">
              {t.tools.label}
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              {t.tools.title}
            </h2>
            <p className="mt-6 text-base leading-8 text-white/70 md:text-lg">
              {t.tools.desc}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {t.tools.items.map((tool) => (
              <a
                key={tool.url}
                href={tool.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${tool.name} — GitHub`}
                data-reveal
                className="tool-card glass-card group flex flex-col rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8"
              >
                <p className="text-sm text-white/45">{tool.tag}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
                  {tool.name}
                </h3>
                <div className="tool-figure mt-6 flex aspect-[8/5] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#101014]">
                  <Image src={tool.image} alt={tool.imageAlt} width={tool.imageWidth} height={tool.imageHeight} sizes="(min-width: 1280px) 520px, (min-width: 768px) 45vw, 90vw" className="max-h-full w-full object-contain" />
                </div>
                <p className="mt-6 flex-1 text-base leading-8 text-white/70">
                  {tool.description}
                </p>
                <span className="mt-8 inline-flex items-center gap-3 text-sm font-medium text-white/65 transition group-hover:text-white">
                  {t.tools.more} <ArrowIcon external />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-28 border-t border-white/10 bg-black"
      >
        <div data-reveal className="mx-auto max-w-5xl px-6 py-20 text-center md:px-10 md:py-28">
          <p className="text-sm uppercase tracking-[0.24em] text-white/45">
            {t.contact.label}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            {t.contact.desc}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:z28120w@outlook.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
            >
              {t.contact.email}
            </a>
            <a
              href="https://github.com/lexyoung2005"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10"
            >
              {t.contact.github}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function ArrowIcon({ external = false }: { external?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" className="card-arrow shrink-0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {external ? <path d="M5 15 15 5M5 5h10v10" /> : <path d="M3 10h14m-5-5 5 5-5 5" />}
  </svg>;
}
