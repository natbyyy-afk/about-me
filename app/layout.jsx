
import "./globals.css";

export const metadata = {
  title: "ABOUT ME",
  description: "Crea y comparte tu página personal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

