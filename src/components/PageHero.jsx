/* eslint-disable react/prop-types */
// Slim title band shown at the top of every subpage.
export default function PageHero({ title, subtitle }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  );
}
