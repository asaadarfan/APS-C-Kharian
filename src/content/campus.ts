export const campusContent = {
    header: {
        title: "Our Campus",
        subtitle: "A vibrant environment designed for learning and growth.",
        image: "/images/bg1.jpg",
    },

    blocks: [
        {
            name: "Administration Block",
            description: "The heart of the school's operations, housing the Principal's office, accounts, and reception.",
            images: [{src: "/images/admin1.jpg" , caption:"Admin Block"},
                 {src: "/images/admin2.jpg" , caption:"Office"}
                ],
        },
        {
            name: "Academic Wings",
            description: "Dedicated wings for Primary, Middle, and Senior sections with spacious, technology-enabled classrooms.",
            images: [{src:"/images/wings1.jpg" , caption: "Junior Section"}, {src: "/images/wings2.jpg" , caption: "Middle Boys"} , {src: "/images/wings3.jpg" , caption: "Senior Boys"} , {src: "/images/wings4.jpg", caption: "Middle girls"} , {src:"/images/wings5.jpg" , caption:"Senior Girls"}],
        },
        {
            name: "Science Block",
            description: "State-of-the-art achievements in Physics, Chemistry, and Biology laboratories.",
            images: [{src:"/images/science1.jpg", caption: "Labs Section"}],
        },
        {
            name: "Sports Complex",
            description: "Includes a football field, cricket pitch, basketball courts, and an indoor swimming pool.",
            images: [{ src: "/images/sports1.jpg" , caption: "Football Ground"}, {src:"/images/sports2.jpg", caption: "Trophy Cabinet"}],
        },
    ],

    facilities: [
        "Library with 5000+ books",
        "Computer Labs with high-speed internet",
        "Auditorium for events and assemblies",
        "Cafeteria serving healthy meals",
        "Medical Room with qualified nurse",
    ],
};