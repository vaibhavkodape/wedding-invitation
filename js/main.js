// ======================================
// PROJECT SAPTAPADI — PAGE CONTENT
// Reads all wedding details from config.js
// ======================================

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.body.classList.add("theme-" + WeddingConfig.theme);


/* ==========================================
   Content
   Any element with data-config="key" gets that value.
========================================== */

const weddingMoment = new Date(WeddingConfig.weddingDateTime);

// Weekday as it falls in India, whatever the visitor's timezone.
const weekday = weddingMoment.toLocaleDateString("en-IN", {
    weekday: "long",
    timeZone: "Asia/Kolkata"
});

const monthNumber = String(
    new Date(`${WeddingConfig.weddingMonth} 1, 2000`).getMonth() + 1
).padStart(2, "0");

const content = {
    ...WeddingConfig,
    brideInitial: WeddingConfig.brideName.charAt(0),
    groomInitial: WeddingConfig.groomName.charAt(0),
    weekday,
    weddingDateShort: `${WeddingConfig.weddingDay} · ${monthNumber} · ${WeddingConfig.weddingYear}`
};

document.querySelectorAll("[data-config]").forEach((element) => {
    const value = content[element.dataset.config];

    if (value !== undefined) {
        element.textContent = value;
    }
});

// Indian numbers need the 91 country code for WhatsApp.
const phoneDigits = WeddingConfig.rsvpPhone.replace(/\D/g, "");
const internationalPhone = phoneDigits.length === 10 ? "91" + phoneDigits : phoneDigits;

document.getElementById("rsvpWhatsAppLink").href =
    `https://wa.me/${internationalPhone}?text=${encodeURIComponent(WeddingConfig.rsvpMessage)}`;

document.getElementById("rsvpPhoneLink").href = `tel:+${internationalPhone}`;
document.getElementById("mapsLink").href = WeddingConfig.googleMapsLink;

if (WeddingConfig.photoCredit) {
    document.getElementById("photoCredit").textContent = `Photographs · ${WeddingConfig.photoCredit}`;
}


/* ==========================================
   Countdown
========================================== */

