export const contactContent = {
    header: {
        title: "Contact Us",
        subtitle: "We'd love to hear from you.",
        image: "/images/campus-hero.jpg",
    },
    info: {
        address: "123 Education Lane, Knowledge City, ST 12345",
        phone: "+1 (555) 123-4567",
        email: "info@springfield.edu",
        hours: "Mon - Fri: 8:00 AM - 4:00 PM",
    },
    form: {
        title: "Send us a message",
        subtitle: "We will get back to you as soon as possible. (This form can be connected later)",
        fields: [
            { name: "name", label: "Name", type: "text", placeholder: "Your Name" },
            { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
            { name: "phone", label: "Phone", type: "tel", placeholder: "Your Phone Number" },
            { name: "message", label: "Message", type: "textarea", placeholder: "How can we help?" },
        ],
        buttonText: "Send Message",
    },
};
