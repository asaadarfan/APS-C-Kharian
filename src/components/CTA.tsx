import React from "react";
import Link from "next/link";
import Container from "./Container";

type CTAProps = {
    title: string;
    text: string;
    buttonText: string;
    buttonLink: string;
};

export default function CTA({ title, text, buttonText, buttonLink }: CTAProps) {
    return (
        <section className="bg-brand-600 py-12 md:py-16 text-white text-center">
            <Container>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto text-brand-100">{text}</p>
                <Link
                    href={buttonLink}
                    className="inline-block bg-white text-brand-600 font-semibold px-8 py-3 rounded-full hover:bg-brand-50 transition-colors duration-200"
                >
                    {buttonText}
                </Link>
            </Container>
        </section>
    );
}
