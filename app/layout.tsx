import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import { LocaleProvider } from "../lib/LocaleContext";
import { FeatureProvider } from "../lib/FeatureContext";

export const metadata: Metadata = {
  title: "DentalCare Pro – Patient Management",
  description: "Modern dental clinic patient management system.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
      </head>
      <body>
        <FeatureProvider>
          <LocaleProvider>
            <div className="app-shell">
              <Header />
              <main className="page-content">
                {children}
              </main>
            </div>
          </LocaleProvider>
        </FeatureProvider>
      </body>
    </html>
  );
}
