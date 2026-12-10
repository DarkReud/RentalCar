import css from './Loader.module.css';

export default function Loader() {
  return (
    <div className={css.overlay} role="status" aria-live="polite">
      <div className={css.modal}>
        <svg className={css.spinner} viewBox="0 0 72 72" aria-hidden>
          <circle className={css.track} cx="36" cy="36" r="33" />
          <circle className={css.arc} cx="36" cy="36" r="33" />
        </svg>
        <div className={css.text}>
          <p className={css.title}>Loading cars...</p>
          <p className={css.description}>
            Please wait while we fetch the best
            <br />
            cars for you
          </p>
        </div>
      </div>
    </div>
  );
}
