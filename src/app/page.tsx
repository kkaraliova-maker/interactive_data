import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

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
        <header className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold font-headline text-primary">
            Interactive AWS Data Flow
          </h1>
          <p className="text-muted-foreground mt-2">
            An interactive diagram of an AWS data processing pipeline.
          </p>
        </header>
        <Card className="overflow-hidden shadow-2xl border-2">
          <CardContent className="p-0">
            <div className="relative aspect-[3/2] w-full">
              <Image
                src={architectureImage.imageUrl}
                alt={architectureImage.description}
                fill
                className="object-cover"
                data-ai-hint={architectureImage.imageHint}
                priority
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
