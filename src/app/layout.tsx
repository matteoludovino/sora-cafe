import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sora Café',
  description:
    'Grãos selecionados, tostados com cuidado e preparados com amor. Cada gole é uma pausa que o mundo merece.',
  keywords: ['café', 'cafeteria', 'specialty coffee', 'sora cafe', 'São Paulo'],
  openGraph: {
    title: 'Sora Café',
    description: 'Uma xícara de conforto, servida com alma.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
