import './globals.css'

export const metadata = {
  title: 'Claude Desktop & MCPs - Taller',
  description: 'Taller interno: Potencia tu productividad con herramientas locales',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
