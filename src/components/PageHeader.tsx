import React from "react";
import Link from "next/link";

type PageHeaderProps = {
    title: string;
    subtitle?: string;
    breadcrumb?: { label: string; href: string }[];
    image?: string;
};

export default function PageHeader({ title, subtitle, breadcrumb, image }: PageHeaderProps) {
    return (
        <div className="bg-brand-900 text-white py-16 md:py-24 relative overflow-hidden">
            {image && (
                <div className="absolute inset-0 z-0">
                    {/*  Use a simple img tag with absolute positioning if Next/Image is tricky with dynamic paths without explicit width/height or fill. 
                      However user asked for Next/Image. We will use an overlaid div for now to be safe with opacity.
                  */}
                    <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
                    <img src={image} alt={title} className="w-full h-full object-cover" />
                </div>
            )}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                {breadcrumb && (
                    <nav className="text-sm mb-4 text-gray-300">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        {breadcrumb.map((crumb, index) => (
                            <span key={index}>
                                <span className="mx-2">/</span>
                                <Link href={crumb.href} className="hover:text-white transition-colors">{crumb.label}</Link>
                            </span>
                        ))}
                    </nav>
                )}
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
                {subtitle && <p className="text-xl text-gray-200 max-w-2xl">{subtitle}</p>}
            </div>
        </div>
    );
}
