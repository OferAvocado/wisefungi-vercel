import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

export default function SEO({ 
  title, 
  description, 
  canonicalPath, 
  schema,
  image
}) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  const baseUrl = 'https://wise-fungi.com';
  
  // Ensure path starts with /
  const path = canonicalPath ? (canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`) : '';
  const canonicalUrl = `${baseUrl}${path}`;

  // Use specified image or default og-image
  const imageUrl = image || `${baseUrl}/og-image.png`;

  // Generate hreflang tags based on the current path
  // If the path is language-prefixed (e.g., /he/interactions/...), we replace it
  const generateHreflang = (lang) => {
    if (!path) return `${baseUrl}/${lang}`;
    
    // Remove current language prefix if it exists
    let cleanPath = path;
    const langPrefixes = ['/en', '/he', '/es', '/ru'];
    for (const prefix of langPrefixes) {
      if (cleanPath.startsWith(prefix)) {
        cleanPath = cleanPath.substring(prefix.length);
        break;
      }
    }
    
    // Default to /en if no prefix was found but we want a different lang
    // Actually, let's just append the lang prefix
    if (!cleanPath.startsWith('/')) cleanPath = '/' + cleanPath;
    
    return `${baseUrl}/${lang}${cleanPath === '/' ? '' : cleanPath}`;
  };

  return (
    <Helmet>
      <title>{title ? `${title} | Wise Fungi` : 'Wise Fungi'}</title>
      {description && <meta name="description" content={description} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title ? `${title} | Wise Fungi` : 'Wise Fungi'} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={canonicalUrl} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={title ? `${title} | Wise Fungi` : 'Wise Fungi'} />
      {description && <meta property="twitter:description" content={description} />}
      <meta property="twitter:image" content={imageUrl} />
      <meta property="twitter:url" content={canonicalUrl} />

      <link rel="image_src" href={imageUrl} />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      
      {canonicalPath && <link rel="canonical" href={canonicalUrl} />}
      
      {canonicalPath && (
        <>
          <link rel="alternate" hreflang="en" href={generateHreflang('en')} />
          <link rel="alternate" hreflang="he" href={generateHreflang('he')} />
          <link rel="alternate" hreflang="es" href={generateHreflang('es')} />
          <link rel="alternate" hreflang="ru" href={generateHreflang('ru')} />
          <link rel="alternate" hreflang="x-default" href={generateHreflang('en')} />
        </>
      )}

      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
