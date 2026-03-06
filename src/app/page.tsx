import React from "react";
import Link from "next/link";
import Section from "@/components/Section";
import Container from "@/components/Container";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import { homeContent } from "@/content/home";
import { navigation } from "@/content/navigation";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative text-white py-24 md:py-32 lg:py-40 overflow-hidden">

        {/* Background Image */}
        <img
          src="/images/download.png"
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* Hero Content */}
        <Container className="relative z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            {homeContent.hero.headline}
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto">
            {homeContent.hero.subheadline}
          </p>

          <Link
            href={homeContent.hero.ctaLink}
            className="inline-block bg-brand-600 text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-brand-700 transition-transform transform hover:-translate-y-1 shadow-lg"
          >
            {homeContent.hero.ctaText}
          </Link>
        </Container>
      </div>

      {/* Welcome Section */}
      <Section className="bg-white">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            {homeContent.welcome.title}
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            {homeContent.welcome.text}
          </p>
        </div>
      </Section>

      {/* Highlights Section */}
      <Section className="bg-brand-50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {homeContent.highlights.map((highlight, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-xl transition-shadow duration-300 border-t-4 border-brand-500"
            >
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-600">

                {highlight.icon === "book" && (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                )}

                {highlight.icon === "user" && (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}

                {highlight.icon === "building" && (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                )}

              </div>

              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {highlight.title}
              </h3>

              <p className="text-gray-600">
                {highlight.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Quick Links Section */}
      <Section>
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
          Explore Our School
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {navigation.slice(1, 5).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group block text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md hover:bg-brand-50 transition-all border border-gray-100"
            >
              <span className="font-semibold text-lg text-gray-700 group-hover:text-brand-600">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <CTA
        title={homeContent.cta.title}
        text={homeContent.cta.text}
        buttonText={homeContent.cta.buttonText}
        buttonLink={homeContent.cta.buttonLink}
      />
    </>
  );
}