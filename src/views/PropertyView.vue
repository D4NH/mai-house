<script setup lang="ts">
import { computed, ref } from 'vue';
import { PROPERTIES, isValidPropertySlug } from '@/data/properties';
import type { Property } from '@/types/property';
import { Check, Clock } from '@lucide/vue';
import FsLightbox from 'fslightbox-vue';

interface OtaMeta {
    label: string;
    icon: string;
}

interface Props {
    slug: string;
}
const { slug } = defineProps<Props>();

const MAX_GUESTS = 4;
const otaMeta: Record<string, OtaMeta> = {
    agoda: { label: 'Agoda', icon: 'https://www.agoda.com/favicon.ico' },
    airbnb: {
        label: 'Airbnb',
        icon: 'https://a0.muscache.com/airbnb/static/icons/android-icon-192x192-c0465f9f0380893768972a31a614b670.png',
    },
    booking: {
        label: 'Booking.com',
        icon: 'https://cf.bstatic.com/static/img/favicon/9ca83ba2a5a3293ff07452cb24949a5843af4592.svg',
    },
    tiket: { label: 'tiket.com', icon: 'https://www.tiket.com/favicon.ico' },
    trip: { label: 'Trip.com', icon: 'https://www.trip.com/favicon.ico' },
};
const getLocalToday = (): string => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};
const today = getLocalToday();

const toggler = ref<boolean>(false);
const fullName = ref<string>('');
const totalGuests = ref<number | null>(null);
const checkInDate = ref<string>(today);
const checkOutDate = ref<string>('');

const property = computed<Property | null>(() => {
    if (!isValidPropertySlug(slug)) return null;
    return PROPERTIES[slug];
});
const otaLinks = computed(() => {
    if (!property.value) return [];

    return Object.entries(property.value.bookingLinks)
        .filter(([key]) => key !== 'whatsapp')
        .map(([key, url]) => ({
            key,
            url,
            label: otaMeta[key]?.label || key,
            icon: otaMeta[key]?.icon || '',
        }));
});
const isFormValid = computed<boolean>(() => {
    const guests = Number(totalGuests.value);
    return (
        fullName.value.trim().length > 0 &&
        Number.isInteger(guests) &&
        guests >= 1 &&
        guests <= MAX_GUESTS &&
        checkInDate.value !== '' &&
        checkOutDate.value !== '' &&
        checkOutDate.value >= checkInDate.value
    );
});
const whatsappUrl = computed<string | undefined>(() => {
    if (!isFormValid.value) return undefined;
    if (!property.value) return undefined;

    const message = [
        `Hello, I would like to book a stay for ${property.value.slug}.`,
        '',
        `Full Name: ${fullName.value.trim()}`,
        `Total Guests: ${totalGuests.value}`,
        `Stay Dates: ${checkInDate.value} to ${checkOutDate.value}`,
    ].join('\n');

    return `${property.value.bookingLinks.whatsapp}?text=${encodeURIComponent(message)}`;
});

const openDatePicker = (event: Event) => {
    const input = event.target as HTMLInputElement | null;
    if (input && typeof input.showPicker === 'function') {
        try {
            input.showPicker();
        } catch {}
    }
};

const formatIDR = (value: number): string => {
    const num = Number(value) || 0;
    const prefix = num < 0 ? '-Rp ' : 'Rp ';
    const rupiahFormatter = new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });

    return `${prefix}${rupiahFormatter.format(Math.abs(num))}`;
};
</script>

