import Header from "@/components/layout/header";
import { TokenRefresher } from "@/components/auth/token-refresher";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <TokenRefresher />
        {children}
      </body>
    </html>
  );
}
