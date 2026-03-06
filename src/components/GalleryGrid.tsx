"use client";

import React, { useState } from "react";

type GalleryImage = {
    src: string;
    alt: string;
    caption?: string;
};

type GalleryGridProps = {
    images: GalleryImage[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {

    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className="group relative break-inside-avoid overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                        onClick={() => setSelectedImage(image)}
                    >
                        <div className="relative h-64 w-full bg-gray-200">
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>

                        {image.caption && (
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                <p className="text-white text-sm font-medium">{image.caption}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div
                        className="max-w-5xl max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            className="max-h-[90vh] max-w-full rounded-lg shadow-2xl"
                        />

                        {selectedImage.caption && (
                            <p className="text-white text-center mt-4 text-lg">
                                {selectedImage.caption}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}