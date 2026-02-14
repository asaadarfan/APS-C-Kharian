import React from "react";
import Container from "./Container";

type SectionProps = {
    children: React.ReactNode;
    className?: string;
    id?: string;
};

export default function Section({ children, className = "", id }: SectionProps) {
    return (
        <section id={id} className={`py-12 md:py-16 lg:py-20 ${className}`}>
            <Container>{children}</Container>
        </section>
    );
}
