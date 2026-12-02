import type { Metadata } from 'next'
import './globals.css'
import ScrollUI from './components/ScrollUI'
import { ResumeProvider } from './context/ResumeContext'

export const metadata: Metadata = {
  title: 'Parth Sharma — Full Stack Java Developer',
  description:
    'Full Stack Java Developer building Spring Boot REST APIs, React interfaces, secure auth systems, and AWS-deployed web applications.',
  keywords: [
    'Parth Sharma',
    'Full Stack Java Developer',
    'Java Developer',
    'Spring Boot',
    'React.js',
    'Java 21',
    'REST APIs',
    'Redis',
    'MongoDB',
    'AWS',
    'Noida',
    'Software Developer',
  ],
  authors: [{ name: 'Parth Sharma', url: 'https://github.com/parthsharma1-art' }],
  creator: 'Parth Sharma',
  openGraph: {
    title: 'Parth Sharma — Full Stack Java Developer',
    description:
      'Full Stack Java Developer building Spring Boot REST APIs, React interfaces, Redis caching, and AWS cloud deployments.',
    url: 'https://parthsharma-portfolio-site.vercel.app',
    siteName: 'Parth Sharma',
    type: 'website',
    images: [
      {
        url: 'https://ik.imagekit.io/xuh3db9z6/ParthSharma_Photo%20(19KB).jpeg?updatedAt=1791285214088',
        width: 800,
        height: 800,
        alt: 'Parth Sharma',
      },
    ],
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#0a0b0e] text-[#f4f4f5] selection:bg-sky-400/20 selection:text-sky-200 font-sans overflow-x-hidden">
        <ResumeProvider>
          <ScrollUI />
          {children}
        </ResumeProvider>
      </body>
    </html>
  )
}
