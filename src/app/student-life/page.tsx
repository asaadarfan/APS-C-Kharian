import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { studentLifeContent } from "@/content/studentLife";

export const metadata: Metadata = {
    title: "Student Life",
};

export default function StudentLifePage() {
    return (
        <>
            <PageHeader
                title={studentLifeContent.header.title}
                subtitle={studentLifeContent.header.subtitle}
                image={studentLifeContent.header.image}
                breadcrumb={[{ label: "Student Life", href: "/student-life" }]}
            />

            <Section>
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Extracurricular Activities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {studentLifeContent.clubs.map((club, index) => (
                        <div key={index} className="flex flex-col bg-white border border-gray-100 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-bold mb-2 text-brand-800">{club.name}</h3>
                            <p className="text-gray-600">{club.description}</p>
                        </div>
                    ))}
                </div>
            </Section>

            <Section className="bg-gray-50">
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Sports & Athletics</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {studentLifeContent.sports.map((sport, index) => (
                        <div key={index} className="bg-white px-6 py-3 rounded-full shadow-sm border border-gray-200 text-gray-800 font-medium flex items-center">
                            <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                            {sport}
                        </div>
                    ))}
                </div>
            </Section>

            <Section>
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Annual Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {studentLifeContent.events.map((event, index) => (
                        <Card key={index} className="text-center bg-brand-50 border border-brand-100">
                            <span className="block text-sm font-semibold text-brand-500 mb-2 uppercase tracking-wider">{event.date}</span>
                            <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                        </Card>
                    ))}
                </div>
            </Section>

            <Section className="bg-brand-900 text-white text-center">
                <h2 className="text-3xl font-bold mb-4">{studentLifeContent.support.title}</h2>
                <p className="text-lg text-brand-100 max-w-2xl mx-auto">{studentLifeContent.support.text}</p>
            </Section>

            <CTA
                title="Join Our Vibrant Community"
                text="Discover a world of opportunities beyond academics."
                buttonText="Apply Now"
                buttonLink="/admissions"
            />
        </>
    );
}
