import type { Property, PropertySlug } from '@/types/property';

export const PROPERTIES: Record<PropertySlug, Property> = {
    piyungan: {
        slug: 'piyungan',
        name: 'Mai House Jogja - Piyungan',
        tagline: 'Tropical minimalist house with private pool',
        notes: 'This is a self-service accommodation. Guests are responsible for keeping the space clean and tidy during their stay. Any additional cleaning service must be requested in advance and will incur an extra fee.',
        description:
            'Mai House is a modern, air-conditioned retreat in Piyungan featuring a private swimming pool and two bedrooms, each with a 180cm King bed and its own private bathroom, perfect for guests seeking a peaceful escape near the scenic hills of Gunungkidul.',
        address: 'Dusun Bintaran Wetan, Srimulyo, Piyungan, Bantul',
        mapsUrl: 'https://maps.app.goo.gl/ugBBs3t5Qfk3253x6',
        neighborhoodHighlights:
            'Experience the Best of Both Worlds Located on the eastern edge of Yogyakarta, Piyungan offers a refreshing escape from the urban hustle while remaining conveniently accessible. Known as the gateway to the scenic Gunung Kidul region, our neighborhood is perfect for those who want to enjoy cooler breezes and local village charm.',
        specs: {
            bedrooms: 2,
            bedsize: ['180x200cm'],
            bathrooms: 3,
            hasPool: true,
            maxGuests: 4,
            price: 949000,
        },
        houseRules: ['No Smoking', 'No Pets', 'No BBQ'],
        checkInOuTtimes: ['Check-in: from 15:00 WIB', 'Check-out: before 12:00 WIB'],
        amenities: [
            'Private Indoor Pool',
            'En suite bathroom with water heater',
            'AC',
            'Kitchen',
            'Refrigerator',
            'Smart TV',
            'Wifi',
            ' Water dispenser',
            'Towels, soap',
            'Cleaning supplies',
        ],
        gmapsIframe:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.601221641908!2d110.45456277618992!3d-7.831960677804076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a516477dd03cd%3A0x433e0a11cdcef702!2sMai%20House%20Jogja!5e0!3m2!1sen!2sid!4v1794620493667!5m2!1sen!2sid',
        images: [
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1545319904260865242/original/5771f60e-6e16-4e78-a40d-c454039c0968.jpeg?im_w=720',
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1545319904260865242/original/cffdab7e-9623-4254-bda7-e171f3e40f2e.jpeg?im_w=720',
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1545319904260865242/original/89c13cd3-3378-4d11-8051-1877ab276595.jpeg?im_w=720',
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1545319904260865242/original/9c220261-0019-484c-a282-f15821be4bfe.jpeg?im_w=720',
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1545319904260865242/original/55429f56-79fd-4ec7-bc8e-9124c82dbd65.jpeg?im_w=720',
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1545319904260865242/original/58543fa4-bd72-4719-b3fb-3d1bdf51c4ba.jpeg?im_w=720',
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1545319904260865242/original/b78d2328-58e7-4ab3-a8bd-54310dd1f6de.jpeg?im_w=720',
        ],
        bookingLinks: {
            agoda: 'https://www.agoda.com/mai-house-jogja-h81075430/hotel/yogyakarta-id.html',
            airbnb: 'https://www.airbnb.co.id/rooms/1545319904260865242',
            booking: 'https://www.booking.com/hotel/id/mai-house-jogja.html',
            tiket: 'https://www.tiket.com/homes/indonesia/mai-house-jogja-811001764047164369',
            trip: 'https://www.trip.com/hotels/cityname-hotel-detail-132607165',
            whatsapp: 'https://wa.me/6282221861229',
        },
    },
    wonosari: {
        slug: 'wonosari',
        name: 'Mai House Jogja -  Wonosari',
        tagline: 'Serene hillside retreat near Gunungkidul coast',
        notes: 'This is a self-service accommodation. Guests are responsible for keeping the space clean and tidy during their stay. Any additional cleaning service must be requested in advance and will incur an extra fee.',
        description: '...',
        address: 'Wonosari, Gunungkidul, Yogyakarta',
        mapsUrl: 'https://maps.google.com/...',
        neighborhoodHighlights: 'wonosari',
        specs: {
            bedrooms: 2,
            bedsize: ['160x200cm', '140x200cm'],
            bathrooms: 2,
            hasPool: false,
            maxGuests: 4,
            price: 949000,
        },
        houseRules: ['No Smoking', 'No Pets', 'No BBQ'],
        checkInOuTtimes: ['Check-in: from 15:00 WIB', 'Check-out: before 12:00 WIB'],
        amenities: [
            'En suite bathroom with water heater',
            'AC',
            'Kitchen',
            'Refrigerator',
            'Smart TV',
            'Wifi',
            'Water dispenser',
            'Towels, soap',
            'Cleaning supplies',
        ],
        gmapsIframe:
            'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d246.94752134454382!2d110.60563696046336!3d-7.982371370830894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sid!4v1796787280727!5m2!1sen!2sid',
        images: ['/images/wonosari.jpg'],
        bookingLinks: {
            airbnb: 'https://www.airbnb.com/...',
            whatsapp: 'https://wa.me/628...',
        },
    },
    banguntapan: {
        slug: 'banguntapan',
        name: 'Mai House Jogja -  Banguntapan',
        tagline: 'Modern urban sanctuary minutes from city center',
        notes: 'This is a self-service accommodation. Guests are responsible for keeping the space clean and tidy during their stay. Any additional cleaning service must be requested in advance and will incur an extra fee.',
        description: '...',
        address: 'Banguntapan, Bantul, Yogyakarta',
        mapsUrl: 'https://maps.google.com/...',
        neighborhoodHighlights: 'banguntapan',
        specs: {
            bedrooms: 3,
            bedsize: ['180x200cm'],
            bathrooms: 2,
            hasPool: true,
            maxGuests: 6,
            price: 949000,
        },
        houseRules: ['No Smoking', 'No Pets', 'No BBQ'],
        checkInOuTtimes: ['Check-in: from 15:00 WIB', 'Check-out: before 12:00 WIB'],
        amenities: [
            'Private Indoor Pool',
            'En suite bathroom with water heater',
            'AC',
            'Kitchen',
            'Refrigerator',
            'Smart TV',
            'Wifi',
            'Water dispenser',
            'Towels, soap',
            'Cleaning supplies',
        ],
        gmapsIframe:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.601221641908!2d110.45456277618992!3d-7.831960677804076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a516477dd03cd%3A0x433e0a11cdcef702!2sMai%20House%20Jogja!5e0!3m2!1sen!2sid!4v1794620493667!5m2!1sen!2sid',
        images: ['/images/banguntapan/hero.jpg'],
        bookingLinks: {
            booking: 'https://www.booking.com/...',
            whatsapp: 'https://wa.me/628...',
        },
    },
};

export const PROPERTY_LIST: Property[] = Object.values(PROPERTIES);

export function isValidPropertySlug(value: string): value is PropertySlug {
    return value in PROPERTIES;
}
