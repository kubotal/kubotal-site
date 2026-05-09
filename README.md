# Kubotal site

Site vitrine moderne pour Kubotal, orienté Data, IA, Kubernetes et open source.

## Déploiement

Ce dépôt est prévu pour héberger la nouvelle version du site sans écraser l'ancien site de production.

- L'ancien site `https://kubotal.io/` est actuellement servi par GitHub Pages depuis `kubotal/kubotal.io`.
- Le nouveau site peut être déployé sur Vercel ou GitHub Pages.
- Pour remplacer officiellement `kubotal.io`, il faudra soit mettre à jour le dépôt `kubotal/kubotal.io`, soit déplacer le domaine custom vers le nouveau projet.

## Choix proposés

- Technologie : React + Vite.
- Animations site : Motion for React, canvas léger et micro-interactions.
- Animation de marque : composition Remotion disponible dans `src/remotion`.
- Direction artistique : thème clair par défaut, switch sombre noir.
- Logo : monogramme K minimal, flux data et points distribués.

## Lancer en local

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
```

## Remotion

```bash
npm run remotion:preview
npm run remotion:render
```