function updateCountdown() {
    const remaining = Math.max(weddingMoment.getTime() - Date.now(), 0);

    const units = {
        countDays: Math.floor(remaining / 86400000),
        countHours: Math.floor(remaining / 3600000) % 24,
        countMinutes: Math.floor(remaining / 60000) % 60,
        countSeconds: Math.floor(remaining / 1000) % 60
    };

    Object.entries(units).forEach(([id, value]) => {
        document.getElementById(id).textContent = String(value).padStart(2, "0");
    });
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ==========================================
   Add to calendar (.ics)
========================================== */

function calendarDate(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function calendarText(text) {
    return text.replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
}

document.getElementById("calendarButton").addEventListener("click", () => {
    const endTime = new Date(weddingMoment.getTime() + 4 * 60 * 60 * 1000);

    const eventTitle = `${WeddingConfig.brideName} & ${WeddingConfig.groomName} Wedding`;
    const eventLocation = `${WeddingConfig.venueName}, ${WeddingConfig.venueAddress}`;

    const calendarFile = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Project Saptapadi//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        `UID:${calendarDate(weddingMoment)}-saptapadi@invitation`,
        `DTSTAMP:${calendarDate(new Date())}`,
        `DTSTART:${calendarDate(weddingMoment)}`,
        `DTEND:${calendarDate(endTime)}`,
        `SUMMARY:${calendarText(eventTitle)}`,
        `LOCATION:${calendarText(eventLocation)}`,
        `DESCRIPTION:${calendarText("We warmly invite you to celebrate our wedding. Directions: " + WeddingConfig.googleMapsLink)}`,
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const file = new Blob([calendarFile], { type: "text/calendar;charset=utf-8" });
    const downloadLink = document.createElement("a");

    downloadLink.href = URL.createObjectURL(file);
    downloadLink.download = `${WeddingConfig.brideName}-${WeddingConfig.groomName}-wedding.ics`.toLowerCase();

    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    URL.revokeObjectURL(downloadLink.href);
});


/* ==========================================
   Gallery
========================================== */

const galleryGrid = document.getElementById("galleryGrid");

WeddingConfig.photos.forEach((photo, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "gallery-item reveal";
    item.setAttribute("aria-label", `View photo: ${photo.alt}`);

    const image = document.createElement("img");
    image.src = `images/photos/sm/${photo.file}`;
    image.alt = photo.alt;
    image.width = photo.w;
    image.height = photo.h;
    image.loading = "lazy";
    image.decoding = "async";

    item.appendChild(image);
    item.addEventListener("click", () => openLightbox(WeddingConfig.photos, index));
    galleryGrid.appendChild(item);
});


/* ==========================================
   Our story carousels
   One per chapter, filled with that chapter's photos.
========================================== */

const arrowIcons = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>'
};

function createArrow(direction, label) {
    const arrow = document.createElement("button");
    arrow.type = "button";
    arrow.className = `carousel-arrow carousel-${direction}`;
    arrow.setAttribute("aria-label", label);
    arrow.innerHTML = arrowIcons[direction];
    return arrow;
}

function buildCarousel(chapter) {
    const photos = WeddingConfig.photos.filter((photo) => photo.chapter === chapter.dataset.chapter);
    const carousel = chapter.querySelector(".carousel");
    const controls = chapter.querySelector(".carousel-controls");
    const title = chapter.querySelector("h3").textContent;

    if (!photos.length) {
        chapter.hidden = true;
        return;
    }

    // Slides
    const track = document.createElement("div");
    track.className = "carousel-track";
    track.setAttribute("role", "group");
    track.setAttribute("aria-roledescription", "carousel");
    track.setAttribute("aria-label", title);

    const slides = photos.map((photo, index) => {
        const slide = document.createElement("button");
        slide.type = "button";
        slide.className = "carousel-slide";
        slide.style.aspectRatio = `${photo.w} / ${photo.h}`;
        slide.setAttribute("aria-label", `Photo ${index + 1} of ${photos.length}: ${photo.alt}`);

        const image = document.createElement("img");
        image.src = `images/photos/sm/${photo.file}`;
        image.srcset = `images/photos/sm/${photo.file} 720w, images/photos/lg/${photo.file} 1800w`;
        image.sizes = `min(84vw, ${Math.round(600 * photo.w / photo.h)}px)`;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        image.draggable = false;

        slide.appendChild(image);
        slide.addEventListener("click", () => openLightbox(photos, index));
        track.appendChild(slide);
        return slide;
    });

    carousel.appendChild(track);

    // Progress line
    const progress = document.createElement("div");
    progress.className = "carousel-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.appendChild(document.createElement("span"));
    carousel.after(progress);

    // Counter + arrows
    const count = document.createElement("span");
    count.className = "carousel-count";
    count.setAttribute("aria-live", "polite");

    const prev = createArrow("prev", `Previous photo, ${title}`);
    const next = createArrow("next", `Next photo, ${title}`);

    controls.append(count, prev, next);

    const total = String(photos.length).padStart(2, "0");
    let current = 0;

    function startOffset() {
        return parseFloat(getComputedStyle(track).paddingLeft);
    }

    function maxScroll() {
        return track.scrollWidth - track.clientWidth;
    }

    function update() {
        const scrolled = track.scrollLeft;
        const atEnd = scrolled >= maxScroll() - 2;

        if (atEnd) {
            current = slides.length - 1;
        } else {
            let closest = Infinity;

            slides.forEach((slide, index) => {
                const distance = Math.abs(slide.offsetLeft - startOffset() - scrolled);

                if (distance < closest) {
                    closest = distance;
                    current = index;
                }
            });
        }

        count.innerHTML = `<b>${String(current + 1).padStart(2, "0")}</b> / ${total}`;
        progress.style.setProperty("--progress", maxScroll() > 0 ? scrolled / maxScroll() : 1);
        prev.disabled = scrolled <= 2;
        next.disabled = atEnd;
    }

    function goTo(index) {
        const target = slides[Math.max(0, Math.min(index, slides.length - 1))];
        track.scrollTo({ left: target.offsetLeft - startOffset() });
    }

    prev.addEventListener("click", () => goTo(current - 1));
    next.addEventListener("click", () => goTo(current + 1));

    track.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(current - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(current + 1);
        }
    });

    let updateFrame = null;

    track.addEventListener("scroll", () => {
        if (!updateFrame) {
            updateFrame = requestAnimationFrame(() => {
                update();
                updateFrame = null;
            });
        }
    }, { passive: true });

    window.addEventListener("resize", update);

    // Drag with a mouse (touch screens already swipe natively)
    let dragStartX = 0;
    let dragStartScroll = 0;
    let isPointerDown = false;

    track.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) {
            return;
        }

        isPointerDown = true;
        dragStartX = event.clientX;
        dragStartScroll = track.scrollLeft;
    });

    track.addEventListener("pointermove", (event) => {
        if (!isPointerDown) {
            return;
        }

        const distance = event.clientX - dragStartX;

        if (Math.abs(distance) > 6) {
            track.classList.add("is-dragging");
        }

        if (track.classList.contains("is-dragging")) {
            track.scrollLeft = dragStartScroll - distance;
        }
    });

    function endDrag() {
        if (!isPointerDown) {
            return;
        }

        isPointerDown = false;

        if (track.classList.contains("is-dragging")) {
            // Let the click that ends a drag pass without opening a photo.
            setTimeout(() => {
                track.classList.remove("is-dragging");
                goTo(current);
            }, 0);
        }
    }

    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointerleave", endDrag);

    update();
}

