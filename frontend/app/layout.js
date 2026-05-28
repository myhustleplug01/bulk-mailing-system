export const metadata = {
  title: 'Bulk Mailing System',
  description: 'Bulk physical mailing platform',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}