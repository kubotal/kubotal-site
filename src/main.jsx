import React, { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  Handshake,
  KeyRound,
  Network,
  ShieldCheck,
} from "lucide-react";

import { BackgroundPathLayer } from "@/components/ui/background-paths";
import FeatureSection from "@/components/ui/stack-feature-section";
import { normalizePathname, pageUrl, pages, schemaForPage } from "./seo.js";
import "./styles.css";

const APP_BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

function assetPath(path) {
  return `${APP_BASE}${path}`;
}

function appPath(path) {
  return path === "/" ? `${APP_BASE || ""}/` : `${APP_BASE}${path}`;
}

function stripAppBase(pathname) {
  if (!APP_BASE) return pathname;
  if (pathname === APP_BASE) return "/";
  if (pathname.startsWith(`${APP_BASE}/`)) return pathname.slice(APP_BASE.length) || "/";
  return pathname;
}

const services = [
  {
    icon: Database,
    label: "Open source",
    name: "OKDP",
    url: "https://okdp.io/en/",
    title: "Kubernetes data platform",
    body: "Socle ouvert pour workloads data et IA.",
    pageBody:
      "Standardiser les environnements data, accélérer les workloads IA et garder la maîtrise de la plateforme.",
    points: ["Kubernetes-native", "Workloads data & IA", "Gouvernance ouverte"],
  },
  {
    icon: GitBranch,
    label: "Delivery",
    name: "KuboCD",
    url: "https://www.kubocd.io/",
    title: "GitOps delivery",
    body: "Déploiements reproductibles pour plateformes.",
    pageBody:
      "Déployer des plateformes cloud-native avec des environnements reproductibles et un delivery contrôlé.",
    points: ["GitOps", "Déploiements contrôlés", "Multi-environnements"],
  },
  {
    icon: KeyRound,
    label: "Identity",
    name: "KubAuth",
    url: "https://github.com/kubauth/kubauth",
    title: "Cloud-native identity",
    body: "Identité pilotée comme ressources Kubernetes.",
    pageBody:
      "Gérer l'identité comme un composant d'infrastructure cloud-native, lisible et automatisable.",
    points: ["Identity as code", "Kubernetes resources", "Sécurité plateforme"],
  },
];

const expertise = [
  { icon: Network, title: "Architecture plateforme", body: "Socle data, sécurité, gouvernance.", chips: ["Lakehouse", "IAM", "Observabilité"] },
  { icon: GitBranch, title: "Kubernetes & GitOps", body: "Infra déclarative, delivery reproductible.", chips: ["K8s", "GitOps", "Multi-env"] },
  { icon: BrainCircuit, title: "AI-ready data", body: "Pipelines, compute et patterns MLOps.", chips: ["Pipelines", "MLOps", "Compute"] },
  { icon: Handshake, title: "Enablement", body: "Runbooks, transfert et passage au run.", chips: ["Audit", "Run", "Coaching"] },
];

const routeCards = [
  { icon: Network, href: "/expertise/", label: "Expertise", title: "Architecture data & IA", body: "Cadrage, Kubernetes, gouvernance et patterns MLOps." },
  { icon: Code2, href: "/open-source/", label: "Open source", title: "OKDP, KuboCD, KubAuth", body: "Des composants ouverts pour plateformes cloud-native." },
  { icon: Handshake, href: "/accompagnement/", label: "Accompagnement", title: "Du cadrage au run", body: "Audit, build, transfert et delivery avec vos équipes." },
  { icon: ArrowRight, href: "/contact/", label: "Contact", title: "Qualifier un projet", body: "Un échange court pour cadrer vos priorités." },
];

function Logo() {
  return (
    <span className="logo" aria-label="Kubotal">
      <img className="logo-image" src={assetPath("/kubotal-logo-mark.png")} alt="" />
      <strong>Kubotal</strong>
    </span>
  );
}

function getRoute() {
  return normalizePathname(stripAppBase(window.location.pathname));
}

function useRoute() {
  const [pathname, setPathname] = useState(getRoute);

  useEffect(() => {
    const updateRoute = () => setPathname(getRoute());
    window.addEventListener("popstate", updateRoute);
    window.addEventListener("kubotal:navigation", updateRoute);
    return () => {
      window.removeEventListener("popstate", updateRoute);
      window.removeEventListener("kubotal:navigation", updateRoute);
    };
  }, []);

  return pathname;
}

