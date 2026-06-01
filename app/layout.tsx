import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Template Variables Validator',
  description: 'Validate prompt variables before production deployment. Catch undefined variables and edge cases before they reach your users.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fac4fac4-3cee-44e6-afbc-b538b3dacd99"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
