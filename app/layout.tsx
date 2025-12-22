export const metadata = {
  title: "Luanda Imóveis — Comprar e Vender Imóveis em Angola",
  description:
    "Portal imobiliário de Angola. Encontre casas, apartamentos, terrenos e imóveis comerciais em Luanda e todo o país.",
  keywords: [
    "imóveis em Angola",
    "casas em Luanda",
    "apartamentos Angola",
    "imobiliária Luanda",
  ],
  openGraph: {
    title: "Luanda Imóveis",
    description: "O maior portal imobiliário de Angola",
    url: "https://luandaimoveis.com",
    siteName: "Luanda Imóveis",
    locale: "pt_AO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
