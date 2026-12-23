export type PropertySlug = 'piyungan' | 'wonosari' | 'banguntapan';

export interface PropertyBookingLinks {
    agoda?: string;
    airbnb?: string;
    booking?: string;
    tiket?: string;
    trip?: string;
    whatsapp: string;
}

export interface Property {
    slug: PropertySlug;
    name: string;
    tagline: string;
    description: string;
    address: string;
    mapsUrl: string;
    notes: string;
    neighborhoodHighlights: string;
    houseRules: string[];
    checkInOuTtimes: string[];
    gmapsIframe: string;
    specs: {
        bedrooms: number;
        bedsize: string[];
        bathrooms: number;
        hasPool: boolean;
        maxGuests: number;
        price: number;
    };
    amenities: string[];
    images: string[];
    bookingLinks: PropertyBookingLinks;
}
