import { motion } from "framer-motion";

function ContactIntroSection() {
return (
    <section className="relative flex min-h-[100vh] items-end bg-black px-6 pb-20 pt-16 text-white sm:px-12 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-black/40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-2xl text-center sm:max-w-3xl lg:max-w-3xl">
            <motion.h1
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-[14vw] font-serif uppercase tracking-[0.1em] sm:text-[11vw] md:text-[8vw] lg:text-[6vw]"
            >
                LET&apos;S GET IN TOUCH
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
                className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl"
            >
                Ready to build your legacy? Connect with One Earth Properties today and
                discover how we can transform your vision into reality with our premium developments
                and sustainable communities.
            </motion.p>
        </div>
    </section>
);
}

export default ContactIntroSection;
