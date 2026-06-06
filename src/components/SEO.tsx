import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BUSINESS_NAME, ADDRESS, PHONE_NUMBER, SOCIAL_LINKS } from '../constants';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  type?: string;
}

const SEO: React.FC<SEOProps> = ({ 
  title = `${BUSINESS_NAME} | Handmade Hair Accessories & Custom Design`, 
  description = "Chuadanga Beauty Collection-এ পাওয়া যাচ্ছে handmade hair band, side clip, চুলের ক্লিপ, চুমকি-পুঁতির কাজ, জামা-কাপড়ের কাস্টম ডিজাইন ও বাচ্চাদের এক্সেসরিজ।",
  canonical = "https://chuadangabeauty.com", // Placeholder domain
  type = "website"
}) => {
  const siteTitle = title.includes(BUSINESS_NAME.split(' ')[0]) ? title : `${title} | ${BUSINESS_NAME}`;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": BUSINESS_NAME,
    "image": "https://chuadangabeauty.com/logo.png",
    "@id": "https://chuadangabeauty.com",
    "url": "https://chuadangabeauty.com",
    "telephone": PHONE_NUMBER,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": ADDRESS,
      "addressLocality": "Chuadanga",
      "postalCode": "7200",
      "addressCountry": "BD"
    },
    "areaServed": "Chuadanga",
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 23.6423,
      "longitude": 88.8475
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "22:00"
    },
    "sameAs": [
      SOCIAL_LINKS.FACEBOOK,
      SOCIAL_LINKS.INSTAGRAM
    ]
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Keywords */}
      <meta name="keywords" content="হ্যান্ডমেড এক্সেসরিজ, হেয়ার ব্যান্ড, সাইড ক্লিপ, বাচ্চাদের এক্সেসরিজ, কাস্টম ডিজাইন, চুয়াডাঙ্গা বিউটি কালেকশন, handmade accessories BD, hair bands Chuadanga, chumki punti design" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={BUSINESS_NAME} />
      <meta property="og:image" content="https://chuadangabeauty.com/og-image.jpg" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://chuadangabeauty.com/og-image.jpg" />

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>

      {/* Security & Performance */}
      <meta name="theme-color" content="#BC4B51" />
    </Helmet>
  );
};

export default SEO;

