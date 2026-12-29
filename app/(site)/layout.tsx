import localFont from "next/font/local";
import "./tokens.css";
import "./site.css";
import Footer from "@/components/site/Footer";

const headline = localFont({
  src: "../fonts/RobotoSerif-latin.woff2",
  weight: "100 900",
  variable: "--font-roboto-serif",
  display: "swap",
  // Headlines use the narrow width of this font. See tokens.css.
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
});
const reading = localFont({
  src: "../fonts/EBGaramond-latin.woff2",
  weight: "400 800",
  variable: "--font-eb-garamond",
  display: "swap",
});

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className={`site ${headline.variable} ${reading.variable}`}>
      <a href="#main" className="skip-link">
        Skip to the main part of the page
      </a>
      {children}
      <Footer />
    </div>
  );
}
