import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { admissionsContent } from "@/content/admissions";

export const metadata: Metadata = {
    title: "Admissions",
};

export default function AdmissionsPage() {
    return (
        <>
            <PageHeader
                title={admissionsContent.header.title}
                subtitle={admissionsContent.header.subtitle}
                image={admissionsContent.header.image}
                breadcrumb={[{ label: "Admissions", href: "/admissions" }]}
            />

            <Section>
                <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed text-center mb-16">
                    {admissionsContent.intro}
                </div>

                <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Admission Process</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    {/* Draw a connecting line on large screens if desired, but keep simple for now */}
                    {admissionsContent.steps.map((step, index) => (
                        <div key={index} className="relative bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                                {step.step}
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                            <p className="text-gray-600 text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </Section>

            <Section className="bg-brand-50">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Requirements</h2>
                    <Card className="p-8">
                        <ul className="space-y-4">
                            {admissionsContent.requirements.map((req, index) => (
                                <li key={index} className="flex items-start">
                                    <svg className="w-5 h-5 text-brand-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    <span className="text-gray-700 font-medium">{req}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 pt-6 border-t border-gray-100 text-sm text-gray-500 text-center font-style: italic">
                            {admissionsContent.feeNote}
                        </div>
                    </Card>
                </div>
            </Section>

            <CTA
                title={admissionsContent.cta.title}
                text={admissionsContent.cta.text}
                buttonText={admissionsContent.cta.buttonText}
                buttonLink={admissionsContent.cta.link}
            />
        </>
    );
}
