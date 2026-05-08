// about page data
import logoOne from "@/assets/images/about-logo-one.png";
import logoTwo from "@/assets/images/about-logo-two.png";
import logoThree from "@/assets/images/about-logo-three.png";
import logoFour from "@/assets/images/about-logo-four.png";
import logoFive from "@/assets/images/about-logo-five.png";

export const missionVision = [
    {
        id: 1,
        title: "our mission",
        description:
            "Our mission is to empower brands with innovative strategies, data-driven insights, and creative solutions that inspire audiences and deliver measurable growth. We focus on building strong digital foundations that help businesses scale with confidence.",
    },
    {
        id: 2,
        title: "our vision",
        description:
            "Our vision is to become a trusted global investment partner by driving sustainable growth, fostering innovation, and helping ambitious brands unlock their full potential in a digital-first world.",
    },
    {
        id: 3,
        title: "our awards",
        description:
            "We are proud to be recognized for excellence in venture capital and strategic investment, earning multiple industry awards for innovation, performance, and long-term value creation.",
    },
];

export const images = [
    { src: logoOne, alt: "upglab logo" },
    { src: logoTwo, alt: "nutrilix logo" },
    { src: logoThree, alt: "investify logo" },
    { src: logoFour, alt: "ximora logo" },
    { src: logoFive, alt: "knewish" },
];

export const choices = [
    { id: 1, text: "An award-winning venture capital" },
    { id: 2, text: "Los Angeles, founded in 2015" },
    { id: 3, text: "Professional creativity. Simplified." },
    { id: 4, text: "Unlock pro-level creativity—without the complexity." },
    { id: 5, text: "Where pro-level creativity meets simplicity." },
    { id: 6, text: "We help ambitious brands scale" },
];

export const counterNumbers = [
    { numberText: "90M", smallText: "Client satisfaction" },
    { numberText: "180+", smallText: "Projects Completed" },
    { numberText: "250K", smallText: "Audience reached" },
    { numberText: "15+", smallText: "Years of Completed" },
];

// work page data
import workOne from "@/assets/images/work-one.png";
import workTwo from "@/assets/images/work-two.png";
import workThree from "@/assets/images/work-three.png";

export const worksImgs = [
    { id: 1, src: workOne, title: "Website Redesign", subTitle: "design" },
    { id: 2, src: workTwo, title: "brand identify", subTitle: "branding" },
    { id: 3, src: workThree, title: "development", subTitle: "prototype" },
];

// about section data
export const accordingData = [
    {
        title: "What's Our mission?",
        description:
            "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality,ensuring you get top-north design swiftly.",
    },
    {
        title: "Our Culture & Our Studio",
        description:
            "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality,ensuring you get top-north design swiftly",
    },
];

// footer section data

export const groups = [
    {
        title: "Main",
        links: [
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Services", href: "/services" },
            { label: "Works", href: "/works" },
        ],
    },
    {
        title: "Pages",
        links: [
            { label: "Contact", href: "/contact" },
            { label: "Packages", href: "/packages" },
            { label: "Terms & Conditions", href: "/terms" },
            { label: "Privacy Policy", href: "/privacy" },
        ],
    },
    {
        title: "Utilities",
        links: [
            { label: "Style Guide", href: "/style-guide" },
            { label: "Instructions", href: "/instructions" },
            { label: "Licenses", href: "/licenses" },
            { label: "Changelog", href: "/changelog" },
        ],
    },
];

// services section data

export const services = [
    { title: "design", subTitle: "Lorem ipsum dolor sit." },
    { title: "marketing", subTitle: "Lorem ipsum dolor sit." },
    { title: "prototype", subTitle: "Lorem ipsum dolor sit." },
    { title: "branding", subTitle: "Lorem ipsum dolor sit." },
];

// testimonials data

import clientImgOne from "@/assets/images/testimonials-client-one.png";
import clientImgTwo from "@/assets/images/testimonials-client-two.png";
import clientImgThree from "@/assets/images/testimonials-client-three.png";

import { IoIosStar } from "react-icons/io";

export const stars = [
    { id: 1, star: <IoIosStar /> },
    { id: 2, star: <IoIosStar /> },
    { id: 3, star: <IoIosStar /> },
    { id: 4, star: <IoIosStar /> },
    { id: 5, star: <IoIosStar /> },
];

export const testimonials = [
    {
        id: 1,
        clientName: "T. Morthy",
        clientDesc: "Marketing manager, OKG",
        clientComment:
            "Their agency delivered exceptional quality, professional communication, and outstanding results. Our brand presence improved significantly after working with their team.s",
        src: clientImgOne,
    },
    {
        id: 2,
        clientName: "B, Gordon",
        clientDesc: "CEO & Founder, Archin studio",
        clientComment:
            "A reliable digital agency with creative ideas, strong execution, and excellent project management. Highly recommended for growing modern businesses.",
        src: clientImgTwo,
    },
    {
        id: 3,
        clientName: "T. Morthy",
        clientDesc: "Marketing manager, OKG",
        clientComment:
            "They transformed our vision into a powerful digital experience. Professional team, fast delivery, and truly impressive service quality.",
        src: clientImgThree,
    },
    {
        id: 4,
        clientName: "B, Gordon",
        clientDesc: "CEO & Founder, Archin studio",
        clientComment:
            "Outstanding agency with strategic thinking, clean design, and excellent development support. Our business growth accelerated after collaboration.",
        src: clientImgOne,
    },
    {
        id: 5,
        clientName: "T. Morthy",
        clientDesc: "Marketing manager, OKG",
        clientComment:
            "Professional agency service with innovative solutions and smooth communication. A perfect partner for any growing brand.",
        src: clientImgTwo,
    },
    {
        id: 6,
        clientName: "B, Gordon",
        clientDesc: "CEO & Founder, Archin studio",
        clientComment:
            "Their expertise, creativity, and commitment helped elevate our brand identity and online presence significantly",
        src: clientImgThree,
    },
];
