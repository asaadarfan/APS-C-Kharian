import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { visionMissionContent } from "@/content/visionMission";

export const metadata: Metadata = {
    title: "Vision & Mission",
};

export default function VisionMissionPage() {
    return (
        <>
            <PageHeader
                title={visionMissionContent.header.title}
                subtitle={visionMissionContent.header.subtitle}
                image={visionMissionContent.header.image}
                breadcrumb={[{ label: "Vision & Mission", href: "/vision-mission" }]}
            />

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-4 text-brand-900">{visionMissionContent.vision.title}</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">{visionMissionContent.vision.text}</p>
                    </div>
                    <div className="bg-brand-50 p-8 rounded-2xl border border-brand-100">
                        <h2 className="text-3xl font-bold mb-4 text-brand-900">{visionMissionContent.mission.title}</h2>
                        <ul className="space-y-3">
                            {visionMissionContent.mission.points.map((point, index) => (
                                <li key={index} className="flex items-start">
                                    <svg className="w-6 h-6 text-brand-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <span className="text-gray-700">{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Section>

            <Section className="bg-brand-50">
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">{visionMissionContent.values.title}</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {visionMissionContent.values.list.map((value, index) => (
                        <div key={index} className="bg-white px-8 py-4 rounded-full shadow-sm border border-gray-200 text-lg font-semibold text-gray-700 hover:text-brand-600 hover:shadow-md transition-all">
                            {value}
                        </div>
                    ))}
                </div>
            </Section>

            <CTA
                title="Join Our Community"
                text="Be a part of a school that values your child's future."
                buttonText="Apply Now"
                buttonLink="/admissions"
            />
        </>
    );
}
