"use client";
import { useEffect } from "react";
import { Art } from "@/illustrations";
import { loadPhotos, usePhotos, type Who } from "@/services/family";

const ART: Record<Who, string> = { zeke: "zekeFace", mama: "mamaFace", papa: "papaFace" };

/** Family member picture: the parent's uploaded photo if there is one, else the cartoon. */
export function Portrait({ who, className = "", round = true }: { who: Who; className?: string; round?: boolean }) {
  const { portraits } = usePhotos();
  useEffect(() => void loadPhotos(), []);
  const url = portraits[who];
  if (url)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className={`object-cover ${round ? "rounded-full" : "rounded-3xl"} ${className}`} draggable={false} />;
  return <Art id={ART[who]} className={className} />;
}
