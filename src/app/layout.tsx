import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Rajputana Grand Palace | Jaipur | Luxury Heritage Hotel, Café & Royal Suites",
  description:
    "Step into a world where 19th-century Rajput grandeur meets modern luxury. Rajputana Grand Palace — a heritage hotel, royal café, and curated experiences in the heart of Jaipur.",
  openGraph: {
    title: "Rajputana Grand Palace | Jaipur",
    description:
      "A 19th-century palace reimagined as India's most exclusive heritage hotel and café.",
    type: "website",
    locale: "en_IN",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
