import type { ComponentType } from "react";
import {
    Award,
    Briefcase,
    CalendarClock,
    Cpu,
    FolderGit2,
    GitBranch,
    GitCommit,
    Image as ImageIcon,
    TrendingDown,
    TrendingUp,
    Trophy,
    Users,
    Zap,
    type LucideProps,
} from "lucide-react";
import { SocialIcon } from "@/components/social-icon";

const LUCIDE_MAP: Record<string, ComponentType<LucideProps>> = {
    "lucide:award": Award,
    "lucide:briefcase": Briefcase,
    "lucide:calendar-clock": CalendarClock,
    "lucide:cpu": Cpu,
    "lucide:folder-git-2": FolderGit2,
    "lucide:git-branch": GitBranch,
    "lucide:git-commit": GitCommit,
    "lucide:image": ImageIcon,
    "lucide:trending-down": TrendingDown,
    "lucide:trending-up": TrendingUp,
    "lucide:trophy": Trophy,
    "lucide:users": Users,
    "lucide:zap": Zap,
};

interface BrandIconProps {
    icon: string;
    className?: string;
}

/**
 * Bundled icon renderer replacing runtime @iconify/react API fetches.
 * Works synchronously during SSR and offline in PWA mode.
 */
export function BrandIcon({ icon, className }: BrandIconProps) {
    const LucideIcon = LUCIDE_MAP[icon];
    if (LucideIcon) {
        return <LucideIcon className={className} aria-hidden="true" />;
    }

    return <SocialIcon icon={icon} className={className} />;
}
