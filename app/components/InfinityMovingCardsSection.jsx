"use client";

import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import React from "react";

const data = [
  {
  id: 5,
  name: "Shykat Raha",
  image: "https://media.licdn.com/dms/image/v2/D5603AQHINeIYX8cg9g/profile-displayphoto-crop_800_800/B56Zoz3ylEJQAI-/0/1761806856317?e=1798675200&v=beta&t=z-_uZN7iolz3kWJSd6eScSx0bckVCiT_X8bK8G_QGGI",
  role: "Software Engineer",
  link: "https://www.linkedin.com/in/shykat-raha1/",
  quote:
    "I had the opportunity to collaborate with Md. Abdul Khalek on several development tasks. He has a solid understanding of modern frontend technologies and always focuses on writing clean, maintainable code. His ability to understand requirements, solve problems efficiently, and deliver quality work makes him a dependable developer. I truly appreciate his dedication and collaborative mindset.",
},
{
  id: 7,
  name: "Mehedi Hasan",
  image: "/images/mehedi.jpg",
  role: "Software Engineer",
  link: "https://www.linkedin.com/",
  quote:
    "Working with Md. Abdul Khalek has been a positive experience. He approaches development challenges with patience and a problem-solving mindset. His knowledge of JavaScript, React, and modern web development practices allows him to build efficient and user-friendly applications. He is also a great team player who communicates effectively and takes responsibility for his work. I would highly recommend him.",
},
  {
    id: 3,
    name: "Sanoth Debnath",
    image: "/images/sanoth.jpg",
    role: "Software Developer (Backend)",
    link: "https://www.linkedin.com/in/sanoth-debnath/",
    quote:
      "I had the pleasure of working with Md. Abdul Khalek for over a year on a recruitment management project. He expertly managed the frontend, kept up with the latest technologies, and handled client sprint updates professionally. A true team player, he consistently delivered high-quality work. I highly recommend him.",
  },
  {
    id: 4,
    name: "Joy Barman",
    image: "/images/joy.jpg",
    role: "Software Developer (Backend)",
    link: "https://www.linkedin.com/in/joy-barman/",
    quote:
      "Md. Abdul Khalek is an exceptional frontend developer who played a crucial role in building the frontend of our recruitment management platform. His deep understanding of modern web technologies, ability to translate complex requirements into seamless user experiences, and commitment to delivering high-quality work made him a valuable asset to the team. He is proactive, detail-oriented, and always ready to tackle challenges with a positive attitude. I highly recommend him to anyone looking for a skilled and reliable frontend developer.",
  },
];
export default function InfiniteMovingCardsSection() {
  return (
    <div className=" bg-dark items-center justify-center relative overflow-hidden py-20">
      <InfiniteMovingCards
        items={data}
        direction="right"
        speed="slow"
        pauseOnHover={false}
      />
    </div>
  );
}
