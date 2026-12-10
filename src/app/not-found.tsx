import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import css from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main className={css.main}>
      <Image src="/images/not-found.webp" alt="" width={414} height={388} preload />
      <h1 className={css.title}>Page not found</h1>
      <p className={css.text}>
        The page or car you are looking for doesn’t exist. Check the address or browse our catalog.
      </p>
      <Link href="/catalog" className={css.button}>
        Go to catalog
      </Link>
    </main>
  );
}
