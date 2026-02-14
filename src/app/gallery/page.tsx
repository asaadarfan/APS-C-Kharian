import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import GalleryGrid from "@/components/GalleryGrid";
import CTA from "@/components/CTA";
import { galleryContent } from "@/content/gallery";

export const metadata: Metadata = {
    title: "Gallery",
};

export default function GalleryPage() {
    return (
        <>
            <PageHeader
                title={galleryContent.header.title}
                subtitle={galleryContent.header.subtitle}
                image={galleryContent.header.image}
                breadcrumb={[{ label: "Gallery", href: "/gallery" }]}
            />

            <Section>
                <GalleryGrid images={galleryContent.images} />
            </Section>

            <CTA
                title="See More on Social Media"
                text="Follow us for daily updates and photos."
                buttonText="Follow Us"
                buttonLink="#"
            />
        </>
    );
}
