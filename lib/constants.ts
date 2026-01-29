export type EventItem ={
    title: string,
    image: string,
    slug: string,
    location: string,
    date: string,
    time: string,
}

export const events : EventItem[] = [
    {
        title: "Google I/O 2026",
        image: "/images/event1.png",
        slug: "google-io-2026",
        location: "Mountain View, California",
        date: "12 Mei 2026",
        time: "10:00 AM",
    },
    {
        title: "Tech in Asia Conference",
        image: "/images/event2.png",
        slug: "tech-in-asia-2026",
        location: "Jakarta, Indonesia",
        date: "21 Oktober 2026",
        time: "09:00 AM",
    },
    {
        title: "Indonesia AI Summit",
        image: "/images/event3.png",
        slug: "ai-summit-2026",
        location: "Jakarta, Indonesia",
        date: "15 Agustus 2026",
        time: "08:30 AM",
    },
    {
        title: "React Global Summit",
        image: "/images/event4.png",
        slug: "react-summit-2026",
        location: "Online / Virtual",
        date: "05 April 2026",
        time: "14:00 PM",
    },
    {
        title: "AWS Community Day",
        image: "/images/event5.png",
        slug: "aws-community-day-2026",
        location: "Bandung, Indonesia",
        date: "12 Juni 2026",
        time: "01:00 PM",
    },
    {
        title: "JS Indonesia Meetup",
        image: "/images/event6.png",
        slug: "js-meetup-january",
        location: "Sudirman, Jakarta",
        date: "25 Januari 2026",
        time: "18:30 PM",
    }
];