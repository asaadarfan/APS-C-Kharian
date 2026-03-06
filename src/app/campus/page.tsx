"use client";

import React, { useState } from "react";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { campusContent } from "@/content/campus";

export default function CampusPage() {

    const [activeIndex, setActiveIndex] = useState(0);
    const [imageIndex, setImageIndex] = useState(0);

    const activeBlock = campusContent.blocks[activeIndex];

    const nextImage = () => {
        setImageIndex((prev) =>
            prev === activeBlock.images.length - 1 ? 0 : prev + 1
        );
    };

    const prevImage = () => {
        setImageIndex((prev) =>
            prev === 0 ? activeBlock.images.length - 1 : prev - 1
        );
    };

    return (
        <>
            <PageHeader
                title={campusContent.header.title}
                subtitle={campusContent.header.subtitle}
                image={campusContent.header.image}
                breadcrumb={[{ label: "Campus", href: "/campus" }]}
            />

            <Section>

                <div className="grid md:grid-cols-2 gap-12">

                    {/* LEFT SIDE */}
                    <div className="space-y-6">
                        {campusContent.blocks.map((block, index) => (
                            <div
                                key={index}
                                onMouseEnter={() => {
                                    setActiveIndex(index);
                                    setImageIndex(0);
                                }}
                            >
                                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                                    <h3 className="text-xl font-bold mb-3 text-gray-900 border-l-4 border-brand-500 pl-3">
                                        {block.name}
                                    </h3>
                                    <p className="text-gray-600">{block.description}</p>
                                </Card>
                            </div>
                        ))}
                    </div>

                    {/* RIGHT SIDE IMAGE */}
                    <div className="relative">

                        <img
                            src={activeBlock.images[imageIndex].src}
                            alt={activeBlock.name}
                            className="rounded-xl shadow-xl w-full h-[350px] object-cover"
                        />

                        {activeBlock.images.length > 1 && (
                            <>
                                <button
                                    onClick={prevImage}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center"
                                >
                                    ←
                                </button>

                                <button
                                    onClick={nextImage}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center"
                                >
                                    →
                                </button>
                            </>
                        )}

                        {/* IMAGE DESCRIPTION */}
                        <div className="mt-4 text-center text-gray-700 font-medium">
                            Showing:{" "}
                            <span className="text-brand-700 font-semibold">
                                {activeBlock.name}
                            </span>{" "}
                            ; {activeBlock.images[imageIndex].caption}
                        </div>

                    </div>

                </div>

            </Section>

            <Section className="bg-brand-50">
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
                    World-Class Facilities
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {campusContent.facilities.map((facility, index) => (
                        <div
                            key={index}
                            className="bg-white p-4 rounded-lg shadow-sm flex items-center"
                        >
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                            <span className="text-gray-800 font-medium">{facility}</span>
                        </div>
                    ))}
                </div>
            </Section>

            <CTA
                title="Visit Our Campus"
                text="Schedule a tour to see our facilities in person."
                buttonText="Schedule Tour"
                buttonLink="/contact"
            />
        </>
    );
}