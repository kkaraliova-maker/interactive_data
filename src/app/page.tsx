'use client';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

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

        {/* 1. Diagram Wrapper */}
        <div
          className="diagram-wrapper relative mx-auto w-full"
          style={{
            minWidth: '1021px',
            maxWidth: '1600px',
            aspectRatio: '3 / 2',
            // 2. CSS Background Image
            backgroundImage: `url(${architectureImage.imageUrl})`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        >
          {/* 3. Diagram Overlay */}
          <div className="diagram-overlay absolute inset-0">
            {/* 4. Interactive Elements moved inside overlay */}
            {/* Bronze Data Popover */}
            <Popover>
              <PopoverTrigger asChild>
                {/* 5. Hotspot positioned with percentages */}
                <div
                  className="absolute cursor-pointer border-2 border-transparent transition-colors hover:border-accent"
                  style={{
                    top: '32%',
                    left: '63%',
                    width: '14%',
                    height: '16%',
                  }}
                >
                  {/* 6. Badge positioned relative to hotspot */}
                  <div
                    id="bronze-info-badge"
                    className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-white"
                    style={{ transform: 'translate(50%, -50%)' }}
                  >
                    !
                  </div>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none text-primary">
                      Raw ingestion
                    </h4>
                    <ul className="list-disc pl-4 text-sm text-muted-foreground">
                      <li>
                        batch and streaming data stored in S3 with source
                        metadata and timestamps
                      </li>
                      <li>
                        ingestion via Glue jobs and optional Kafka / IoT streams
                      </li>
                    </ul>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>
    </main>
  );
}
