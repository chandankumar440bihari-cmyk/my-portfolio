import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import {
    initializeAppCheck,
    ReCaptchaEnterpriseProvider
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app-check.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyAh1E3g5WXyfZaNSpbYbkxLwZNGzr7zCzY",
    authDomain: "chandan-portfolio-43b09.firebaseapp.com",
    projectId: "chandan-portfolio-43b09",
    storageBucket: "chandan-portfolio-43b09.firebasestorage.app",
    messagingSenderId: "756802390750",
    appId: "1:756802390750:web:52dfe75cee547faf53504f",
    measurementId: "G-RFDZS290ZC"
};

const app = initializeApp(firebaseConfig);

// Firebase App Check
const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(
        "6Lc8wEkuAAAAAIZAlBb5SwmyQs_suZ4dES9vy29O"
    ),
    isTokenAutoRefreshEnabled: true
});

const db = getFirestore(app);

const reviewsRef = collection(db, "reviews");

const reviewsList = document.getElementById("reviewsList");
const reviewForm = document.getElementById("reviewForm");
const REVIEW_STORAGE_KEY = "portfolio_review_submitted";

function hasSubmittedReview() {
    return localStorage.getItem(REVIEW_STORAGE_KEY) === "true";
}
const reviewStatus = document.getElementById("reviewStatus");
if (hasSubmittedReview()) {
    reviewStatus.textContent =
        "You have already submitted a review from this browser.";
}
const reviewMessages = {
    en: {
        empty: "No reviews yet. Be the first to review!",
        loadError: "Reviews could not be loaded.",
        invalid: "Please enter valid review details.",
        submitting: "Submitting review...",
        success: "Thank you! Your review has been submitted.",
        failed: "Review submission failed. Please try again."
    },
    hi: {
        empty: "अभी तक कोई रिव्यू नहीं है। सबसे पहले अपनी राय दें!",
        loadError: "रिव्यू लोड नहीं हो सके।",
        invalid: "कृपया सही जानकारी भरें।",
        submitting: "रिव्यू भेजा जा रहा है...",
        success: "धन्यवाद! आपका रिव्यू भेज दिया गया है।",
        failed: "रिव्यू नहीं भेजा जा सका। कृपया दोबारा प्रयास करें।"
    }
};

let reviewLanguage = document.documentElement.lang === "hi" ? "hi" : "en";

document.addEventListener("languageChanged", (event) => {
    reviewLanguage = event.detail.language;
});

// Show reviews in real time
onSnapshot(reviewsRef, (snapshot) => {
    const sortedReviews = snapshot.docs.sort((a, b) => {
        return b.id.localeCompare(a.id);
    });
    reviewsList.replaceChildren();

    if (snapshot.empty) {
        reviewsList.textContent = reviewMessages[reviewLanguage].empty;
        return;
    }

        sortedReviews.forEach((doc) => {
        const review = doc.data();

        const card = document.createElement("div");
        card.className = "review-card";

        const stars = document.createElement("div");
        stars.className = "review-stars";
        stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

        const name = document.createElement("h3");
        name.textContent = review.name;

        const message = document.createElement("p");
        message.textContent = review.message;

        card.append(stars, name, message);
        reviewsList.appendChild(card);
    });
}, (error) => {
    console.error("Reviews loading error:", error);
    reviewsList.textContent = reviewMessages[reviewLanguage].loadError;
});

// Submit a review
reviewForm.addEventListener("submit", async (event) => {
    event.preventDefault();
if (hasSubmittedReview()) {
    reviewStatus.textContent = "You have already submitted a review from this browser.";
    return;
}
    const name = document.getElementById("reviewName").value.trim();
    const rating = Number(document.getElementById("reviewRating").value);
    const message = document.getElementById("reviewMessage").value.trim();

    if (name.length < 2 || name.length > 40 ||
        !Number.isInteger(rating) || rating < 1 || rating > 5 ||
        message.length < 5 || message.length > 500) {
        reviewStatus.textContent = reviewMessages[reviewLanguage].invalid;
        return;
    }

    const submitButton = reviewForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    reviewStatus.textContent = reviewMessages[reviewLanguage].submitting;

    try {
        await addDoc(reviewsRef, { name, rating, message });
        localStorage.setItem(REVIEW_STORAGE_KEY, "true");
        reviewStatus.textContent = reviewMessages[reviewLanguage].success;
        reviewForm.reset();
    } catch (error) {
        console.error("Review submission error:", error);
        reviewStatus.textContent = reviewMessages[reviewLanguage].failed;
    } finally {
        submitButton.disabled = false;
    }
});