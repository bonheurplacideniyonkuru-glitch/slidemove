import "./globals.css";
const site = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata = {
 title: { default: "SlideMove | Kigali Bus Routes", template: "%s | SlideMove" },
 description: "Amakuru y'inzira za bisi muri Kigali: reba inzira, aho bisi igeze n'imyanya iboneka kuri SlideMove.",
 applicationName: "SlideMove",
 openGraph: { title: "SlideMove | Kigali Bus Routes", description: "Amakuru y'inzira za bisi muri Kigali.", type: "website", locale: "rw_RW", siteName: "SlideMove" },
 robots: { index: true, follow: true }
};
if (site) { metadata.metadataBase = new URL(site); metadata.alternates = { canonical: "/" }; metadata.openGraph.url = "/"; }
export default function Layout({children}) { return <html lang="rw"><body>{children}</body></html> }
