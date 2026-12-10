import type { Metadata } from 'next';
import CatalogClient from './CatalogClient';
import css from './page.module.css';

export const metadata: Metadata = {
  title: 'Catalog',
  description: 'Browse available rental cars and filter them by brand, price and mileage.',
};

export default function CatalogPage() {
  return (
    <main className={css.main}>
      <section className={css.section}>
        <h1 className="visually-hidden">Car catalog</h1>
        <CatalogClient />
      </section>
    </main>
  );
}
