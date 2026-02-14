import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Testimonial from "@/components/Testimonial";
import CTA from "@/components/CTA";
import { successStoriesContent } from "@/content/successStories";

export const metadata: Metadata = {
    title: "Success Stories",
};

export default function SuccessStoriesPage() {
    return (
        <>
            <PageHeader
                title={successStoriesContent.header.title}
                subtitle={successStoriesContent.header.subtitle}
                image={successStoriesContent.header.image}
                breadcrumb={[{ label: "Success Stories", href: "/success-stories" }]}
            />

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {successStoriesContent.testimonials.map((testimonial, index) => (
                        <Testimonial key={index} testimonial={testimonial} />
                    ))}
                </div>
            </Section>

            <CTA
                title="Create Your Own Success Story"
                text="Join our alumni network of leaders and achievers."
                buttonText="Apply Today"
                buttonLink="/admissions"
            />
        </>
    );
}
