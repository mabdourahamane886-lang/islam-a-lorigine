# Refonte V2 — L’Islam à l’Origine

Phase 1 : accueil responsive, navigation mobile, recherche de rubriques, bibliothèque, préférence linguistique persistante, manifeste Web. Les routes existantes et les logos sont conservés.

## Architecture cible
Web Next.js → API serveur → authentification et PostgreSQL → stockage média → corpus documentaire et IA RAG. Les applications natives pourront réutiliser l'API via Capacitor. Aucun secret dans le dépôt public.

## Phases non implémentées
- Authentification, profils, RLS, migration et sauvegardes.
- Administration et publication avec validation des sources.
- Islam IA : corpus autorisé, citations vérifiables, distinction avis et faits.
- Paiements : contrats et webhooks signés.
- Android/iOS : configuration, compilation et tests physiques.
- PWA : service worker, cache et icônes PNG à tester.

## Validation avant fusion
Compiler Next.js, vérifier toutes les routes historiques, la recherche FR/AR, le changement de langue après navigation, les petits écrans et la navigation clavier. Vérifier le proxy Cloudflare et l'origine Vercel après déploiement.
