'use client';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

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
        <div className="relative aspect-[3/2] w-full">
          {/* Bronze Data Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <div
                className="absolute"
                style={{
                  top: '40%',
                  left: '18%',
                  width: '10%',
                  height: '20%',
                  cursor: 'pointer',
                }}
              />
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none text-primary">
                    Raw ingestion
                  </h4>
                  <ul className="list-disc pl-4 text-sm text-muted-foreground">
                    <li>
                      Batch and streaming data stored in S3 with source
                      metadata and timestamps.
                    </li>
                    <li>
                      Ingestion via Glue jobs and optional Kafka / IoT streams.
                    </li>
                  </ul>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </main>
  );
}
