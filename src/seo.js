export const SITE_URL = "https://kubotal.io";
export const SITE_NAME = "Kubotal";
export const DEFAULT_IMAGE = `${SITE_URL}/kubotal-logo-hero.png`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Kubotal",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/kubotal-logo-mark.png`,
  email: "contact@kubotal.com",
  description:
    "Kubotal conçoit, déploie et opère des plateformes Data, IA, Kubernetes et GitOps pour les équipes cloud-native.",
  sameAs: [
    "https://okdp.io/",
    "https://www.kubocd.io/",
    "https://github.com/kubauth/kubauth",
  ],
  knowsAbout: [
    "Data platform",
    "Artificial intelligence",
    "Kubernetes",
    "GitOps",
    "MLOps",
    "Open source",
    "Cloud-native infrastructure",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "fr-FR",
};

const pageSchema = (page) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${pageUrl(page)}#webpage`,
  url: pageUrl(page),
  name: page.name,
  headline: page.title,
  description: page.description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "fr-FR",
});

const breadcrumbSchema = (page) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Accueil",
      item: `${SITE_URL}/`,
    },
    ...(page.path === "/"
      ? []
      : [
          {
            "@type": "ListItem",
            position: 2,
            name: page.label,
            item: pageUrl(page),
          },
        ]),
  ],
});

export const pages = {
  "/": {
    path: "/",
    label: "Accueil",
    title: "Kubotal - Plateformes Data, IA, Kubernetes et GitOps",
    name: "Kubotal - Data platforms for AI teams",
    description:
      "Kubotal conçoit, déploie et opère des plateformes Data & IA cloud-native avec Kubernetes, GitOps, MLOps et open source.",
    keywords:
      "Kubotal, plateforme data, IA, Kubernetes, GitOps, MLOps, OKDP, KuboCD, KubAuth, cloud-native",
  },
  "/expertise": {
    path: "/expertise",
    label: "Expertise",
    title: "Expertise Data, IA, Kubernetes et GitOps - Kubotal",
    name: "Expertise Kubotal",
    description:
      "Architecture plateforme data, Kubernetes, GitOps, gouvernance, sécurité et patterns MLOps pour industrialiser les usages IA.",
    keywords:
      "architecture data, plateforme IA, Kubernetes, GitOps, MLOps, data governance, cloud-native",
  },
  "/open-source": {
    path: "/open-source",
    label: "Open source",
    title: "Open source data platform : OKDP, KuboCD, KubAuth - Kubotal",
    name: "Open source Kubotal",
    description:
      "Découvrez les composants open source de l'écosystème Kubotal : OKDP pour plateformes data, KuboCD pour GitOps, KubAuth pour identité cloud-native.",
    keywords: "OKDP, KuboCD, KubAuth, open source, Kubernetes data platform, GitOps, cloud-native identity",
  },
  "/accompagnement": {
    path: "/accompagnement",
    label: "Accompagnement",
    title: "Accompagnement plateforme Data & IA - Kubotal",
    name: "Accompagnement Kubotal",
    description:
      "Kubotal accompagne les équipes CTO, data platform et cloud architecture du cadrage au run : audit, architecture, build et enablement.",
    keywords:
      "accompagnement data platform, conseil IA, architecture cloud, Kubernetes, GitOps, enablement",
  },
  "/contact": {
    path: "/contact",
    label: "Contact",
    title: "Contact Kubotal - Projet Data, IA ou Kubernetes",
    name: "Contact Kubotal",
    description:
      "Contactez Kubotal pour cadrer un projet de plateforme Data & IA, Kubernetes, GitOps, MLOps ou open source cloud-native.",
    keywords: "contact Kubotal, projet data, projet IA, Kubernetes, GitOps, plateforme data",
  },
};

export function pageUrl(page) {
  return `${SITE_URL}${page.path === "/" ? "/" : `${page.path}/`}`;
}

export function schemaForPage(page) {
  return [
    organizationSchema,
    websiteSchema,
    pageSchema(page),
    breadcrumbSchema(page),
  ];
}

export function normalizePathname(pathname) {
  const path = pathname.replace(/\/$/, "") || "/";
  return pages[path] ? path : "/";
}
