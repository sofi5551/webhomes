import { useEffect } from 'react'
import { Poppins } from 'next/font/google'
import Head from 'next/head'
import Script from 'next/script'
import { GTM_ID } from '@/lib/seo'
import { trackEvent } from '@/lib/track'
import "@/styles/globals.css"

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

export default function App({ Component, pageProps }) {
  // One listener counts every tap on a phone link, on any page.
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest && e.target.closest('a[href^="tel:"]')
      if (link) trackEvent('phone_click', { page_path: window.location.pathname })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <Head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
      <Script id="gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <main className={poppins.className} style={{ fontFamily: "'Poppins', sans-serif" }}>
        <Component {...pageProps} />
      </main>
    </>
  )
}
