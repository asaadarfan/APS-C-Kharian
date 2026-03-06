import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { academicsContent } from "@/content/academics";

export const metadata: Metadata = {
    title: "Academics",
};

export default function AcademicsPage() {
    return (
        <>
            <PageHeader
                title={academicsContent.header.title}
                subtitle={academicsContent.header.subtitle}
                image="/images/bg1.jpg"
                breadcrumb={[{ label: "Academics", href: "/academics" }]}
            />

            <Section>
                <div className="max-w-4xl mx-auto space-y-12">
                    {academicsContent.departments.map((dept, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-6 items-start border-b border-gray-100 pb-12 last:border-0 last:pb-0">
                            <div className="flex-shrink-0 w-16 h-16 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold text-2xl">
                                {index + 1}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-3">{dept.name}</h2>
                                <p className="text-gray-600 text-lg leading-relaxed">{dept.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section className="bg-brand-900 text-white">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold mb-6">{academicsContent.curriculum.title}</h2>
                    <p className="text-lg text-brand-100 mb-8">{academicsContent.curriculum.text}</p>
                </div>
            </Section>

            <Section className="bg-brand-50">
                <div className="text-center">
                    <h2 className="text-3xl font-bold mb-4 text-gray-900">{academicsContent.calendar.title}</h2>
                    <p className="text-gray-600 mb-8">{academicsContent.calendar.text}</p>
                    <a href={academicsContent.calendar.linkHref} className="inline-flex items-center text-brand-600 font-semibold hover:underline">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        {academicsContent.calendar.linkText}
                    </a>
                </div>
            </Section>

            <CTA
                title="Experience Excellence"
                text="Give your child the academic advantage they deserve."
                buttonText="Enquire Now"
                buttonLink="/contact"
            />
        </>
    );
}