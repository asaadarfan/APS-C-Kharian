import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { campusContent } from "@/content/campus";

export const metadata: Metadata = {
    title: "Campus",
};

export default function CampusPage() {
    return (
        <>
            <PageHeader
                title={campusContent.header.title}
                subtitle={campusContent.header.subtitle}
                image={campusContent.header.image}
                breadcrumb={[{ label: "Campus", href: "/campus" }]}
            />

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {campusContent.blocks.map((block, index) => (
                        <Card key={index} className="hover:shadow-lg transition-all duration-300">
                            <h3 className="text-xl font-bold mb-3 text-gray-900 border-l-4 border-brand-500 pl-3">{block.name}</h3>
                            <p className="text-gray-600">{block.description}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            <Section className="bg-brand-50">
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">World-Class Facilities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {campusContent.facilities.map((facility, index) => (
                        <div key={index} className="bg-white p-4 rounded-lg shadow-sm flex items-center">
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
