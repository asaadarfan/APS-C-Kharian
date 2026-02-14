import React from "react";
import Card from "./Card";

type TestimonialData = {
    name: string;
    role: string;
    quote: string;
    image?: string;
};

type TestimonialProps = {
    testimonial: TestimonialData;
};

export default function Testimonial({ testimonial }: TestimonialProps) {
    return (
        <Card className="h-full flex flex-col">
            <div className="flex items-center mb-4">
                {testimonial.image ? (
                    <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4 bg-gray-200"
                    />
                ) : (
                    <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center mr-4 text-brand-600 font-bold text-xl">
                        {testimonial.name.charAt(0)}
                    </div>
                )}
                <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
            </div>
            <blockquote className="text-gray-600 italic flex-grow">"{testimonial.quote}"</blockquote>
        </Card>
    );
}