document.querySelectorAll(".chapter[data-chapter]").forEach(buildCarousel);


/* ==========================================
   Lightbox
========================================== */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCounter = document.getElementById("lightboxCounter");

// The set of photos being browsed: a story chapter, or the whole gallery.
let lightboxPhotos = WeddingConfig.photos;
let lightboxIndex = 0;
let lightboxOpener = null;

function showPhoto(index) {
    const total = lightboxPhotos.length;
    lightboxIndex = (index + total) % total;

    const photo = lightboxPhotos[lightboxIndex];
    lightboxImage.src = `images/photos/lg/${photo.file}`;
    lightboxImage.alt = photo.alt;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${total}`;

    // Warm up the next photo so swiping feels instant.
    const next = lightboxPhotos[(lightboxIndex + 1) % total];
    new Image().src = `images/photos/lg/${next.file}`;
}

function openLightbox(photos, index) {
    lightboxPhotos = photos;
    lightboxOpener = document.activeElement;
    showPhoto(index);

    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    document.body.classList.add("is-locked");
    document.getElementById("lightboxClose").focus();
}

function closeLightbox() {
    if (lightbox.hidden) {
        return;
    }

    lightbox.classList.remove("is-open");
    document.body.classList.remove("is-locked");

    setTimeout(() => {
        lightbox.hidden = true;
    }, 500);

    if (lightboxOpener) {
        lightboxOpener.focus();
    }
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => showPhoto(lightboxIndex - 1));
document.getElementById("lightboxNext").addEventListener("click", () => showPhoto(lightboxIndex + 1));

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("lightbox-figure")) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) {
        return;
    }

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPhoto(lightboxIndex - 1);
    if (event.key === "ArrowRight") showPhoto(lightboxIndex + 1);
});

// Swipe between photos on touch screens
let touchStartX = 0;

lightbox.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX;

    if (Math.abs(distance) > 50) {
        showPhoto(lightboxIndex + (distance < 0 ? 1 : -1));
    }
}, { passive: true });


/* ==========================================
   Scroll reveals
========================================== */

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }
);

document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
});


/* ==========================================
   Header appears once the hero is passed
========================================== */

const siteHeader = document.getElementById("siteHeader");

new IntersectionObserver(
    ([entry]) => {
        siteHeader.classList.toggle("is-visible", !entry.isIntersecting);
    },
    { threshold: 0.1 }
).observe(document.querySelector(".hero"));


/* ==========================================
   Quote parallax
========================================== */

if (!prefersReducedMotion) {
    const quote = document.querySelector(".quote");
    const quotePhoto = document.querySelector(".quote-photo");
    let parallaxFrame = null;

    function updateParallax() {
        const bounds = quote.getBoundingClientRect();

        if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
            const progress = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight;
            quotePhoto.style.setProperty("--parallax", `${progress * -60}px`);
        }

        parallaxFrame = null;
    }

    window.addEventListener("scroll", () => {
        if (!parallaxFrame) {
            parallaxFrame = requestAnimationFrame(updateParallax);
        }
    }, { passive: true });

    updateParallax();
}


/* ==========================================
   Background music
========================================== */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

function setMusicState(isPlaying) {
    musicToggle.classList.toggle("is-playing", isPlaying);
    musicLabel.textContent = isPlaying ? "Pause music" : "Play music";
    musicToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
}

function playMusic() {
    backgroundMusic.play()
        .then(() => setMusicState(true))
        .catch(() => setMusicState(false));
}

musicToggle.addEventListener("click", () => {
    if (backgroundMusic.paused) {
        playMusic();
    } else {
        backgroundMusic.pause();
        setMusicState(false);
    }
});
