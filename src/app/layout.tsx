import "./globals.css";

export const metadata = {
  title: "Ali Ahmad Code Editor",
  description: "Mini live code editor by Ali Ahmad",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
