import React from 'react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import { Scissors, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="py-24 lg:py-32 bg-[#FDFBF7] text-center">
      <Container>
        <div className="max-w-md mx-auto space-y-6">
          <div className="w-16 h-16 rounded-full bg-forest-900 text-gold flex items-center justify-center mx-auto shadow-md">
            <Scissors className="w-8 h-8" />
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-[#8f6d08] font-mono font-semibold">
            404 Page Not Found
          </span>

          <h1 className="text-3xl sm:text-4xl font-serif text-forest-950 font-normal">
            A Stitch Out Of Place
          </h1>

          <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
            The page you are looking for does not exist or has been relocated. Return to our atelier to continue exploring bespoke collections.
          </p>

          <div className="pt-2">
            <Button to="/" variant="primary" size="md" icon={ArrowLeft}>
              Return to Atelier Home
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default NotFoundPage;
