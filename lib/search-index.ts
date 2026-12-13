import type { SearchIndexItem } from "@/lib/types";

let cachedProjects: SearchIndexItem[] | null = null;
let inFlightPromise: Promise<SearchIndexItem[]> | null = null;

export function getCachedSearchIndex(): SearchIndexItem[] | null {
    return cachedProjects;
}

/**
 * Deduplicates and caches `/search-index.json` fetches so CommandMenuLoader and
 * CommandMenu share one request in parallel with the dynamic JS chunk load.
 */
export function loadSearchIndex(): Promise<SearchIndexItem[]> {
    if (cachedProjects) {
        return Promise.resolve(cachedProjects);
    }
    if (inFlightPromise) {
        return inFlightPromise;
    }

    inFlightPromise = fetch("/search-index.json")
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { projects?: SearchIndexItem[] } | null) => {
            const list = Array.isArray(data?.projects) ? data.projects : [];
            cachedProjects = list;
            return list;
        })
        .catch(() => {
            inFlightPromise = null;
            return [];
        });

    return inFlightPromise;
}
