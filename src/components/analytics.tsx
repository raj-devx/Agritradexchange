import Script from "next/script";

/**
 * Optional analytics, enabled purely by environment variables (nothing loads when they are unset):
 *  - NEXT_PUBLIC_PLAUSIBLE_DOMAIN  e.g. agritradexchange.com  (privacy-friendly, cookie-less)
 *  - NEXT_PUBLIC_GA_ID             e.g. G-XXXXXXXXXX          (Google Analytics 4)
 */
export function Analytics() {
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <>
      {plausible && <Script defer data-domain={plausible} src="https://plausible.io/js/script.js" strategy="afterInteractive" />}
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}</Script>
        </>
      )}
    </>
  );
}
