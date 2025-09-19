import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import BackgroundPattern from "@/components/shared/background-pattern"
import AlertContainer from "@/components/shared/alert-system"
import "./globals.css"
import { Suspense } from "react"

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <title>MATRIZ INMOBILIARIA - Sistema de Gestión</title>
        <meta name="description" content="Sistema completo de gestión inmobiliaria" />
        <meta name="generator" content="v0.app" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <BackgroundPattern />
          {children}
          <AlertContainer />
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
