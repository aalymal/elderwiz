import type { Metadata } from "next"
import { Playfair_Display, DM_Sans } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: "ElderWiz — Your Elder Care Guide",
  description:
    "Practical guides and step-by-step playbooks for adult children helping aging parents navigate elder care.",
  keywords: ["elder care", "medicare", "medicaid", "senior care", "aging parents", "caregiver"],
  openGraph: {
    title: "ElderWiz — Your Elder Care Guide",
    description:
      "Practical guides and step-by-step playbooks for adult children helping aging parents navigate elder care.",
    url: "https://elderwiz.com",
    siteName: "ElderWiz",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
