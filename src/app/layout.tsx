import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FloraNow Application Hub',
  description: 'Central hub for FloraNow internal applications',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}