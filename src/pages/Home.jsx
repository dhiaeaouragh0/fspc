import React from 'react';
import Navbar from '@/components/fs-pc/Navbar';
import Hero from '@/components/fs-pc/Hero';
import ProductCatalog from '@/components/fs-pc/ProductCatalog';
import Services from '@/components/fs-pc/Services';
import Partners from '@/components/fs-pc/Partners';
import QuoteForm from '@/components/fs-pc/QuoteForm';
import SiteFooter from '@/components/fs-pc/SiteFooter';

export default function Home() {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <Navbar overDark />
      <main>
        <Hero />
        <ProductCatalog />
        <Services />
        <Partners />
        <QuoteForm />
      </main>
      <SiteFooter />
    </div>
  );
}