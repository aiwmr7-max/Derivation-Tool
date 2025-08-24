import './globals.css';
import 'katex/dist/katex.min.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Equation Deriver',
  description: 'Derive equations and generate LaTeX code',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
