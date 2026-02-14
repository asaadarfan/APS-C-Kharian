import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Card from "@/components/Card";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
    title: "Contact Us",
};

export default function ContactPage() {
    return (
        <>
            <PageHeader
                title={contactContent.header.title}
                subtitle={contactContent.header.subtitle}
                image={contactContent.header.image}
                breadcrumb={[{ label: "Contact", href: "/contact" }]}
            />

            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>

                        <div className="flex items-start">
                            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 mr-4 flex-shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Visit Us</h3>
                                <p className="text-gray-600 mt-1">{contactContent.info.address}</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 mr-4 flex-shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Call Us</h3>
                                <p className="text-gray-600 mt-1">{contactContent.info.phone}</p>
                                <p className="text-gray-500 text-sm mt-1">{contactContent.info.hours}</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 mr-4 flex-shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Email Us</h3>
                                <p className="text-gray-600 mt-1">{contactContent.info.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <Card className="p-8">
                        <h2 className="text-2xl font-bold mb-2 text-gray-900">{contactContent.form.title}</h2>
                        <p className="text-gray-500 mb-6 text-sm italic">{contactContent.form.subtitle}</p>

                        <form className="space-y-4">
                            {contactContent.form.fields.map((field, index) => (
                                <div key={index}>
                                    <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                                    {field.type === 'textarea' ? (
                                        <textarea
                                            id={field.name}
                                            name={field.name}
                                            rows={4}
                                            placeholder={field.placeholder}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors"
                                        ></textarea>
                                    ) : (
                                        <input
                                            type={field.type}
                                            id={field.name}
                                            name={field.name}
                                            placeholder={field.placeholder}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors"
                                        />
                                    )}
                                </div>
                            ))}
                            <button
                                type="submit"
                                className="w-full bg-brand-600 text-white font-bold py-3 rounded-md hover:bg-brand-700 transition-colors shadow-sm"
                            >
                                {contactContent.form.buttonText}
                            </button>
                        </form>
                    </Card>
                </div>
            </Section>

            {/* Map Placeholder */}
            <div className="h-96 bg-gray-200 w-full flex items-center justify-center text-gray-500 font-medium text-lg">
                Google Maps Placeholder
            </div>
        </>
    );
}
