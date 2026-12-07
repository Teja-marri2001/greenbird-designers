import React from 'react';
import Hero from '../components/home/Hero';
import FeaturedCollections from '../components/home/FeaturedCollections';
import FeaturedDesigns from '../components/home/FeaturedDesigns';
import HowItWorks from '../components/home/HowItWorks';
import WhyChooseGreenBird from '../components/home/WhyChooseGreenBird';
import Testimonials from '../components/home/Testimonials';
import WhatsAppCTA from '../components/home/WhatsAppCTA';
import SEO from '../components/common/SEO';

const HomePage = () => {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://greenbirddesigners.com/#organization',
        'name': 'GreenBird Designers',
        'url': 'https://greenbirddesigners.com',
        'logo': 'https://greenbirddesigners.com/logo.png',
        'slogan': 'You Imagine It. We Stitch It.',
        'description': 'Luxury bespoke Indian tailoring and custom fashion atelier for wedding wear, bridal lehengas, and handcrafted sherwanis.',
        'sameAs': [
          'https://www.instagram.com/greenbirddesigners',
          'https://wa.me/919876543210'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://greenbirddesigners.com/#website',
        'url': 'https://greenbirddesigners.com',
        'name': 'GreenBird Designers',
        'publisher': {
          '@id': 'https://greenbirddesigners.com/#organization'
        }
      }
    ]
  };

  return (
    <div>
      <SEO
        title="GreenBird Designers | Luxury Bespoke Tailoring & Indian Haute Couture"
        description="Experience made-to-measure tailoring and haute couture at GreenBird Designers. Handcrafted bridal lehengas, royal sherwanis, bandhgalas, and celebration wear stitched to your exact measurements."
        canonical="/"
        schemaJson={homeSchema}
      />
      <Hero />
      <FeaturedCollections />
      <FeaturedDesigns />
      <HowItWorks />
      <WhyChooseGreenBird />
      <Testimonials />
      <WhatsAppCTA />
    </div>
  );
};

export default HomePage;
