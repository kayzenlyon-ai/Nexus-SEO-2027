import React from 'react';

const SEO = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Nexus SEO",
    "operatingSystem": "Web",
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "AggregateOffer",
      "offerCount": "4",
      "lowPrice": "0",
      "highPrice": "199",
      "priceCurrency": "EUR",
      "offers": [
        {
          "@type": "Offer",
          "name": "Audit Freemium",
          "price": "0",
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "name": "Pro",
          "price": "9",
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "name": "Elite",
          "price": "49",
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "name": "Agency",
          "price": "199",
          "priceCurrency": "EUR"
        }
      ]
    },
    "author": {
      "@type": "Organization",
      "name": "KAYZEN SASU"
    }
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(structuredData)}
    </script>
  );
};

export default SEO;
