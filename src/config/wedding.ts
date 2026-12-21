/**
 * Central Wedding Configuration
 * ─────────────────────────────────────────────────────────────────────────
 * Customize every name, date, family blessing, event, venue, photo, story
 * milestone, RSVP setting, and audio file from this single source of truth.
 *
 * Replace the couple names ("Nurr" and "Shathi"), parents' names, addresses,
 * Google Maps links, and images in /public/images/ to tailor for any couple.
 */

export interface StoryMilestone {
  id: string;
  year: string;
  dateLabel: string;
  title: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  dayOfWeek: string;
  time: string;
  venue: string;
  address: string;
  dressCode: string;
  description: string;
  image: string;
  imageAlt: string;
  mapUrl: string;
  accent: "mehendi" | "holud" | "nikah" | "walima";
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface WeddingConfig {
  blessing: string;
  envelope: {
    kicker: string;
    heading: string;
    subtext: string;
    buttonLabel: string;
    skipLabel: string;
  };
  couple: {
    groomFirstName: string;
    groomFullName: string;
    groomParents: string;
    brideFirstName: string;
    brideFullName: string;
    brideParents: string;
    initials: string;
    hashtag: string;
  };
  date: {
    /** ISO-8601 timestamp used by the live countdown timer */
    iso: string;
    display: string;
    shortDisplay: string;
    dayOfWeek: string;
    seasonLabel: string;
  };
  hero: {
    eyebrow: string;
    invitationLine: string;
    locationLabel: string;
    image: string;
    imageAlt: string;
  };
  quote: {
    text: string;
    attribution: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    subheading: string;
    milestones: StoryMilestone[];
  };
  countdown: {
    eyebrow: string;
    heading: string;
    subheading: string;
    completeMessage: string;
  };
  events: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: WeddingEvent[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    photos: GalleryPhoto[];
  };
  venue: {
    eyebrow: string;
    heading: string;
    name: string;
    tagline: string;
    address: string;
    city: string;
    parkingNote: string;
    image: string;
    imageAlt: string;
    mapUrl: string;
    /** Embeddable Google Maps iframe URL (leave empty to hide embed) */
    embedUrl: string;
    coordinatesLabel: string;
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    subheading: string;
    deadline: string;
    maxGuests: number;
    successTitle: string;
    successMessage: string;
    declineMessage: string;
    contactPhone: string;
    /**
     * Future backend integration hint:
     * Point `endpoint` at an API route / webhook / Formspree URL when ready.
     */
    endpoint: string | null;
  };
  music: {
    title: string;
    artist: string;
    src: string;
  };
  closing: {
    message: string;
    signature: string;
    footnote: string;
  };
  meta: {
    title: string;
    description: string;
    ogImage: string;
  };
}

export const weddingConfig: WeddingConfig = {
  blessing: "In the Name of Allah, the Most Gracious, the Most Merciful",
  envelope: {
    kicker: "With the Blessings of Our Families",
    heading: "You Are Cordially Invited",
    subtext: "To share in the joy and celebration of our wedding",
    buttonLabel: "Open Invitation",
    skipLabel: "Skip intro",
  },
  couple: {
    groomFirstName: "Nurr",
    groomFullName: "Nurr",
    groomParents: "Son of Mr. Tariqur Rahman & Mrs. Farhana Rahman",
    brideFirstName: "Shathi",
    brideFullName: "Shathi",
    brideParents: "Daughter of Mr. Kamrul Chowdhury & Mrs. Nusrat Chowdhury",
    initials: "N & S",
    hashtag: "#NurrAndShathi2026",
  },
  date: {
    iso: "2026-12-27T13:00:00+06:00",
    display: "December 27, 2026",
    shortDisplay: "27 · 12 · 2026",
    dayOfWeek: "Sunday",
    seasonLabel: "Winter · Khulna",
  },
  hero: {
    eyebrow: "Two Souls, One Beautiful Journey",
    invitationLine:
      "Together with our families, we invite you to celebrate our wedding.",
    locationLabel: "Khulna, Bangladesh",
    image: "/images/hero-couple.jpg",
    imageAlt:
      "Nurr and Shathi standing together inside a sunlit heritage palace courtyard in ivory and champagne-gold attire",
  },
  quote: {
    text: "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.",
    attribution: "Surah Ar-Rum · 30:21",
  },
  story: {
    eyebrow: "Our Story",
    heading: "Written in Quiet Moments",
    subheading:
      "From a chance afternoon over warm tea to a promise meant to last a lifetime.",
    milestones: [
      {
        id: "first-meeting",
        year: "2023",
        dateLabel: "Autumn · October",
        title: "The First Conversation",
        location: "Dhanmondi, Dhaka",
        description:
          "What was meant to be a polite thirty-minute introduction over cardamom tea lingered until the evening lanterns flickered on. Somewhere between shared laughter and stories of home, something effortless began.",
        image: "/images/story-1.jpg",
        imageAlt:
          "Nurr and Shathi smiling over afternoon tea at a sunlit garden terrace cafe",
      },
      {
        id: "growing-together",
        year: "2025",
        dateLabel: "Spring · March",
        title: "Seasons of Certainty",
        location: "Gulshan Lake Courtyard",
        description:
          "Through quiet weekend walks, family dinners, and miles traveled in between, we discovered a rhythm built on kindness, patience, and gentle humor — learning that home is never a place, always a person.",
        image: "/images/story-2.jpg",
        imageAlt:
          "Nurr and Shathi walking hand in hand beneath flowering blush roses and carved ivory arches at golden hour",
      },
      {
        id: "the-promise",
        year: "2026",
        dateLabel: "Winter · December",
        title: "A Promise for Always",
        location: "Banani Residence",
        description:
          "Surrounded by the warmth of both families, rose petals, and prayers for the years ahead, our parents exchanged blessings and we said yes to walking the rest of this journey together.",
        image: "/images/story-3.jpg",
        imageAlt:
          "Close-up of the couple's clasped hands with intricate bridal henna, a solitaire ring, and blush rose petals",
      },
    ],
  },
  countdown: {
    eyebrow: "Counting Every Moment",
    heading: "Until We Begin Forever",
    subheading: "Sunday, December 27, 2026 · The Walima",
    completeMessage: "Today is the day our forever begins.",
  },
  events: {
    eyebrow: "Wedding Celebrations",
    heading: "Wedding Events",
    subheading:
      "Join us for an evening of warmth, prayer, and celebration.",
    items: [
      {
        id: "nikah",
        title: "Nikah",
        subtitle: "The Wedding Ceremony",
        date: "December 26, 2026",
        dayOfWeek: "Saturday",
        time: "6:30 PM – 10:30 PM",
        venue: "Home",
        address: "Home",
        dressCode: "Royal Ivory, Champagne & Deep Burgundy",
        description:
          "The sacred union where our vows and prayers are shared beneath crystal chandeliers, cascading ivory roses, and the heartfelt blessings of our loved ones.",
        image: "/images/event-nikah.jpg",
        imageAlt:
          "Opulent Nikah pavilion framed by cascading ivory and deep burgundy roses beneath a sparkling crystal chandelier",
        mapUrl: "",
        accent: "nikah",
      },
      {
        id: "walima",
        title: "Walima",
        subtitle: "Candlelit Reception Dinner",
        date: "December 27, 2026",
        dayOfWeek: "Sunday",
        time: "1:00 PM – 4:00 PM",
        venue: "Khulna Grand Darbar",
        address: "Afraz Tower, 962 Upper Jessore Road, Khulna 9100",
        dressCode: "Black Tie & Formal Heritage Attire",
        description:
          "An opulent candlelit banquet hosted by the groom's family to toast the newlyweds over curated seasonal delicacies and classical string harmonies.",
        image: "/images/event-walima.jpg",
        imageAlt:
          "Candlelit Walima reception hall with long ivory tables, tall brass candlesticks, crystal glassware, and blush and burgundy roses",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Khulna+Grand+Darbar,+Afraz+Tower,+962+Upper+Jessore+Road,+Khulna+9100,+Bangladesh",
        accent: "walima",
      },
    ],
  },
  gallery: {
    eyebrow: "Editorial Portraits",
    heading: "Moments in Soft Light",
    subheading: "A quiet glimpse into the love, craft, and anticipation leading to our day.",
    photos: [
      {
        id: "g-1",
        src: "/images/gallery-1.jpg",
        alt: "Portrait of the bride beside an arched window wearing heirloom pearl and gold jewelry",
        caption: "Grace & Heirloom Light",
        aspect: "portrait",
      },
      {
        id: "g-2",
        src: "/images/gallery-3.jpg",
        alt: "Handcrafted cotton paper wedding stationery with burgundy wax seal, silk ribbon, and jasmine",
        caption: "Letterpress & Wax Seal",
        aspect: "landscape",
      },
      {
        id: "g-3",
        src: "/images/gallery-2.jpg",
        alt: "Portrait of the groom in a tailored ivory sherwani by carved limestone columns at dusk",
        caption: "Twilight at the Arches",
        aspect: "portrait",
      },
      {
        id: "g-4",
        src: "/images/gallery-4.jpg",
        alt: "Nurr and Shathi silhouetted under a glowing canopy of fairy lights and floral chandeliers",
        caption: "Beneath the Evening Glow",
        aspect: "landscape",
      },
      {
        id: "g-5",
        src: "/images/story-3.jpg",
        alt: "Close-up of the couple's clasped hands with delicate bridal henna, a diamond solitaire ring, and blush rose petals",
        caption: "A Promise Held Close",
        aspect: "landscape",
      },
      {
        id: "g-6",
        src: "/images/hero-couple.jpg",
        alt: "Nurr and Shathi together in a golden-hour arched palace courtyard",
        caption: "Two Souls, One Courtyard",
        aspect: "portrait",
      },
    ],
  },
  venue: {
    eyebrow: "The Wedding Venue",
    heading: "Khulna Grand Darbar",
    name: "Khulna Grand Darbar",
    tagline: "Where timeless arches meet candlelit gardens",
    address: "Afraz Tower, 962 Upper Jessore Road",
    city: "Khulna 9100, Bangladesh",
    parkingNote: "Near New Market, beside Khulna Metropolitan Filling Station.",
    image: "/images/venue.jpg",
    imageAlt:
      "Illuminated heritage palace estate and reflective garden pool at twilight",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Khulna+Grand+Darbar,+Afraz+Tower,+962+Upper+Jessore+Road,+Khulna+9100,+Bangladesh",
    embedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=89.542%2C22.806%2C89.566%2C22.822&layer=mapnik&marker=22.814%2C89.554",
    coordinatesLabel: "22.8140° N · 89.5540° E",
  },
  rsvp: {
    eyebrow: "Kindly Reply",
    heading: "Honor Us With Your Presence",
    subheading:
      "Your presence and prayers are the finest gifts we could ask for. Please let us know if you will be joining us.",
    deadline: "November 25, 2027",
    maxGuests: 6,
    successTitle: "Your Reply Has Been Received",
    successMessage:
      "Thank you from the bottom of our hearts. We cannot wait to welcome you, share laughter, and celebrate this blessed evening together.",
    declineMessage:
      "We will truly miss celebrating with you in person. Thank you for sending your warmth and prayers as we begin this new chapter.",
    contactPhone: "+880 1700-000000",
    endpoint: null,
  },
  music: {
    title: "Evening Courtyard",
    artist: "Instrumental Harp Prelude",
    src: "/audio/wedding-melody.wav",
  },
  closing: {
    message: "With Love, We Can't Wait to Celebrate With You.",
    signature: "Forever Grateful",
    footnote: "Please remember us in your prayers.",
  },
  meta: {
    title: "Nurr & Shathi — Wedding Invitation | December 27, 2026",
    description:
      "Together with our families, we joyfully invite you to celebrate the Walima of Nurr & Shathi in Khulna, Bangladesh.",
    ogImage: "/images/hero-couple.jpg",
  },
};
