import Logo from './Logo';

export default function PageBrandTreatment({ variant }) {
  return (
    <div className={`iqra-page-brand iqra-page-brand--${variant}`}>
      <span className="iqra-page-brand-shape iqra-page-brand-shape--back" aria-hidden="true" />
      <span className="iqra-page-brand-shape iqra-page-brand-shape--middle" aria-hidden="true" />
      <span className="iqra-page-brand-shape iqra-page-brand-shape--front" aria-hidden="true" />
      <div className="iqra-page-brand-logo">
        <Logo size="hero" theme="light" symbolOnly linkTo={null} className="iqra-page-brand-symbol" />
      </div>
    </div>
  );
}
