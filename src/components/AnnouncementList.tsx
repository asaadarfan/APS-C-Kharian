import React from "react";
import Link from "next/link";
import Card from "./Card";

type Announcement = {
    id: number;
    title: string;
    date: string;
    category: string;
    content: string;
    slug?: string;
};

type AnnouncementListProps = {
    announcements: Announcement[];
    limit?: number;
};

export default function AnnouncementList({ announcements, limit }: AnnouncementListProps) {
    const displayedAnnouncements = limit ? announcements.slice(0, limit) : announcements;

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedAnnouncements.map((announcement) => (
                <Card key={announcement.id} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-200 border border-gray-100">
                    <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
                        <span className="bg-brand-100 text-brand-800 px-2 py-1 rounded text-xs font-semibold">
                            {announcement.category}
                        </span>
                        <time dateTime={announcement.date}>{new Date(announcement.date).toLocaleDateString()}</time>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">
                        {announcement.slug ? (
                            <Link href={`/announcements/${announcement.slug}`} className="hover:text-brand-600 transition-colors">
                                {announcement.title}
                            </Link>
                        ) : (
                            announcement.title
                        )}
                    </h3>
                    <p className="text-gray-600 flex-grow mb-4 line-clamp-3">
                        {announcement.content}
                    </p>
                    {announcement.slug && (
                        <Link href={`/announcements/${announcement.slug}`} className="text-brand-600 font-semibold hover:underline mt-auto inline-flex items-center">
                            Read More
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    )}
                </Card>
            ))}
        </div>
    );
}
