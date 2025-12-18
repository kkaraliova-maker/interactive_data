'use client';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import React from 'react';

type S3BucketProps = {
  name: string;
  popoverContent: React.ReactNode;
  style: React.CSSProperties;
};

export function S3Bucket({ name, popoverContent, style }: S3BucketProps) {
  return (
    <div
      data-container="ComponentContainer"
      data-component={name}
      style={style}
      className="group"
    >
      <Popover>
        <PopoverTrigger asChild>
          <div
            data-container="InteractiveLayer"
            className="absolute top-[6px] right-[6px] h-6 w-6 cursor-pointer"
          >
            <div className="relative w-full h-full">
              <div
                className="absolute w-full h-full rounded-full bg-orange-500 opacity-0 transition-opacity group-hover:opacity-100"
              ></div>
              <span className="absolute inset-0 flex items-center justify-center font-bold text-white text-sm opacity-0 transition-opacity group-hover:opacity-100">
                !
              </span>
            </div>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="grid gap-4">{popoverContent}</div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
