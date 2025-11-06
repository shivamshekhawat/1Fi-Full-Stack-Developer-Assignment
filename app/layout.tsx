import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "EMI Store - Premium Phones with Flexible Payment Plans",
  description:
    "Buy flagship smartphones with zero down payment EMI plans. Flexible 3-24 month terms at competitive interest rates.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
        <footer className="border-t border-border bg-card mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="font-bold mb-4">About EMI Store</h4>
                <p className="text-sm text-muted-foreground">
                  Your trusted destination for premium smartphones with flexible payment options.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="/" className="hover:text-foreground transition">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/#products" className="hover:text-foreground transition">
                      Products
                    </a>
                  </li>
                  <li>
                    <a href="/#faq" className="hover:text-foreground transition">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">EMI Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-foreground transition">
                      How EMI Works
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition">
                      Payment Plans
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition">
                      Eligibility
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Contact</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Email: support@emistore.com</li>
                  <li>Phone: 1800-EMI-STORE</li>
                  <li>Available 24/7</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-8 flex items-center justify-between text-sm text-muted-foreground">
              <p>&copy; 2025 EMI Store. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-foreground transition">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-foreground transition">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
