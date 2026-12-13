"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Briefcase, Cpu, MapPin, Printer } from "lucide-react";
import { SocialIcon } from "@/components/social-icon";
import { ResumeTimeline } from "@/components/resume/timeline";
import { ResumeSkillMatrix } from "@/components/resume/skill-matrix";
import { Separator } from "@/components/ui/separator";
import { CopyMarkdownButton } from "@/components/ui/copy-markdown-button";
import { HERO_DATA, CONTACT_DATA } from "@/lib/data";

export function ResumeView({ markdown }: { markdown: string }) {
    const componentRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="container max-w-4xl mx-auto px-4 py-10 print:px-0 print:py-0 print:max-w-none">
            {/* Print & AI Copy Controls (Hidden when printing) */}
            <div className="flex flex-wrap justify-end items-center gap-3 mb-8 print:hidden">
                <CopyMarkdownButton markdown={markdown} />
                <Button onClick={handlePrint} className="gap-2">
                    <Printer className="w-4 h-4" />
                    Print / Save PDF
                </Button>
            </div>

            {/* Resume Content */}
            <div ref={componentRef} className="bg-background print:bg-white print:text-black space-y-10">
                {/* Header */}
                <div className="space-y-4 text-center sm:text-left print:text-left">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="space-y-2">
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight print:text-4xl">
                                {HERO_DATA.name}
                            </h1>
                            <p className="text-xl md:text-2xl text-primary font-medium print:text-black print:text-xl">
                                {HERO_DATA.title}
                            </p>
                            <p className="text-muted-foreground/90 max-w-2xl text-lg print:text-gray-600 print:text-base">
                                {HERO_DATA.description}
                            </p>
                        </div>
                        <div className="flex flex-col gap-2 text-sm text-muted-foreground print:text-black print:text-xs text-left sm:text-right print:text-right">
                            {CONTACT_DATA.socialLinks.map((link) => (
                                <a
                                    key={link.platform}
                                    href={link.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-primary transition-colors flex items-center justify-start sm:justify-end print:justify-end gap-2 print:text-black print:underline"
                                >
                                    {link.username}
                                    <SocialIcon icon={link.icon} className="w-4 h-4 print:text-gray-700" />
                                </a>
                            ))}
                            <div className="flex items-center justify-start sm:justify-end print:justify-end gap-2">
                                India
                                <MapPin className="w-4 h-4 print:text-gray-700" />
                            </div>
                        </div>
                    </div>
                </div>

                <Separator className="print:border-black" />

                {/* Experience */}
                <section>
                    <div className="flex items-center gap-2 mb-6">
                        <Briefcase className="w-6 h-6 text-primary print:text-black" />
                        <h2 className="text-2xl font-bold tracking-tight print:text-xl uppercase print:border-b print:w-full print:pb-1">
                            Experience
                        </h2>
                    </div>
                    <ResumeTimeline />
                </section>

                {/* Skills */}
                <section className="break-inside-avoid">
                    <div className="flex items-center gap-2 mb-6">
                        <Cpu className="w-6 h-6 text-primary print:text-black" />
                        <h2 className="text-2xl font-bold tracking-tight print:text-xl uppercase print:border-b print:w-full print:pb-1">
                            Technical Skills
                        </h2>
                    </div>
                    <ResumeSkillMatrix />
                </section>
            </div>
        </div>
    );
}
