import Image from 'next/image';
import Link from 'next/link';
import css from './Hero.module.css';

export default function Hero() {
  return (
    <section className={css.hero}>
      <Image
        src="/images/hero.webp"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className={css.image}
      />

      <div className={css.content}>
        <h1 className={css.title}>Find your perfect rental car</h1>
        <p className={css.subtitle}>Reliable and budget-friendly rentals for any journey</p>
        <Link href="/catalog" className={css.button} prefetch={false}>
          View Catalog
        </Link>
      </div>
    </section>
  );
}
