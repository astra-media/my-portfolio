import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootswatch/dist/sketchy/bootstrap.min.css'
import '../styles/custom.css'

export const metadata = {
  title: 'Nikolas Astra | Support Engineer',
  description:
    'Support Engineer and Full-Stack Web Developer experienced in resolving hardware, software and network issues across Windows, macOS and Linux, including building, upgrading and repairing systems down to the component level.',
  icons: {
    icon: '/selfPortrait/selfPortrait_favicon.png',
    apple: '/selfPortrait/selfPortrait_apple-icon.png',
  },
  openGraph: {
    title: 'Nikolas Astra | Support Engineer',
    description:
      'Support Engineer and Full-Stack Web Developer experienced in resolving hardware, software and network issues across Windows, macOS and Linux, including building, upgrading and repairing systems down to the component level.',
    url: 'https://www.nikastra.com/',
    siteName: 'Nikolas Astra | Support Engineer',
    images: [
      {
        url: 'https://www.nikastra.com/selfPortrait/selfPortrait_Large.jpg',
        width: 1200,
        height: 630,
        alt: 'Self Portrait',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nikolas Astra | Support Engineer',
    description:
      'Support Engineer and Full-Stack Web Developer experienced in resolving hardware, software and network issues across Windows, macOS and Linux, including building, upgrading and repairing systems down to the component level.',
    images: ['https://www.nikastra.com/selfPortrait/selfPortrait_Large.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  )
}
