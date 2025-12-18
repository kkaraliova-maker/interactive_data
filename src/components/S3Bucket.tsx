'use client';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Info } from 'lucide-react';
import React from 'react';

type S3BucketProps = {
  name: string;
  position: {
    top: string;
    left: string;
    width: string;
    height: string;
  };
  popoverContent: React.ReactNode;
  showInfoBadge?: boolean;
};

export function S3Bucket({
  name,
  position,
  popoverContent,
  showInfoBadge = false,
}: S3BucketProps) {
  return (
    <div
      className="group absolute"
      style={position}
      data-container="ComponentContainer"
      data-component={name}
    >
      <div
        className="relative h-full w-full"
        data-role="visual-anchor"
        style={{ left: '40%', width: '40%', height: '70%' }}
      >
        {showInfoBadge && (
          <div
            data-container="InteractiveLayer"
            className="absolute right-0 top-0"
            style={{
              width: '20px',
              height: '20px',
              transform: 'translate(25%, -25%)',
            }}
          >
            <Popover>
              <PopoverTrigger
                asChild
                id={`${name.toLowerCase()}-info-badge`}
                className="h-full w-full cursor-pointer"
              >
                <div className="relative h-full w-full">
                  <div className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-white">
                    <Info className="h-3 w-3" />
                  </div>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">{popoverContent}</div>
              </PopoverContent>
            </Popover>
          </div>
        )}
      </div>
    </div>
  );
}
