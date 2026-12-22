import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://fspc.dhiae.space';

const HOME = {
  title: 'Fast Solution PC — Vente & Maintenance Informatique',
  description:
    'Fast Solution PC (FSPC) à Birkhadem, Alger : vente de matériel informatique, location de photocopieurs et imprimantes, réparation de PC, serveurs et réseaux.',
};

const PAGES = {
  '/': HOME,
  '/boutique': {
    title: 'Boutique PC Gaming & composants — Fast Solution PC',
    description:
      'PC gaming, composants, écrans et accessoires. Livraison partout en Algérie, paiement à la livraison.',
  },
  '/boutique/produits': {
    title: 'Tous les produits informatiques — Fast Solution PC',
    description:
      'Parcourez le catalogue Fast Solution PC : ordinateurs, composants, périphériques et accessoires, livrés partout en Algérie.',
  },
  '/apropos': {
    title: 'À propos et contact — Fast Solution PC',
    description:
      'Adresse, téléphone et WhatsApp de Fast Solution PC, matériel informatique et réparation à Birkhadem, Alger.',
  },
  '/panier': { title: 'Panier — Fast Solution PC', noindex: true },
  '/commande': { title: 'Commande — Fast Solution PC', noindex: true },
  '/confirmation': { title: 'Commande confirmée — Fast Solution PC', noindex: true },
};

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!value) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(create.tag);
    el.setAttribute(create.key, create.name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function apply({ title, description, noindex }, path) {
  document.title = title;
  setTag('meta[name="description"]', { tag: 'meta', key: 'name', name: 'description' }, 'content', description || HOME.description);
  setTag('meta[name="robots"]', { tag: 'meta', key: 'name', name: 'robots' }, 'content', noindex ? 'noindex' : null);
  setTag('link[rel="canonical"]', { tag: 'link', key: 'rel', name: 'canonical' }, 'href', noindex ? null : SITE + path);
}

// Title, description and canonical address of each page. A product page sets its own (useProductSeo).
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    if (path.startsWith('/produit/')) return;
    // Unknown addresses show the home page, so they point to it.
    apply(PAGES[path] || HOME, PAGES[path] ? path : '/');
  }, [pathname]);

  return null;
}

export function useProductSeo(product, notFound) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (notFound) {
      apply({ title: 'Produit introuvable — Fast Solution PC', noindex: true }, pathname);
    } else if (product) {
      const text = product.description?.replace(/\s+/g, ' ').trim().slice(0, 155);
      apply(
        {
          title: `${product.name} — Fast Solution PC`,
          description: text || `${product.name} chez Fast Solution PC. Livraison partout en Algérie, paiement à la livraison.`,
        },
        pathname
      );
    }
  }, [product, notFound, pathname]);
}
