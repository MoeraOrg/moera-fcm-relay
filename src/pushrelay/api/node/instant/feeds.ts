// This file is imported from moera-client-react and should not be modified here

import { TFunction } from 'i18next';

interface FeedProperties {
    recommendedOnly: boolean;
    markNotViewed: boolean;
}

const FEED_PROPERTIES: Record<string, FeedProperties> = {
    "": {
        recommendedOnly: false,
        markNotViewed: false
    },
    "timeline": {
        recommendedOnly: false,
        markNotViewed: false
    },
    "news": {
        recommendedOnly: false,
        markNotViewed: true
    },
    "explore": {
        recommendedOnly: true,
        markNotViewed: false
    },
};

export const getFeedProperties = (feedName: string | null | undefined): FeedProperties =>
    FEED_PROPERTIES[feedName ?? ""];

export function getFeedTitle(feedName: string | null | undefined, t?: TFunction): string {
    const te = t ?? ((text: string) => text);
    switch (feedName) {
        case "timeline":
            return te("feed-title.timeline");
        case "news":
            return te("feed-title.news");
        case "explore":
            return te("feed-title.explore");
        case null:
        case undefined:
            return te("feed-title.timeline");
        default:
            return feedName;
    }
}

