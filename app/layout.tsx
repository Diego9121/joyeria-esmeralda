import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-context";

const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-logo",
});

export const metadata: Metadata = {
  title: "Joyería Esmeralda - Joyería Exclusiva en Bolivia",
  description: "Descubre nuestra exclusiva colección de joyería artesanal en Bolivia. Aretes, collares, pulseras y más. Envíos a todo el país.",
  authors: [{ name: "Joyería Esmeralda" }],
  openGraph: {
    title: "Joyería Esmeralda - Joyería Exclusiva",
    description: "Descubre nuestra exclusiva colección de joyería artesanal en Bolivia.",
    url: "https://joyeria-esmeralda.com",
    siteName: "Joyería Esmeralda",
    locale: "es_BO",
    type: "website",
  },
  twitter: {
    title: "Joyería Esmeralda - Joyería Exclusiva",
    description: "Descubre nuestra exclusiva colección de joyería artesanal en Bolivia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joyería Esmeralda - Joyería Exclusiva",
    description: "Piezas únicas de joyería artesanal en Bolivia.",
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect fill='%23D4AF37' width='32' height='32' rx='6'/><text x='16' y='22' text-anchor='middle' font-family='Arial' font-size='14' font-weight='800' fill='white'>JC</text></svg>",
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${montserrat.variable}`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}