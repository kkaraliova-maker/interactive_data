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
  popoverContent: React.ReactNode;
  svgProps: React.SVGProps<SVGGElement>;
};

export function S3Bucket({ name, popoverContent, svgProps }: S3BucketProps) {
  return (
    <g
      data-container="ComponentContainer"
      data-component={name}
      {...svgProps}
      className="group"
    >
      <Popover>
        <PopoverTrigger asChild>
          <g
            data-container="InteractiveLayer"
            className="cursor-pointer"
          >
            {/* Transparent rectangle for hover area */}
            <rect width="100%" height="100%" fill="transparent" />

            {/* Info Badge */}
            <g transform="translate(95, 5) scale(1.5)">
              <circle
                cx="10"
                cy="10"
                r="10"
                className="fill-blue-500 opacity-0 transition-opacity group-hover:opacity-100"
              />
              <text
                x="10"
                y="10"
                textAnchor="middle"
                dy=".3em"
                className="fill-white font-bold text-[10px] opacity-0 transition-opacity group-hover:opacity-100"
              >
                !
              </text>
            </g>
          </g>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="grid gap-4">{popoverContent}</div>
        </PopoverContent>
      </Popover>
    </g>
  );
}
