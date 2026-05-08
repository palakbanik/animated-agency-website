"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import MoveBtn from "../moveBtn/MoveBtn";

const addHoverEffects = (el) => {
    if (!el) return;

    const handlers = {
        mouseenter: () =>
            gsap.to(el, { scale: 1.1, duration: 0.2, ease: "power2.out" }),
        mouseleave: () =>
            gsap.to(el, { scale: 1, duration: 0.2, ease: "power2.out" }),
        mousedown: () =>
            gsap.to(el, { scale: 0.9, duration: 0.1, ease: "power2.out" }),
        mouseup: () =>
            gsap.to(el, { scale: 1.1, duration: 0.1, ease: "power2.out" }),
    };

    Object.entries(handlers).forEach(([event, handler]) =>
        el.addEventListener(event, handler),
    );

    return () =>
        Object.entries(handlers).forEach(([event, handler]) =>
            el.removeEventListener(event, handler),
        );
};

export default function CTA() {
    const desktopBtnRef = useRef(null);
    const mobileBtnRef = useRef(null);

    useEffect(() => {
        const desktopBtn = desktopBtnRef.current;
        const section = desktopBtn?.closest("section");

        if (!section || !desktopBtn) return;

        gsap.set(desktopBtn, {
            position: "absolute",
            left: 0,
            top: 0,
            zIndex: 100,
        });

        const handleMouseMove = (e) => {
            const rect = section.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            gsap.to(desktopBtn, {
                x,
                y,
                duration: 0.4,
                ease: "power2.out",
                overwrite: "auto",
            });
        };

        section.addEventListener("mousemove", handleMouseMove);
        return () => section.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useEffect(() => {
        const cleanupDesktop = addHoverEffects(desktopBtnRef.current);
        const cleanupMobile = addHoverEffects(mobileBtnRef.current);

        return () => {
            cleanupDesktop?.();
            cleanupMobile?.();
        };
    }, []);

    return (
        <section className="w-full py-10 md:py-14 lg:p-22 relative overflow-hidden grid place-items-center bg-linear-to-r from-custom-primary/10 via-custom-black to-custom-primary/10">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[20px_20px] md:bg-size-[40px_40px] opacity-60" />

            <div className="relative w-full p-5 sm:px-16 md:py-10 max-w-360 mx-auto flex flex-col items-center justify-center gap-3 md:gap-6">
                <h1 className="text-2xl sm:text-5xl xl:text-7xl font-bold uppercase tracking-tight text-center text-custom-light-gray select-none">
                    Let&apos;s Create <br />
                    <span className="text-custom-primary/90">
                        Something Impactful.
                    </span>
                </h1>

                {/* desktop */}
                <div ref={desktopBtnRef} className="hidden lg:block">
                    <MoveBtn />
                </div>

                {/* mobile */}
                <div ref={mobileBtnRef} className="lg:hidden">
                    <MoveBtn />
                </div>
            </div>
        </section>
    );
}