function handleInternalNavigation(event) {
  const href = event.currentTarget.getAttribute("href");
  if (!href || !href.startsWith("/") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(href, window.location.origin);
  const nextPath = normalizePathname(stripAppBase(url.pathname));
  if (!pages[nextPath]) return;
  event.preventDefault();
  window.history.pushState({}, "", appPath(nextPath));
  window.dispatchEvent(new Event("kubotal:navigation"));
}

function setMetaAttribute(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    const match = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (match) element.setAttribute(match[1], match[2]);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function setLinkAttribute(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function applyPageSeo(pathname) {
  const page = pages[pathname] || pages["/"];
  const canonical = pageUrl(page);

  document.title = page.title;
  document.documentElement.lang = "fr";
  setMetaAttribute('meta[name="description"]', "content", page.description);
  setMetaAttribute('meta[name="keywords"]', "content", page.keywords);
  setMetaAttribute('meta[name="robots"]', "content", "index, follow, max-image-preview:large");
  setMetaAttribute('meta[property="og:title"]', "content", page.title);
  setMetaAttribute('meta[property="og:description"]', "content", page.description);
  setMetaAttribute('meta[property="og:url"]', "content", canonical);
  setMetaAttribute('meta[name="twitter:title"]', "content", page.title);
  setMetaAttribute('meta[name="twitter:description"]', "content", page.description);
  setLinkAttribute("canonical", canonical);

  const id = "kubotal-route-schema";
  let schema = document.getElementById(id);
  if (!schema) {
    schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.id = id;
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify(schemaForPage(page));
}

function DataCanvas() {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const nodes = [];
    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes.length = 0;
      const count = Math.min(60, Math.max(28, Math.floor((width * height) / 26000)));
      for (let i = 0; i < count; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          r: Math.random() * 1.3 + 0.8,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const node of nodes) {
        if (!reduceMotion) {
          node.x += node.vx;
          node.y += node.vy;
        }
        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      }
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < 136) {
            ctx.strokeStyle = `rgba(20,120,255,${(1 - distance / 136) * 0.13})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const node of nodes) {
        ctx.fillStyle = "rgba(9,17,31,0.16)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  return <canvas className="data-canvas" ref={canvasRef} aria-hidden="true" />;
}

function AmbientMotion() {
  return (
    <div className="ambient-motion" aria-hidden="true">
      <BackgroundPathLayer className="global-path-layer" opacity={0.75} />
      {[0, 1, 2, 3, 4].map((item) => (
        <span className="global-line" key={item} />
      ))}
    </div>
  );
}

function PageBackgroundMark({ currentPage }) {
  return (
    <motion.div
      className={`page-background-mark page-background-mark-${currentPage}`}
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.96, rotate: -9 }}
      animate={{ opacity: 1, scale: 1, rotate: -8 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <img src={assetPath("/kubotal-logo-mark.png")} alt="" />
    </motion.div>
  );
}

function TopNav({ currentPage }) {
  return (
    <header className="site-header">
      <a className="brand-link" href={appPath("/")} onClick={handleInternalNavigation}>
        <Logo />
      </a>
      <nav className="main-nav" aria-label="Navigation principale">
        <a className={currentPage === "expertise" ? "active" : undefined} href={appPath("/expertise/")} onClick={handleInternalNavigation}>Expertise</a>
        <a className={currentPage === "open-source" ? "active" : undefined} href={appPath("/open-source/")} onClick={handleInternalNavigation}>Open source</a>
        <a className={currentPage === "accompagnement" ? "active" : undefined} href={appPath("/accompagnement/")} onClick={handleInternalNavigation}>Accompagnement</a>
        <a className={currentPage === "contact" ? "active" : undefined} href={appPath("/contact/")} onClick={handleInternalNavigation}>Contact</a>
      </nav>
      <a className="header-pill filled" href={appPath("/contact/")} onClick={handleInternalNavigation}>
        Parler projet
      </a>
    </header>
  );
}

function ButtonLink({ href, children, variant = "primary" }) {
  const resolvedHref = href.startsWith("/") ? appPath(href) : href;
  return (
    <a className={`button ${variant}`} href={resolvedHref} onClick={href.startsWith("/") ? handleInternalNavigation : undefined}>
      {children}
    </a>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <motion.p className="pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          Data · Kubernetes · IA
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          Data platforms for <span>AI teams</span>
        </motion.h1>
        <motion.p className="lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          Kubotal conçoit, déploie et opère des infrastructures data ouvertes pour industrialiser les usages IA.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
          <ButtonLink href="/contact/">Discuter d’un projet <ArrowRight size={18} /></ButtonLink>
          <ButtonLink href="/open-source/" variant="ghost">Voir l’open source</ButtonLink>
        </motion.div>
      </section>
      <section className="route-gallery">
        {routeCards.map(({ icon: Icon, ...item }, index) => (
          <motion.a
            className="route-card"
            href={appPath(item.href)}
            key={item.href}
            onClick={handleInternalNavigation}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.06 }}
          >
            <span><Icon size={18} /> {item.label}</span>
            <strong>{item.title}</strong>
            <p>{item.body}</p>
          </motion.a>
        ))}
      </section>
      <section className="answer-section" aria-labelledby="home-answer-title">
        <p className="eyebrow">Positionnement</p>
        <h2 id="home-answer-title">Que fait Kubotal ?</h2>
        <p>
          Kubotal aide les équipes CTO, data platform et cloud architecture à construire des plateformes data et IA
          ouvertes, industrialisées et exploitables. L’entreprise intervient sur l’architecture Kubernetes, le delivery
          GitOps, les pipelines data, la gouvernance, l’observabilité, la sécurité et les patterns MLOps. Kubotal
          privilégie des socles cloud-native composables plutôt que des plateformes fermées, afin de permettre aux
          équipes internes de garder la maîtrise technique, de réduire le verrouillage fournisseur et de passer plus vite
          du prototype IA à la production. Son écosystème open source s’articule notamment autour d’OKDP, KuboCD et
          KubAuth.
        </p>
      </section>
    </>
  );
}

function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="page-hero">
      <motion.div className="page-hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </motion.div>
      {children}
    </section>
  );
}

function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Architecture data, Kubernetes et IA-ready."
        lead="Kubotal cadre, construit et opère des plateformes ouvertes, maintenables et prêtes pour les workloads IA."
      >
        <div className="page-stack">
          {["Lakehouse", "Kubernetes", "GitOps", "MLOps"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </PageHero>
      <section className="expertise-grid">
        {expertise.map(({ icon: Icon, ...item }, index) => (
          <motion.article className={index === 0 ? "expertise-card featured" : "expertise-card"} key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="card-top"><span>{String(index + 1).padStart(2, "0")}</span><Icon size={22} /></div>
            <div><h2>{item.title}</h2><p>{item.body}</p></div>
            <div className="chips">{item.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
          </motion.article>
        ))}
      </section>
      <section className="answer-section compact" aria-labelledby="expertise-answer-title">
        <p className="eyebrow">Méthode</p>
        <h2 id="expertise-answer-title">Comment Kubotal structure une plateforme Data & IA ?</h2>
        <p>
          Kubotal commence par clarifier les workloads, les contraintes de sécurité, les standards d’exploitation et le
          niveau de maturité des équipes. L’architecture cible combine Kubernetes, GitOps, observabilité, contrôle des
          accès, orchestration data et patterns MLOps. L’objectif est de livrer une plateforme reproductible, auditable et
          prête pour les usages IA, avec des runbooks et des décisions techniques compréhensibles par les équipes internes.
        </p>
      </section>
    </>
  );
}

function OpenSourcePage() {
  return (
    <>
      <PageHero
        eyebrow="Open source"
        title="Open source pour plateformes data & IA."
        lead="Kubotal développe, contribue et intègre des composants cloud-native pour construire des socles ouverts."
      >
        <FeatureSection compact className="opensource-stack-orbit" />
      </PageHero>
      <section className="open-products">
        {services.map(({ icon: Icon, ...service }, index) => (
          <motion.article className={index === 0 ? "open-product featured" : "open-product"} key={service.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="card-top"><span>{service.label}</span><Icon size={23} /></div>
            <strong>{service.name}</strong>
            <h2>{service.title}</h2>
            <p>{service.pageBody}</p>
            <ul>{service.points.map((point) => <li key={point}><ShieldCheck size={16} /> {point}</li>)}</ul>
            <a className="open-product-link" href={service.url} target="_blank" rel="noreferrer">Ouvrir le projet <ExternalLink size={17} /></a>
          </motion.article>
        ))}
      </section>
      <section className="answer-section compact" aria-labelledby="opensource-answer-title">
        <p className="eyebrow">Ecosystème</p>
        <h2 id="opensource-answer-title">Pourquoi Kubotal investit dans l’open source ?</h2>
        <p>
          Kubotal utilise l’open source comme levier de transparence, de portabilité et de maîtrise opérationnelle. OKDP
          sert de socle pour accélérer les plateformes data cloud-native, KuboCD apporte une logique de delivery GitOps,
          et KubAuth traite l’identité comme un composant d’infrastructure automatisable. Ces briques permettent aux
          équipes de construire sans dépendre d’une boîte noire, tout en gardant un chemin clair vers la production.
        </p>
      </section>
    </>
  );
}

function AccompagnementPage() {
  const steps = [
    ["01", "Cadrage", "Contexte, contraintes, risques et priorités."],
    ["02", "Architecture", "Socle cible, sécurité et gouvernance."],
    ["03", "Build", "Implémentation guidée avec patterns réutilisables."],
    ["04", "Enablement", "Runbooks, transfert et passage au run."],
  ];
  return (
    <>
      <PageHero
        eyebrow="Accompagnement"
        title="Du cadrage au run, avec vos équipes."
        lead="Une intervention courte, technique, orientée delivery et reprise par vos équipes."
      >
        <div className="page-stack dark">
          {["Audit court", "Architecture cible", "Build platform", "Enablement"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </PageHero>
      <section className="delivery-board">
        {steps.map(([number, title, body]) => (
          <motion.article key={title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span>{number}</span><h2>{title}</h2><p>{body}</p>
          </motion.article>
        ))}
      </section>
      <section className="answer-section compact" aria-labelledby="accompagnement-answer-title">
        <p className="eyebrow">Delivery</p>
        <h2 id="accompagnement-answer-title">Quel accompagnement pour une équipe data platform ?</h2>
        <p>
          Kubotal intervient avec une approche courte et technique : cadrage, architecture cible, implémentation, transfert
          et passage au run. L’accompagnement vise à produire des fondations concrètes plutôt qu’un document théorique :
          environnements reproductibles, décisions d’architecture, automatisation GitOps, règles de sécurité, monitoring
          et runbooks que les équipes peuvent reprendre après la mission.
        </p>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <section className="contact-page">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <p className="eyebrow">Contact</p>
          <h1>Parlons de votre plateforme data.</h1>
          <p className="lead">Un échange simple pour comprendre votre contexte, vos workloads IA et vos priorités d’infrastructure.</p>
        </motion.div>
        <motion.div className="contact-panel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Logo />
          <a className="contact-email" href="mailto:contact@kubotal.com">contact@kubotal.com <ArrowRight size={18} /></a>
          <div className="contact-topics">
            <span><Database size={18} /> Plateforme data</span>
            <span><GitBranch size={18} /> GitOps & Kubernetes</span>
            <span><BrainCircuit size={18} /> Workloads IA</span>
          </div>
        </motion.div>
      </section>
      <section className="answer-section compact" aria-labelledby="contact-answer-title">
        <p className="eyebrow">Premier échange</p>
        <h2 id="contact-answer-title">Quand contacter Kubotal ?</h2>
        <p>
          Contactez Kubotal lorsque votre équipe doit cadrer une plateforme data, fiabiliser des déploiements Kubernetes,
          industrialiser des workloads IA ou reprendre la maîtrise d’un socle cloud-native. Le premier échange sert à
          qualifier les objectifs, les contraintes, les risques et le niveau d’accompagnement utile : audit court,
          architecture cible, build plateforme, GitOps, MLOps ou enablement d’équipe.
        </p>
      </section>
    </>
  );
}

function App() {
  const pathname = useRoute();
  const currentPage = { "/": "home", "/expertise": "expertise", "/open-source": "open-source", "/accompagnement": "accompagnement", "/contact": "contact" }[pathname] || "home";

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.dataset.theme = "light";
    applyPageSeo(pathname);
  }, [pathname]);

  return (
    <>
      <DataCanvas />
      <AmbientMotion />
      <TopNav currentPage={currentPage} />
      <PageBackgroundMark currentPage={currentPage} />
      <main id="top">
        {currentPage === "home" && <HomePage />}
        {currentPage === "expertise" && <ExpertisePage />}
        {currentPage === "open-source" && <OpenSourcePage />}
        {currentPage === "accompagnement" && <AccompagnementPage />}
        {currentPage === "contact" && <ContactPage />}
      </main>
      <footer>
        <Logo />
        <span>© 2026 Kubotal</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
