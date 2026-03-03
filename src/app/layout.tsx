import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BitWatt - Mentor Bitcoin con Enfoque Energético",
  description: "Aprende Bitcoin usando analogías del sistema eléctrico. Educación financiera responsable para trabajadores del sector energético.",
  keywords: ["bitcoin", "educación", "energía", "electricidad", "ahorro", "dca", "autocustodia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
