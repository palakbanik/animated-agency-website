"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function HeadingBorderText({ text }) {
    const h5Ref = useRef(null);

    useGSAP(() => {
        gsap.fromTo(
            h5Ref.current,
            { opacity: 0, scale: 0 },
            {
                opacity: 1,
                scale: 1,
                duration: 1,
                ease: "elastic.out(1, 0.5)",
                scrollTrigger: {
                    trigger: h5Ref.current,
                    start: "top 100%",
                    toggleActions: "play none none none",
                },
            },
        );
    }, []);

    return (
        <h5
            ref={h5Ref}
            className="border-2 border-custom-primary/50 inline-block px-6 py-2 rounded-full text-custom-light-gray text-[10px] sm:text-xs uppercase select-none shadow-amber-400"
        >
            {text}
        </h5>
    );
}
