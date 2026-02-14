import React from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import AnnouncementList from "@/components/AnnouncementList";
import CTA from "@/components/CTA";
import { announcementsContent } from "@/content/announcements";

export const metadata: Metadata = {
    title: "Announcements",
};

export default function AnnouncementsPage() {
    return (
        <>
            <PageHeader
                title={announcementsContent.header.title}
                subtitle={announcementsContent.header.subtitle}
                image={announcementsContent.header.image}
                breadcrumb={[{ label: "Announcements", href: "/announcements" }]}
            />

            <Section>
                <AnnouncementList announcements={announcementsContent.list} />
            </Section>

            <CTA
                title="Stay Updated"
                text="Never miss an important event or notification."
                buttonText="Contact Office"
                buttonLink="/contact"
            />
        </>
    );
}
