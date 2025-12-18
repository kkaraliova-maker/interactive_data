'use client';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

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
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-7xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-primary lg:text-4xl">
            Interactive AWS Data Flow
          </h1>
        </header>

        <div
          className="diagram-wrapper relative mx-auto w-full"
          style={{
            minWidth: '1021px',
            maxWidth: '1600px',
          }}
        >
          <div className="relative w-full" style={{ aspectRatio: '3 / 2' }}>
            <Image
              src={architectureImage.imageUrl}
              alt="AWS Architecture Diagram"
              fill
              className="object-cover"
              priority
            />
            <div className="diagram-overlay absolute inset-0 z-10">
              {/* Hotspots will be added here */}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
