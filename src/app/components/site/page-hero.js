import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "/images/hero-bali.jpg",
  imageAlt = "Bali-inspired landscape",
  crumbs = [],
  className = "",
  children,
}) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div
        className="photo page-hero-bg"
        style={{ "--image": `url("${image}")` }}
        role="img"
        aria-label={imageAlt}
      />
      <div className="wrap">
        {crumbs.length ? (
          <div className="crumbs">
            <Link href="/">Home</Link>
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`}>
                /{" "}
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </span>
            ))}
          </div>
        ) : null}
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
        {children}
      </div>
    </section>
  );
}
