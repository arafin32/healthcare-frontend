// src/components/ui/Avatar.jsx
import React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

export function Avatar({ className = "", ...props }) {
  return (
    <AvatarPrimitive.Root
      className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`}
      {...props}
    />
  );
}

export function AvatarImage({ className = "", ...props }) {
  return (
    <AvatarPrimitive.Image
      className={`aspect-square h-full w-full ${className}`}
      {...props}
    />
  );
}

export function AvatarFallback({ className = "", ...props }) {
  return (
    <AvatarPrimitive.Fallback
      className={`flex h-full w-full items-center justify-center rounded-full bg-muted ${className}`}
      {...props}
    />
  );
}
