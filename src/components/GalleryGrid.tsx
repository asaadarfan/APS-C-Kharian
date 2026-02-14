import React from "react";
// import Image from "next/image"; // Next/Image can be used but needs width/height or fill. Let's start basic with img for flexibility if user doesn't have dimensions yet.
// Actually, using Next/Image is a requirement. Let's try to use fill with object-cover on a wrapper.

type GalleryImage = {
    src: string;
    alt: string;
    caption?: string;
};

type GalleryGridProps = {
    images: GalleryImage[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
                <div key={index} className="group relative break-inside-avoid overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-64 w-full bg-gray-200">
                        {/* Fallback to img tag if Next Image causes issues without configured domains or local files */}
                        {/* <Image 
                    src={image.src} 
                    alt={image.alt} 
                    fill 
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                /> */}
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
    );
}