<template>
    <div
        v-if="property"
        class="flex flex-col gap-y-8">
        <header class="flex flex-col gap-y-2">
            <ul class="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                <li class="font-semibold">Homestay</li>
                <li
                    aria-hidden="true"
                    class="h-1 w-1 rounded-full bg-gray-400"></li>
                <li>Capacity {{ property.specs.maxGuests }}</li>
                <li
                    aria-hidden="true"
                    class="h-1 w-1 rounded-full bg-gray-400"></li>
                <li>{{ property.specs.bedrooms }} Bedrooms</li>
                <li
                    aria-hidden="true"
                    class="h-1 w-1 rounded-full bg-gray-400"></li>
                <li>{{ property.specs.bathrooms }} Bathrooms</li>
            </ul>
            <h1 class="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {{ property.name }}
            </h1>
            <p class="text-base">
                {{ property.tagline }}
            </p>
        </header>

        <div
            class="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 aspect-video lg:aspect-21/9 w-full overflow-hidden gap-4 cursor-pointer"
            @click="toggler = !toggler">
            <img
                class="text-sm h-full w-full min-h-0 min-w-0 object-cover object-center rounded-lg"
                :class="index === 0 ? 'lg:col-span-2 lg:row-span-2' : 'hidden lg:block'"
                v-for="(image, index) in property.images.slice(0, 3)"
                :key="image"
                :src="image" />
        </div>

        <FsLightbox
            :toggler="toggler"
            :sources="property.images" />

        <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <section class="order-2 lg:order-1 flex flex-col gap-y-6 lg:col-span-2">
                <p class="leading-relaxed">
                    {{ property.description }}
                </p>

                <div class="space-y-2">
                    <h3>Capacity & Bed Arrangement</h3>
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div class="rounded-lg border border-border-subtle bg-white p-4 space-y-1">
                            <p class="text-xs font-semibold uppercase">Guest Capacity</p>
                            <p class="font-bold">{{ property.specs.maxGuests }} People</p>
                            <p class="text-sm text-ink-muted">
                                Maximum comfort sleeping without crowding
                            </p>
                        </div>
                        <div class="rounded-lg border border-border-subtle bg-white p-4 space-y-1">
                            <p class="text-xs font-semibold uppercase">Rooms</p>
                            <p class="font-bold">{{ property.specs.bedrooms }} Bedrooms with AC</p>
                            <p class="text-sm text-ink-muted">
                                Connected to private bathroom, towels are prepared
                            </p>
                        </div>
                        <div class="rounded-lg border border-border-subtle bg-white p-4 space-y-1">
                            <p class="text-xs font-semibold uppercase">Bed Arrangement</p>
                            <p class="font-bold">{{ property.specs.bedsize.join(' and ') }}</p>
                            <p class="text-sm text-ink-muted">
                                Clean bed sheets and curtains for privacy
                            </p>
                        </div>
                    </div>
                </div>

                <div class="space-y-2">
                    <h3>Notes</h3>
                    <p>
                        {{ property.notes }}
                    </p>
                </div>

                <div class="space-y-2">
                    <h3>Facilities</h3>
                    <ul class="gap-3 text-sm grid grid-cols-1 sm:grid-cols-2">
                        <li
                            v-for="amenity in property.amenities"
                            :key="amenity"
                            class="flex items-center gap-x-2">
                            <Check class="icon text-action-secondary" />
                            {{ amenity }}
                        </li>
                    </ul>
                </div>

                <div class="space-y-2">
                    <h3>Check-in Hours & Accommodation Conditions</h3>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div class="rounded-lg border border-border-subtle bg-white p-4 space-y-2">
                            <p
                                class="text-sm"
                                v-for="times in property.checkInOuTtimes"
                                :key="times">
                                {{ times }}
                            </p>
                        </div>
                        <div class="rounded-lg border border-border-subtle bg-white p-4 space-y-2">
                            <p
                                class="text-sm"
                                v-for="rules in property.houseRules"
                                :key="rules">
                                {{ rules }}
                            </p>
                        </div>
                    </div>
                </div>

                <div class="space-y-2">
                    <h3>Location</h3>
                    <iframe
                        :src="property.gmapsIframe"
                        width="100%"
                        height="350px"
                        style="border: 0"
                        allowfullscreen
                        loading="lazy"
                        referrerpolicy="strict-origin-when-cross-origin"></iframe>
                </div>

                <div class="space-y-2">
                    <h3>Neighbourhood highlights</h3>
                    <p>
                        {{ property.neighborhoodHighlights }}
                    </p>
                </div>

                <!-- <div class="space-y-2">
                    <h2 class="text-2xl">More Properties from Mai House</h2>

                    <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        <article class="group flex flex-col justify-between">
                            <div class="flex flex-col gap-y-5">
                                <div
                                    class="aspect-square w-full overflow-hidden rounded-lg bg-sand-200 isolate">
                                    <RouterLink to="#">
                                        <img
                                            src="/images/wonosari.jpg"
                                            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-lg" />
                                    </RouterLink>
                                </div>

                                <div class="flex flex-col gap-y-2.5">
                                    <p class="flex gap-1 items-center text-sm leading-relaxed">
                                        <MapPin class="icon" /> Wonosari
                                    </p>
                                    <h2 class="font-display text-xl font-semibold leading-snug">
                                        Coming soon
                                    </h2>
                                    <p class="text-sm leading-relaxed">...</p>
                                </div>
                            </div>
                        </article>
                    </div>
                </div> -->
            </section>

            <aside
                class="lg:sticky top-4 order-1 lg:order-2 flex flex-col gap-y-3 rounded-lg border border-border-subtle bg-white p-6 self-start">
                <p class="text-center border-b border-border-subtle pb-4">
                    from
                    <span class="pl-1 text-3xl font-bold">{{
                        formatIDR(property.specs.price)
                    }}</span>
                    / night
                </p>

                <h2 class="text-base font-bold text-center">Reserve This Property</h2>

                <a
                    v-for="ota in otaLinks"
                    :key="ota.key"
                    :href="ota.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rounded-lg bg-surface-hover px-4 py-3 text-center text-sm font-semibold hover:bg-surface-active transition-colors flex items-center justify-center">
                    <img
                        v-if="ota.icon"
                        :src="ota.icon"
                        :alt="ota.label"
                        class="w-5 h-5 mr-2" />
                    {{ ota.label }}
                </a>

                <div
                    class="py-2 flex items-center text-xs text-stone-400 uppercase before:flex-1 before:border-t before:border-border-subtle before:me-6 after:flex-1 after:border-t after:border-border-subtle after:ms-6">
                    Or
                </div>

                <form
                    @submit.prevent
                    class="flex flex-col gap-4">
                    <div class="flex flex-col gap-1.5">
                        <label
                            for="fullName"
                            class="text-sm font-medium text-ink-secondary">
                            Full Name
                        </label>
                        <input
                            id="fullName"
                            v-model="fullName"
                            type="text"
                            placeholder="e.g. Your Name"
                            required
                            class="w-full rounded-xl border border-border-subtle bg-sand-100/70 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-subtle transition-colors hover:border-border-hover focus:border-focus-ring focus:bg-sand-50 focus:ring-2 focus:ring-focus-ring/25 focus:outline-none" />
                    </div>

                    <div class="flex flex-col gap-1.5">
                        <label
                            for="totalGuests"
                            class="text-sm font-medium text-ink-secondary">
                            Total Guests
                            <span class="font-normal text-ink-muted">(Max {{ MAX_GUESTS }})</span>
                        </label>
                        <input
                            id="totalGuests"
                            v-model.number="totalGuests"
                            type="number"
                            min="1"
                            :max="MAX_GUESTS"
                            placeholder="1 - 4"
                            required
                            class="w-full rounded-xl border border-border-subtle bg-sand-100/70 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-subtle transition-colors hover:border-border-hover focus:border-focus-ring focus:bg-sand-50 focus:ring-2 focus:ring-focus-ring/25 focus:outline-none" />
                        <p
                            v-if="
                                totalGuests !== null &&
                                (totalGuests < 1 || totalGuests > MAX_GUESTS)
                            "
                            class="text-xs font-medium text-terracotta-600">
                            Please enter between 1 and {{ MAX_GUESTS }} guests.
                        </p>
                    </div>

                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div class="flex flex-col gap-1.5">
                            <label
                                for="checkIn"
                                class="text-sm font-medium text-ink-secondary">
                                Check-in Date
                            </label>
                            <input
                                id="checkIn"
                                v-model="checkInDate"
                                type="date"
                                :min="today"
                                required
                                @click="openDatePicker"
                                class="w-full cursor-pointer rounded-xl border border-border-subtle bg-sand-100/70 px-3.5 py-2.5 text-sm text-ink-primary transition-colors hover:border-border-hover focus:border-focus-ring focus:bg-sand-50 focus:ring-2 focus:ring-focus-ring/25 focus:outline-none" />
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <label
                                for="checkOut"
                                class="text-sm font-medium text-ink-secondary">
                                Check-out Date
                            </label>
                            <input
                                id="checkOut"
                                v-model="checkOutDate"
                                type="date"
                                :min="checkInDate || today"
                                required
                                @click="openDatePicker"
                                class="w-full cursor-pointer rounded-xl border border-border-subtle bg-sand-100/70 px-3.5 py-2.5 text-sm text-ink-primary transition-colors hover:border-border-hover focus:border-focus-ring focus:bg-sand-50 focus:ring-2 focus:ring-focus-ring/25 focus:outline-none" />
                        </div>
                    </div>

                    <a
                        :href="whatsappUrl"
                        :aria-disabled="!isFormValid"
                        target="_blank"
                        rel="noopener noreferrer"
                        :class="[
                            'mt-1 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition-all',
                            isFormValid
                                ? 'cursor-pointer bg-action-secondary text-ink-inverse shadow-xs hover:bg-action-secondary-hover active:bg-action-secondary-active'
                                : 'cursor-not-allowed bg-sand-200 text-ink-subtle',
                        ]"
                        @click="!isFormValid && $event.preventDefault()">
                        Book via WhatsApp
                    </a>
                </form>

                <!-- <a
                    :href="property.bookingLinks.whatsapp"
                    target="_blank"
                    rel="noopener"
                    class="rounded-lg bg-action-secondary px-4 py-3 text-center text-sm font-semibold hover:bg-action-secondary-hover text-link-inverse transition-colors flex items-center justify-center">
                    Book Direct via WhatsApp
                    <svg
                        class="h-5 w-5 fill-current ml-1"
                        viewBox="0 0 24 24"
                        aria-hidden="true">
                        <path
                            d="M12.03 2C6.5 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35c1.47.8 3.13 1.22 4.88 1.22 5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.13c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.11-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.18-.2.74-.87.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.12.08.72-.16 1.4z" />
                    </svg>
                </a> -->
                <p class="text-xs text-center">
                    <Clock class="icon inline-block mr-1 -mt-0.5" />Available between 08:00 - 20:00
                </p>
            </aside>
        </div>
    </div>
    <div v-else>Not found {{ property }}</div>
</template>
