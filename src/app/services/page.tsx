import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { servicesContent } from "@/content/services";

export const metadata: Metadata = {
    title: "Services",
};

export default function ServicesPage() {
    return (
        <>
            <PageHeader
                title={servicesContent.header.title}
                subtitle={servicesContent.header.subtitle}
                image={servicesContent.header.image}
                breadcrumb={[{ label: "Services", href: "/services" }]}
            />

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {servicesContent.list.map((service, index) => (
                        <div key={index} className="flex items-start p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all">
                            <div className="flex-shrink-0 w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mr-4">
                                {/* Placeholder icons */}
                                {service.icon === 'bus' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>}
                                {service.icon === 'utensils' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
                                {service.icon === 'heart-pulse' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                                {service.icon === 'briefcase' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
                                <p className="text-gray-600">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <CTA
                title="We are here to help"
                text="Have questions about our facilities? Contact us."
                buttonText="Contact Us"
                buttonLink="/contact"
            />
        </>
    );
}
