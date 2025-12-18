'use client';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const architectureImage = PlaceHolderImages.find(
    (img) => img.id === 'aws-architecture-diagram'
  );

  if (!architectureImage) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <p>Image not found.</p>
      </main>
    );
  }

  return (
    <main
      className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8"
      style={{
        backgroundImage: `url(${architectureImage.imageUrl})`,
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold font-headline text-primary">
            Interactive AWS Data Flow
          </h1>
        </header>
        {/* The card has been removed to make the background visible */}
        <div className="relative aspect-[3/2] w-full">
          {/* Content can be added here over the background image */}
        </div>
      </div>
    </main>
  );
}
