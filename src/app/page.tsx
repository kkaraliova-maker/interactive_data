'use client';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const architectureImage = PlaceHolderImages.find(
    (img) => img.id === 'aws-architecture-diagram'
  );

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-7xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-primary lg:text-4xl">
            Interactive AWS Data Flow
          </h1>
        </header>

        <div className="diagram-wrapper relative mx-auto w-full max-w-[1600px]">
          {architectureImage && (
            <Image
              src={architectureImage.imageUrl}
              alt={architectureImage.description}
              width={1600}
              height={900}
              className="block h-auto w-full"
              priority
              data-ai-hint={architectureImage.imageHint}
            />
          )}

          <div className="diagram-overlay absolute inset-0 z-10">
            {/* S3 Block Container */}
            <div
              className="group absolute"
              style={{
                top: '25%',
                left: '23%',
                width: '10%',
                height: '60%',
                position: 'relative',
              }}
            >
              {/* Bronze Data Badge */}
              <div
                className="group absolute"
                style={{
                  top: '49%',
                  left: '25%',
                  width: '60%',
                  height: '25%',
                }}
              >
                <Popover>
                  <PopoverTrigger
                    asChild
                    id="bronze-info-badge"
                    className="absolute right-0 top-0 h-full w-full cursor-pointer"
                  >
                    <div className="relative h-full w-full">
                      <div className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
                        !
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium leading-none">
                          Raw ingestion
                        </h4>
                        <ul className="list-disc pl-4 text-sm text-muted-foreground">
                          <li>
                            batch and streaming data stored in S3 with source
                            metadata and timestamps
                          </li>
                          <li>
                            ingestion via Glue jobs and optional Kafka / IoT
                            streams
                          </li>
                        </ul>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Silver Data Badge */}
              <div
                className="group absolute"
                style={{
                  top: '25%',
                  left: '25%',
                  width: '60%',
                  height: '25%',
                }}
              >
                <Popover>
                  <PopoverTrigger
                    asChild
                    id="silver-info-badge"
                    className="absolute right-0 top-0 h-full w-full cursor-pointer"
                  >
                    <div className="relative h-full w-full">
                      <div className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
                        !
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium leading-none">
                          Cleaned and structured
                        </h4>
                        <ul className="list-disc pl-4 text-sm text-muted-foreground">
                          <li>
                            schema enforcement, deduplication, standardization
                          </li>
                          <li>
                            structured datasets aligned with the domain model
                          </li>
                        </ul>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Gold Data Badge */}
              <div
                className="group absolute"
                style={{
                  top: '0%',
                  left: '25%',
                  width: '60%',
                  height: '25%',
                }}
              >
                <Popover>
                  <PopoverTrigger
                    asChild
                    id="gold-info-badge"
                    className="absolute right-0 top-0 h-full w-full cursor-pointer"
                  >
                    <div className="relative h-full w-full">
                      <div className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
                        !
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium leading-none">
                          Aggregated and ML-ready
                        </h4>
                        <ul className="list-disc pl-4 text-sm text-muted-foreground">
                          <li>
                            business metrics, operational KPIs, and feature
                            tables
                          </li>
                          <li>
                            business logic applied (turnaround windows, SLA
                            intervals, delay outcomes)
                          </li>
                        </ul>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
