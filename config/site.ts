export const GITHUB_USERNAME = "azhag-aie";

export const siteConfig = {
    name: "Azhagu.swe",
    description: "Full-Stack Software Engineer & AI Engineer Portfolio.",
    mainNav: [
        {
            title: "Home",
            href: "/",
            icon: "lucide:home",
        },
        {
            title: "About",
            href: "/about",
            icon: "lucide:user",
        },
        {
            title: "Projects",
            href: "/projects",
            icon: "lucide:folder-code",
        },
        {
            title: "Resume",
            href: "/resume",
            icon: "lucide:file-text",
        },
        {
            title: "Guestbook",
            href: "/guestbook",
            icon: "lucide:message-square",
        },
        {
            title: "Contact",
            href: "/contact",
            icon: "lucide:mail",
        },
    ],
    sidebarNav: {
        portfolio: [
            {
                title: "Home",
                href: "/",
                icon: "lucide:home",
            },
            {
                title: "About",
                href: "/about",
                icon: "lucide:user",
            },
            {
                title: "Projects",
                href: "/projects",
                icon: "lucide:folder-code",
            },
            {
                title: "Resume",
                href: "/resume",
                icon: "lucide:file-text",
            },
            {
                title: "Guestbook",
                href: "/guestbook",
                icon: "lucide:message-square",
            },
            {
                title: "Contact",
                href: "/contact",
                icon: "lucide:mail",
            },
        ],
        quickAccess: [

            {
                title: "GitHub",
                href: `https://github.com/${GITHUB_USERNAME}`,
                icon: "mdi:github",
                external: true,
            },
            {
                title: "LinkedIn",
                href: "https://www.linkedin.com/in/azhagu-swe/",
                icon: "mdi:linkedin",
                external: true,
            },
            // {
            //     title: "llms.txt",
            //     href: "/llms.txt",
            //     icon: "lucide:sparkles",
            //     external: true,
            // },
        ],
    },
    links: {
        twitter: "https://twitter.com/azhagu_swe",
        github: `https://github.com/${GITHUB_USERNAME}`,
    },
}
