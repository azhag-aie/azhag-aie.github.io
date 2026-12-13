import React from "react"

interface HighlightSegment {
    text: string
    strong: boolean
}

const STRONG_RE = /<strong>(.*?)<\/strong>/g
const SEGMENT_CACHE_MAX = 64
const segmentCache = new Map<string, HighlightSegment[]>()

function parseHighlightSegments(text: string): HighlightSegment[] {
    const cached = segmentCache.get(text)
    if (cached) return cached

    const segments: HighlightSegment[] = []
    let lastIndex = 0
    STRONG_RE.lastIndex = 0

    let match: RegExpExecArray | null
    while ((match = STRONG_RE.exec(text)) !== null) {
        if (match.index > lastIndex) {
            segments.push({ text: text.slice(lastIndex, match.index), strong: false })
        }
        segments.push({ text: match[1] ?? "", strong: true })
        lastIndex = STRONG_RE.lastIndex
    }

    if (lastIndex < text.length) {
        segments.push({ text: text.slice(lastIndex), strong: false })
    }

    if (segmentCache.size >= SEGMENT_CACHE_MAX) {
        const oldestKey = segmentCache.keys().next().value
        if (oldestKey !== undefined) {
            segmentCache.delete(oldestKey)
        }
    }
    segmentCache.set(text, segments)
    return segments
}

/**
 * SafeHighlight — XSS-safe text renderer.
 * Parses only <strong>...</strong> tags from a string and renders them
 * as React <strong> elements. All other content is rendered as plain text.
 * No raw HTML injection is possible.
 */
export function SafeHighlight({ text }: { text: string }) {
    const segments = parseHighlightSegments(text)

    return (
        <>
            {segments.map((seg, i) =>
                seg.strong ? (
                    <strong key={i}>{seg.text}</strong>
                ) : (
                    <React.Fragment key={i}>{seg.text}</React.Fragment>
                )
            )}
        </>
    )
}
