import { fontVars } from "@/app/fonts";
import { Providers } from "@/components/providers";
import { metadataFor } from "@/i18n/metadata";
import "../globals.css";

// Sem JS, os elementos que entram com fade ficariam invisíveis.
const NOSCRIPT =
  "[style*=opacity]{opacity:1!important;transform:none!important;filter:none!important}";

export const metadata = metadataFor("pt-br");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${fontVars} antialiased`}>
      <body className="font-sans">
        <noscript>
          <style>{NOSCRIPT}</style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
