'use client';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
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
};

export function S3Bucket({ name, position, popoverContent }: S3BucketProps) {
  return (
    <div
      className="group absolute"
      style={position}
      data-container="ComponentContainer"
      data-component={name}
    >
      <div data-container="InteractiveLayer">
        <Popover>
          <PopoverTrigger
            asChild
            id={`${name.toLowerCase()}-info-badge`}
            className="absolute right-0 top-0 h-full w-full cursor-pointer"
          >
            <div className="relative h-full w-full">
              <div className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
                !
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="grid gap-4">{popoverContent}</div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
