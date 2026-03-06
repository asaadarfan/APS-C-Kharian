export const contactContent = {
    header: {
        title: "Contact Us",
        subtitle: "We'd love to hear from you.",
        image: "/images/bg1.jpg",
    },
    info: {
        address: "Kharian Cantonment, District Gujrat, Punjab",
        phone: "0330 4250111",
        email: "gakhrn@gmail.com",
        hours: "Mon - Fri: 8:00 AM - 2:00 PM",
    },
    form: {
        title: "Send us a message",
        subtitle: "We will get back to you as soon as possible.",
        fields: [
            { name: "name", label: "Name", type: "text", placeholder: "Your Name" },
            { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
            { name: "phone", label: "Phone", type: "tel", placeholder: "Your Phone Number" },
            { name: "message", label: "Message", type: "textarea", placeholder: "How can we help?" },
        ],
        buttonText: "Send Message",
    },
};
