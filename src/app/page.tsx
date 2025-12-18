'use client';
import { S3Bucket } from '@/components/S3Bucket';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const architectureImage = PlaceHolderImages.find(
    (img) => img.id === 'aws-architecture-diagram'
  );

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8" data-container="DiagramRoot">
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
            {/* Domain: AWS Cloud */}
            <div
              className="group absolute"
              style={{
                top: '25%',
                left: '23%',
                width: '54%',
                height: '60%',
              }}
              data-container="DomainContainer"
              data-domain="AWS Cloud"
            >
              {/* Service: S3 */}
              <div
                className="group absolute h-full"
                style={{
                  left: '0%',
                  width: '18.5%',
                }}
                data-container="ServiceContainer"
                data-service="S3"
              >
                {/* Component: Gold Bucket */}
                <S3Bucket
                  name="Gold"
                  position={{ top: '2%', left: '0', width: '100%', height: '25%' }}
                  showInfoBadge={true}
                  popoverContent={
                    <div className="space-y-2">
                      <h4 className="font-medium leading-none">
                        Aggregated and ML-ready
                      </h4>
                      <ul className="list-disc pl-4 text-sm text-muted-foreground">
                        <li>
                          business metrics, operational KPIs, and feature tables
                        </li>
                        <li>
                          business logic applied (turnaround windows, SLA
                          intervals, delay outcomes)
                        </li>
                      </ul>
                    </div>
                  }
                />

                {/* Component: Silver Bucket */}
                <S3Bucket
                  name="Silver"
                  position={{ top: '28%', left: '0', width: '100%', height: '25%' }}
                  showInfoBadge={true}
                  popoverContent={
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
                  }
                />

                {/* Component: Bronze Bucket */}
                <S3Bucket
                  name="Bronze"
                  position={{ top: '55%', left: '0', width: '100%', height: '25%' }}
                  showInfoBadge={true}
                  popoverContent={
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
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
