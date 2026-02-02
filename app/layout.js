import "./globals.css";
import content from "../content.json";

export const metadata = {
  title: content.seo.title,
  description: content.seo.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}