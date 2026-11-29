// ======================================
// PROJECT SAPTAPADI — OPENING COVER
// Lifts the cover away and starts the music.
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const cover = document.getElementById("introScreen");
    const openButton = document.getElementById("openInvitation");

    if (!cover || !openButton) {
        document.body.classList.add("is-open");
        return;
    }

    document.body.classList.add("is-locked");
    openButton.focus({ preventScroll: true });

    openButton.addEventListener("click", function () {

        // Must start inside the click so browsers allow audio.
        playMusic();

        cover.classList.add("is-opening");
        document.body.classList.add("is-open");
        document.body.classList.remove("is-locked");

        setTimeout(function () {
            cover.classList.add("is-open");
            cover.setAttribute("aria-hidden", "true");
        }, 1700);

    });

});
