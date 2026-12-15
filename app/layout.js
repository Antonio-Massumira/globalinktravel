import "./globals.css";
import { Footer, Header } from "../components/site";

export const metadata = {
  title: {
    default: "Global Link Travel | Viaje mais longe",
    template: "%s | Global Link Travel",
  },
  description: "Viagens, reservas, vistos e experiências turísticas em Moçambique e no mundo. A Global Link Travel acompanha cada etapa da sua viagem.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
