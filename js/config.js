// ======================================
// PROJECT SAPTAPADI — WEDDING DETAILS
// Edit this file whenever details change.
// ======================================

const WeddingConfig = {
    theme: "kasavu-ivory",

    // Couple
    brideName: "Vrundika",
    groomName: "Vaibhav",

    // Wedding date and time
    weddingDay: "21",
    weddingMonth: "February",
    weddingYear: "2027",
    weddingDate: "21 February 2027",
    weddingTime: "12 PM",
    weddingDateTime: "2027-02-21T12:00:00+05:30",

    // Location
    weddingCity: "Pune",
    weddingState: "Maharashtra",

    // Add the final venue details here later
    venueName: "Seasons Banquet",
    venueAddress: "Vasantam City Center, Dhanori, Pune",
    googleMapsLink: "https://maps.app.goo.gl/WA93wfX2hLRTeKAW9",

    // RSVP contact
    rsvpName: "Vaibhav Kodape",
    rsvpPhone: "7276178196",
    rsvpMessage: "Hello Vaibhav! I would love to join Vrundika and Vaibhav's wedding celebration.",

    // Opening blessing
    blessing: "श्री गणेशाय नमः",

    // Shown in the footer. Leave empty to hide.
    photoCredit: "Shubham Pawar Photography",

    // Photos (web versions live in images/photos/sm and images/photos/lg).
    // Regenerate them from camera originals with:
    //   swift tools/optimize-photos.swift images/gallery images/photos
    //
    // "chapter" places a photo in that Our Story carousel
    // (river, stones, wind, lake). Every photo also appears in Moments.
    photos: [
        { chapter: "river", file: "p4680.jpg", w: 1800, h: 1201, alt: "Vrundika and Vaibhav laughing under falling rose petals by the river" },
        { chapter: "river", file: "p4652.jpg", w: 1201, h: 1800, alt: "The couple sitting close by the river as rose petals fall" },
        { chapter: "river", file: "p4841.jpg", w: 1800, h: 1201, alt: "Walking hand in hand along the riverbank" },
        { chapter: "river", file: "p4759.jpg", w: 1201, h: 1800, alt: "Sitting together by the misty river, foreheads touching" },
        { chapter: "river", file: "p4819.jpg", w: 1800, h: 1013, alt: "Vaibhav hugging a laughing Vrundika" },
        { chapter: "river", file: "p5213.jpg", w: 1350, h: 1800, alt: "Foreheads together on a path scattered with petals" },

        { chapter: "stones", file: "p4754.jpg", w: 1800, h: 1201, alt: "On the steps of an ancient stone temple" },
        { chapter: "stones", file: "p5035.jpg", w: 1350, h: 1800, alt: "Holding hands beside a carved stone pillar" },
        { chapter: "stones", file: "p5198.jpg", w: 1800, h: 1201, alt: "Sitting in a stone window of the old temple" },
        { chapter: "stones", file: "p5060.jpg", w: 1206, h: 1800, alt: "Vrundika seated in a gold-bordered saree with Vaibhav standing behind" },
        { chapter: "stones", file: "p5070.jpg", w: 1201, h: 1800, alt: "Smiling together against the temple wall" },
        { chapter: "stones", file: "p5159.jpg", w: 1800, h: 1200, alt: "Black and white: walking towards a temple shikhara" },
        { chapter: "stones", file: "p4993.jpg", w: 1201, h: 1800, alt: "A quiet moment, noses almost touching, in golden light" },
        { chapter: "stones", file: "p5117.jpg", w: 1201, h: 1800, alt: "A close portrait of the couple smiling" },

        { chapter: "wind", file: "p5451.jpg", w: 1800, h: 975, alt: "Running hand in hand past the windmills" },
        { chapter: "wind", file: "p5355.jpg", w: 1800, h: 1201, alt: "Sitting before a waterfall, heads leaning together" },
        { chapter: "wind", file: "p5572.jpg", w: 1201, h: 1800, alt: "Vaibhav lifting Vrundika beneath a windmill" },
        { chapter: "wind", file: "p5387.jpg", w: 1800, h: 1201, alt: "An embrace in front of the waterfall" },
        { chapter: "wind", file: "p5506.jpg", w: 1800, h: 1350, alt: "Laughing as they run across the plateau" },

        { chapter: "lake", file: "p5830.jpg", w: 1800, h: 1201, alt: "Sitting close at the picnic, the lake glowing behind them" },
        { chapter: "lake", file: "p6168.jpg", w: 1201, h: 1800, alt: "Vrundika twirling through the grass, holding Vaibhav's hand" },
        { chapter: "lake", file: "p5714.jpg", w: 1800, h: 1201, alt: "A lakeside picnic in the tall grass" },
        { chapter: "lake", file: "p6129.jpg", w: 1506, h: 1800, alt: "Standing on either side of a weathered tree by the lake" },
        { chapter: "lake", file: "p5697.jpg", w: 1800, h: 1012, alt: "Vaibhav kissing Vrundika's hand by the lake" },
        { chapter: "lake", file: "p6109.jpg", w: 1800, h: 1140, alt: "Black and white: perched in an old tree beneath the hills" }
    ]
};
