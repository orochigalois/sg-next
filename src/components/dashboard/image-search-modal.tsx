"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ImageSearchModalProps {
  visible: boolean;
  onClose: () => void;
  query: string;
  onSelectImage: (url: string) => void;
}

const GOOGLE_API_KEY = "AIzaSyDhSPErqY29GpIKJaydpbzPmszuequWors";
const CUSTOM_SEARCH_CX = "005357025438319005378:47442hllu9g";

export function ImageSearchModal({
  visible,
  onClose,
  query,
  onSelectImage,
}: ImageSearchModalProps) {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [startIndex, setStartIndex] = useState(1);

  useEffect(() => {
    if (visible && query) {
      fetchImages(query, startIndex);
    }
  }, [visible, query, startIndex]);

  const fetchImages = async (query: string, start: number) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.googleapis.com/customsearch/v1?start=${start}&num=9&key=${GOOGLE_API_KEY}&cx=${CUSTOM_SEARCH_CX}&searchType=image&imgSize=large&q=${query}`
      );
      const data = await response.json();
      setImages(data.items.map((item: any) => item.link));
    } catch (error) {
      console.error("Error fetching images:", error);
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectImage = (url: string) => {
    onSelectImage(url);
    onClose();
  };

  return (
    <Dialog open={visible} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogTitle>Select an Image</DialogTitle>
        {loading ? (
          <div className="flex items-center justify-center py-4">
            <span>Loading...</span>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {images.map((url, index) => (
              <img
                key={index}
                src={url}
                alt="search-result"
                className="w-full h-32 object-cover cursor-pointer transition-transform hover:scale-105"
                onClick={() => handleSelectImage(url)}
                onError={(e) => {
                  e.currentTarget.style.display = "none"; // Hides broken images
                }}
              />
            ))}
          </div>
        )}
        <div className="flex justify-end space-x-2 mt-4">
          <Button
            onClick={() => setStartIndex(startIndex - 9)}
            disabled={startIndex === 1}
          >
            Previous
          </Button>
          <Button onClick={() => setStartIndex(startIndex + 9)}>Next</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
