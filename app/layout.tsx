import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mohammed Jaseem | Software Engineer',
  description: 'Mohammed Jaseem is a software engineer with a passion for building scalable and efficient web applications.',
  generator: 'Mohammed Jaseem',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
