'use client';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export default function Home() {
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
          <img
            src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275973.png"
            alt="AWS Architecture Diagram"
            className="block h-auto w-full"
          />
          <div className="diagram-overlay absolute inset-0 z-10">
            <Popover>
              <PopoverTrigger asChild>
                <div
                  className="group absolute cursor-pointer"
                  style={{
                    top: '32%',
                    left: '63%',
                    width: '14%',
                    height: '16%',
                  }}
                >
                  <div
                    id="bronze-info-badge"
                    className="absolute -right-1 -top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white"
                  >
                    !
                  </div>
                  <div className="h-full w-full rounded-md border-2 border-transparent group-hover:border-accent"></div>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Raw ingestion</h4>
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
