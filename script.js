
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a link

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
    });
});


// ==============================
// AUTOMATIC COPYRIGHT YEAR
// ==============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});



 // ==============================
 // CONTACT FORM - EMAILJS
 // ==============================

(function () {
    emailjs.init({
        publicKey: "IDk1bW9B1Ontwf_Vy"
    });
})();

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    emailjs.sendForm(
        "service_k4shj9p",
        "template_lpk37qi",
        contactForm
    )
    .then(function () {
        alert("Message sent successfully!");
        contactForm.reset();
    })
    .catch(function (error) {
        console.error("EmailJS Error:", error);
        alert("Message send nahi hua. Please try again.");
    })
    .finally(function () {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message ↗";
    });
});


/* PREMIUM SMOOTH MOUSE GLOW */

const mouseGlow = document.querySelector(".mouse-glow");

if (
    mouseGlow &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let glowFrame = null;

    function animateGlow() {
        currentX += (mouseX - currentX) * 0.12;
        currentY += (mouseY - currentY) * 0.12;

        mouseGlow.style.left = `${currentX}px`;
        mouseGlow.style.top = `${currentY}px`;

        if (
            Math.abs(mouseX - currentX) > 0.5 ||
            Math.abs(mouseY - currentY) > 0.5
        ) {
            glowFrame = requestAnimationFrame(animateGlow);
        } else {
            glowFrame = null;
        }
    }

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!glowFrame) {
            glowFrame = requestAnimationFrame(animateGlow);
        }
    });
}

/* CLICK RIPPLE EFFECT */

document.addEventListener("click", (e) => {

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    const ripple = document.createElement("span");

    ripple.className = "cursor-ripple";

    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;

    document.body.appendChild(ripple);

    ripple.addEventListener("animationend", () => {
        ripple.remove();
    });
});

/* PREMIUM REPEATABLE SCROLL REVEAL */

(() => {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const selector = `
        .section-heading,
        .about-card,
        .skill-card,
        .project-card,
        .service-card,
        .contact-card,
        .pricing-card,
        .faq-item,
        .review-card,
        .review-form-card
    `;

    const elements = document.querySelectorAll(selector);

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

            } else {

                entry.target.classList.remove("is-visible");

            }

        });

    }, {
        threshold: 0.1
    });

    elements.forEach((element, index) => {

        element.classList.add("reveal");

        element.style.setProperty(
            "--reveal-delay",
            `${(index % 4) * 100}ms`
        );

        observer.observe(element);

    });

})();

/* PREMIUM DYNAMIC 3D TILT */

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    const tiltCards = document.querySelectorAll(
        ".about-card, .project-card, .service-card, .contact-card"
    );

    tiltCards.forEach(card => {

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();

            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 10;
            const rotateX = (0.5 - y) * 10;

            card.style.setProperty("--tilt-x", `${rotateY}deg`);
            card.style.setProperty("--tilt-y", `${rotateX}deg`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.removeProperty("--tilt-x");
            card.style.removeProperty("--tilt-y");
        });

    });
}

/* NAVBAR SCROLL EFFECT */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* ACTIVE NAVBAR LINK */

const navLinksItems = document.querySelectorAll(".navbar nav a");
const pageSections = document.querySelectorAll("section[id]");

const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute("id");

            navLinksItems.forEach(link => {
                link.classList.remove("active");
                
                if (link.getAttribute("href") === `#${currentId}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.3
});

pageSections.forEach(section => {
    activeObserver.observe(section);
});


/* PREMIUM FLOATING PARTICLES */

const particleContainer = document.getElementById("particles-container");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (particleContainer && !reduceMotion) {

    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        const size = Math.random() * 3 + 2;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.animationDuration =
            `${Math.random() * 8 + 6}s`;

        particle.style.animationDelay =
            `${Math.random() * 8}s`;

        particleContainer.appendChild(particle);
    }
}

/* PREMIUM FAQ ACCORDION */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        // Close other FAQ answers
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }
        });

        // Toggle clicked FAQ
        item.classList.toggle("active");
    });
});

/* HINDI - ENGLISH LANGUAGE SWITCHER */

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

const translations = {

    en: {
        texts: {
            '.navbar nav a[href="#home"]': 'Home',
            '.navbar nav a[href="#about"]': 'About',
            '.navbar nav a[href="#skills"]': 'Skills',
            '.navbar nav a[href="#projects"]': 'Projects',
            '.navbar nav a[href="#services"]': 'Services',
            '.nav-contact': 'Contact Me',

            '.hero-content .small-heading': 'WELCOME TO MY DIGITAL WORLD',
            '.hero-content h1': 'Hi, I\'m <span class="gradient-text">Chandan Kumar</span>',
            '.hero-content h2': 'Website Designer <span>&</span> Developer',
            '.hero-description': 'I create modern, creative and responsive websites that help businesses build their digital presence. Turning ideas into beautiful digital experiences.',
            '.hero-buttons .primary-btn': 'Explore My Work ↗',
            '.hero-buttons .secondary-btn': 'Let\'s Talk',

            '.hero-stats div:nth-child(1) h3': 'Creative',
            '.hero-stats div:nth-child(1) p': 'Design Approach',
            '.hero-stats div:nth-child(2) h3': 'Modern',
            '.hero-stats div:nth-child(2) p': 'Web Experiences',
            '.hero-stats div:nth-child(3) p': 'Learning Mindset',

            '#about .section-heading p': 'GET TO KNOW ME',
            '#about .section-heading h2': 'About <span class="gradient-text">Me</span>',
            '.about-card h3': 'I\'m Creative Website Designer & Developer',
            '.about-card p': 'I enjoy creating websites with modern designs and smooth user experiences. I use AI tools to help generate and improve code, experiment with ideas, and build creative web projects. I\'m continuously learning and improving my skills.',

            '#skills .section-heading p': 'WHAT I WORK WITH',
            '#skills .section-heading h2': 'My <span class="gradient-text">Skills</span>',
            '.skill-card:nth-child(1) p': 'Website Structure',
            '.skill-card:nth-child(2) p': 'Creative Styling',
            '.skill-card:nth-child(3) p': 'Website Interactions',
            '.skill-card:nth-child(4) p': 'AI-Assisted Coding',

            '#projects .section-heading p': 'MY RECENT WORK',
            '#projects .section-heading h2': 'Featured <span class="gradient-text">Projects</span>',
            '.project-card:nth-child(1) .project-image h3': 'BUSINESS WEBSITE',
            '.project-card:nth-child(1) .project-info h3': 'Business Website',
            '.project-card:nth-child(1) .project-info p': 'A modern website concept for a business.',
            '.project-card:nth-child(2) .project-image h3': 'CREATIVE PORTFOLIO',
            '.project-card:nth-child(2) .project-info h3': 'Creative Portfolio',
            '.project-card:nth-child(2) .project-info p': 'A stylish portfolio website concept.',
            '.project-card:nth-child(3) .project-image h3': 'RESTAURANT WEBSITE',
            '.project-card:nth-child(3) .project-info h3': 'Restaurant Website',
            '.project-card:nth-child(3) .project-info p': 'A digital presence concept for a restaurant.',

            '#services .section-heading p': 'HOW I CAN HELP',
            '#services .section-heading h2': 'My <span class="gradient-text">Services</span>',
            '.service-card:nth-child(1) h3': 'Website Development',
            '.service-card:nth-child(1) p': 'Modern and responsive websites for businesses and individuals.',
            '.service-card:nth-child(2) h3': 'Landing Page Design',
            '.service-card:nth-child(2) p': 'Creative landing pages to showcase products and services.',
            '.service-card:nth-child(3) h3': 'Responsive Design',
            '.service-card:nth-child(3) p': 'Websites designed to work across mobile, tablet and desktop.',

            '#faq .section-heading p': 'GOT QUESTIONS?',
            '#faq .section-heading h2': 'Frequently Asked <span class="gradient-text">Questions</span>',
            '#faq .faq-item:nth-child(1) .faq-answer p': 'I create modern, responsive and creative websites for businesses and individuals.',
            '#faq .faq-item:nth-child(2) .faq-answer p': 'Yes! My websites are designed to work on mobile phones, tablets and desktops.',
            '#faq .faq-item:nth-child(3) .faq-answer p': 'You can contact me through the contact form, WhatsApp or email available on this website.',
            '#faq .faq-item:nth-child(4) .faq-answer p': 'Yes! You can share your requirements and discuss the website you want to create.',
            '#faq .faq-item:nth-child(5) .faq-answer p': 'Yes! I focus on responsive layouts that adapt to different screen sizes.',

            '#contact .section-heading p': 'HAVE A PROJECT IN MIND?',
            '#contact .section-heading h2': 'Let\'s Work <span class="gradient-text">Together</span>',
            '.contact-card h3': 'Let\'s create something amazing!',
            '.contact-card > p': 'Have a website idea or project? Send me a message. I\'d be happy to hear about it.',
            '#name': 'Name',
            '#email': 'Email',
            '#message': 'Tell me about your project...',
            '#contactForm button': 'Send Message ↗',
            '.whatsapp-btn': 'Chat on WhatsApp',
                        // REVIEWS SECTION
            '#reviews .section-heading p': 'CLIENT FEEDBACK',
            '#reviews .section-heading h2': 'What People <span class="gradient-text">Say</span>',
            '.review-form-card h3': 'Share Your Experience',
            '.review-form-card > p': 'Worked with me? Share your honest feedback.',
            '#reviewName': 'Your name',
            '#reviewMessage': 'Write your review...',
            '#reviewForm button': 'Submit Review ↗',
            '#reviewsLoading': 'Loading reviews...',
            '#reviewRating option:nth-child(1)': 'Select rating',
            '#reviewRating option:nth-child(2)': '★★★★★ - Excellent',
            '#reviewRating option:nth-child(3)': '★★★★ - Very Good',
            '#reviewRating option:nth-child(4)': '★★★ - Good',
            '#reviewRating option:nth-child(5)': '★★ - Fair',
            '#reviewRating option:nth-child(6)': '★ - Poor',
            // PRICING SECTION
'#pricing .section-heading p': 'MY PRICING',
'#pricing .section-heading h2': 'Choose Your <span class="gradient-text">Plan</span>',

'.pricing-card:nth-child(1) h3': 'Landing Page',
'.pricing-card:nth-child(1) .pricing-desc': 'Perfect for startups and promotions.',

'.pricing-card:nth-child(2) h3': 'Portfolio Website',
'.pricing-card:nth-child(2) .pricing-desc': 'Showcase your work professionally.',

'.pricing-card:nth-child(3) h3': 'Business Website',
'.pricing-card:nth-child(3) .pricing-desc': 'Grow your business online.',

'.pricing-card:nth-child(4) h3': 'E-commerce Website',
'.pricing-card:nth-child(4) .pricing-desc': 'Start selling products online.',

'.pricing-badge': 'POPULAR',
'#pricing .pricing-card .btn': 'Get Started ↗',

'#pricing .pricing-card:nth-child(1) li:nth-child(1)': '✓ Single Page Website',
'#pricing .pricing-card:nth-child(1) li:nth-child(2)': '✓ Mobile Responsive',
'#pricing .pricing-card:nth-child(1) li:nth-child(3)': '✓ Contact Section',
'#pricing .pricing-card:nth-child(1) li:nth-child(4)': '✓ WhatsApp Button',

'#pricing .pricing-card:nth-child(2) li:nth-child(1)': '✓ Modern Portfolio Design',
'#pricing .pricing-card:nth-child(2) li:nth-child(2)': '✓ Projects & Skills Section',
'#pricing .pricing-card:nth-child(2) li:nth-child(3)': '✓ Mobile Responsive',
'#pricing .pricing-card:nth-child(2) li:nth-child(4)': '✓ Contact Form',

'#pricing .pricing-card:nth-child(3) li:nth-child(1)': '✓ Up to 5 Pages',
'#pricing .pricing-card:nth-child(3) li:nth-child(2)': '✓ Premium Design',
'#pricing .pricing-card:nth-child(3) li:nth-child(3)': '✓ Mobile Responsive',
'#pricing .pricing-card:nth-child(3) li:nth-child(4)': '✓ Contact Form',
'#pricing .pricing-card:nth-child(3) li:nth-child(5)': '✓ Basic SEO Setup',

'#pricing .pricing-card:nth-child(4) li:nth-child(1)': '✓ Product Listing',
'#pricing .pricing-card:nth-child(4) li:nth-child(2)': '✓ Shopping Cart',
'#pricing .pricing-card:nth-child(4) li:nth-child(3)': '✓ Payment Integration',
'#pricing .pricing-card:nth-child(4) li:nth-child(4)': '✓ Order System',

            'footer p:nth-of-type(1)': 'Designed & Built with Creativity ✦',
            'footer p:nth-of-type(2)': '© <span id="year"></span> Chandan Kumar. All Rights Reserved.'
        },

        questions: [
            'What services do you provide?',
            'Are your websites mobile friendly?',
            'How can I contact you?',
            'Can I request a custom website?',
            'Do you create responsive designs?'
        ]
    },

    hi: {
        texts: {
            '.navbar nav a[href="#home"]': 'होम',
            '.navbar nav a[href="#about"]': 'मेरे बारे में',
            '.navbar nav a[href="#skills"]': 'कौशल',
            '.navbar nav a[href="#projects"]': 'प्रोजेक्ट्स',
            '.navbar nav a[href="#services"]': 'सेवाएँ',
            '.nav-contact': 'संपर्क करें',

            '.hero-content .small-heading': 'मेरी डिजिटल दुनिया में आपका स्वागत है',
            '.hero-content h1': 'नमस्ते, मैं <span class="gradient-text">चंदन कुमार</span> हूँ',
            '.hero-content h2': 'वेबसाइट डिजाइनर <span>&</span> डेवलपर',
            '.hero-description': 'मैं आधुनिक, रचनात्मक और मोबाइल पर अच्छी तरह चलने वाली वेबसाइट बनाता हूँ, जो व्यवसायों को अपनी डिजिटल पहचान बनाने में मदद करती हैं। मैं विचारों को सुंदर डिजिटल अनुभवों में बदलता हूँ।',
            '.hero-buttons .primary-btn': 'मेरा काम देखें ↗',
            '.hero-buttons .secondary-btn': 'बात करें',

            '.hero-stats div:nth-child(1) h3': 'रचनात्मक',
            '.hero-stats div:nth-child(1) p': 'डिजाइन का तरीका',
            '.hero-stats div:nth-child(2) h3': 'आधुनिक',
            '.hero-stats div:nth-child(2) p': 'वेबसाइट अनुभव',
            '.hero-stats div:nth-child(3) p': 'सीखने का जुनून',

            '#about .section-heading p': 'मेरे बारे में जानें',
            '#about .section-heading h2': '<span class="gradient-text">मेरे</span> बारे में',
            '.about-card h3': 'मैं रचनात्मक वेबसाइट डिजाइनर और डेवलपर हूँ',
            '.about-card p': 'मुझे आधुनिक डिजाइन और आसान अनुभव वाली वेबसाइट बनाना पसंद है। मैं कोड बनाने और बेहतर करने, नए विचारों को आजमाने और रचनात्मक वेब प्रोजेक्ट बनाने के लिए AI टूल्स का उपयोग करता हूँ। मैं लगातार सीख रहा हूँ और अपने कौशल को बेहतर बना रहा हूँ।',

            '#skills .section-heading p': 'मैं किन तकनीकों पर काम करता हूँ',
            '#skills .section-heading h2': 'मेरे <span class="gradient-text">कौशल</span>',
            '.skill-card:nth-child(1) p': 'वेबसाइट की संरचना',
            '.skill-card:nth-child(2) p': 'रचनात्मक डिजाइन',
            '.skill-card:nth-child(3) p': 'वेबसाइट की गतिविधियाँ',
            '.skill-card:nth-child(4) p': 'AI की मदद से कोडिंग',

            '#projects .section-heading p': 'मेरा हाल का काम',
            '#projects .section-heading h2': 'खास <span class="gradient-text">प्रोजेक्ट्स</span>',
            '.project-card:nth-child(1) .project-image h3': 'बिजनेस वेबसाइट',
            '.project-card:nth-child(1) .project-info h3': 'बिजनेस वेबसाइट',
            '.project-card:nth-child(1) .project-info p': 'एक व्यवसाय के लिए आधुनिक वेबसाइट का नमूना।',
            '.project-card:nth-child(2) .project-image h3': 'क्रिएटिव पोर्टफोलियो',
            '.project-card:nth-child(2) .project-info h3': 'क्रिएटिव पोर्टफोलियो',
            '.project-card:nth-child(2) .project-info p': 'एक आकर्षक पोर्टफोलियो वेबसाइट का नमूना।',
            '.project-card:nth-child(3) .project-image h3': 'रेस्टोरेंट वेबसाइट',
            '.project-card:nth-child(3) .project-info h3': 'रेस्टोरेंट वेबसाइट',
            '.project-card:nth-child(3) .project-info p': 'एक रेस्टोरेंट के लिए डिजिटल वेबसाइट का नमूना।',

            '#services .section-heading p': 'मैं आपकी कैसे मदद कर सकता हूँ',
            '#services .section-heading h2': 'मेरी <span class="gradient-text">सेवाएँ</span>',
            '.service-card:nth-child(1) h3': 'वेबसाइट डेवलपमेंट',
            '.service-card:nth-child(1) p': 'व्यवसायों और व्यक्तियों के लिए आधुनिक और responsive वेबसाइट।',
            '.service-card:nth-child(2) h3': 'लैंडिंग पेज डिजाइन',
            '.service-card:nth-child(2) p': 'प्रोडक्ट और सेवाओं को दिखाने के लिए रचनात्मक लैंडिंग पेज।',
            '.service-card:nth-child(3) h3': 'रेस्पॉन्सिव डिजाइन',
            '.service-card:nth-child(3) p': 'मोबाइल, टैबलेट और कंप्यूटर पर चलने वाली वेबसाइट।',

            '#faq .section-heading p': 'क्या आपके मन में सवाल हैं?',
            '#faq .section-heading h2': 'अक्सर पूछे जाने वाले <span class="gradient-text">सवाल</span>',
            '#faq .faq-item:nth-child(1) .faq-answer p': 'मैं व्यवसायों और व्यक्तियों के लिए आधुनिक, रचनात्मक और responsive वेबसाइट बनाता हूँ।',
            '#faq .faq-item:nth-child(2) .faq-answer p': 'हाँ! मेरी वेबसाइट मोबाइल फोन, टैबलेट और कंप्यूटर पर अच्छी तरह काम करने के लिए बनाई जाती हैं।',
            '#faq .faq-item:nth-child(3) .faq-answer p': 'आप इस वेबसाइट पर दिए गए Contact Form, WhatsApp या Email के जरिए मुझसे संपर्क कर सकते हैं।',
            '#faq .faq-item:nth-child(4) .faq-answer p': 'हाँ! आप अपनी जरूरत बता सकते हैं और अपनी पसंद की वेबसाइट के बारे में चर्चा कर सकते हैं।',
            '#faq .faq-item:nth-child(5) .faq-answer p': 'हाँ! मैं ऐसे डिजाइन बनाता हूँ जो अलग-अलग स्क्रीन के आकार के अनुसार अपने आप ढल जाते हैं।',

            '#contact .section-heading p': 'क्या आपके पास कोई प्रोजेक्ट है?',
            '#contact .section-heading h2': 'आइए <span class="gradient-text">साथ काम करें</span>',
            '.contact-card h3': 'आइए कुछ शानदार बनाते हैं!',
            '.contact-card > p': 'क्या आपके पास वेबसाइट का कोई विचार या प्रोजेक्ट है? मुझे संदेश भेजें। मुझे आपके बारे में जानकर खुशी होगी।',
            '#name': 'आपका नाम',
            '#email': 'आपका ईमेल',
            '#message': 'अपने प्रोजेक्ट के बारे में बताएं...',
            '#contactForm button': 'संदेश भेजें ↗',
            '.whatsapp-btn': 'WhatsApp पर बात करें',
            // REVIEWS SECTION
'#reviews .section-heading p': 'ग्राहकों की राय',
'#reviews .section-heading h2': 'लोगों की <span class="gradient-text">राय</span>',
'.review-form-card h3': 'अपना अनुभव साझा करें',
'.review-form-card > p': 'मेरे साथ काम किया है? अपना ईमानदार अनुभव बताएँ।',
'#reviewName': 'आपका नाम',
'#reviewMessage': 'अपनी समीक्षा लिखें...',
'#reviewForm button': 'रिव्यू भेजें ↗',
'#reviewsLoading': 'रिव्यू लोड हो रहे हैं...',
'#reviewRating option:nth-child(1)': 'रेटिंग चुनें',
'#reviewRating option:nth-child(2)': '★★★★★ - शानदार',
'#reviewRating option:nth-child(3)': '★★★★ - बहुत अच्छा',
'#reviewRating option:nth-child(4)': '★★★ - अच्छा',
'#reviewRating option:nth-child(5)': '★★ - ठीक है',
'#reviewRating option:nth-child(6)': '★ - खराब',
// PRICING SECTION
'#pricing .section-heading p': 'मेरी कीमतें',
'#pricing .section-heading h2': 'अपना <span class="gradient-text">प्लान चुनें</span>',

'.pricing-card:nth-child(1) h3': 'लैंडिंग पेज',
'.pricing-card:nth-child(1) .pricing-desc': 'स्टार्टअप और प्रमोशन के लिए बेहतरीन।',

'.pricing-card:nth-child(2) h3': 'पोर्टफोलियो वेबसाइट',
'.pricing-card:nth-child(2) .pricing-desc': 'अपने काम को शानदार तरीके से दिखाएँ।',

'.pricing-card:nth-child(3) h3': 'बिजनेस वेबसाइट',
'.pricing-card:nth-child(3) .pricing-desc': 'अपने बिजनेस को ऑनलाइन बढ़ाएँ।',

'.pricing-card:nth-child(4) h3': 'ई-कॉमर्स वेबसाइट',
'.pricing-card:nth-child(4) .pricing-desc': 'ऑनलाइन प्रोडक्ट बेचना शुरू करें।',

'.pricing-badge': 'लोकप्रिय',
'#pricing .pricing-card .btn': 'शुरू करें ↗',

'#pricing .pricing-card:nth-child(1) li:nth-child(1)': '✓ एक पेज की वेबसाइट',
'#pricing .pricing-card:nth-child(1) li:nth-child(2)': '✓ मोबाइल फ्रेंडली',
'#pricing .pricing-card:nth-child(1) li:nth-child(3)': '✓ कॉन्टैक्ट सेक्शन',
'#pricing .pricing-card:nth-child(1) li:nth-child(4)': '✓ WhatsApp बटन',

'#pricing .pricing-card:nth-child(2) li:nth-child(1)': '✓ आधुनिक पोर्टफोलियो डिज़ाइन',
'#pricing .pricing-card:nth-child(2) li:nth-child(2)': '✓ प्रोजेक्ट और स्किल्स',
'#pricing .pricing-card:nth-child(2) li:nth-child(3)': '✓ मोबाइल फ्रेंडली',
'#pricing .pricing-card:nth-child(2) li:nth-child(4)': '✓ कॉन्टैक्ट फॉर्म',

'#pricing .pricing-card:nth-child(3) li:nth-child(1)': '✓ अधिकतम 5 पेज',
'#pricing .pricing-card:nth-child(3) li:nth-child(2)': '✓ प्रीमियम डिज़ाइन',
'#pricing .pricing-card:nth-child(3) li:nth-child(3)': '✓ मोबाइल फ्रेंडली',
'#pricing .pricing-card:nth-child(3) li:nth-child(4)': '✓ कॉन्टैक्ट फॉर्म',
'#pricing .pricing-card:nth-child(3) li:nth-child(5)': '✓ बेसिक SEO सेटअप',

'#pricing .pricing-card:nth-child(4) li:nth-child(1)': '✓ प्रोडक्ट लिस्टिंग',
'#pricing .pricing-card:nth-child(4) li:nth-child(2)': '✓ शॉपिंग कार्ट',
'#pricing .pricing-card:nth-child(4) li:nth-child(3)': '✓ पेमेंट इंटीग्रेशन',
'#pricing .pricing-card:nth-child(4) li:nth-child(4)': '✓ ऑर्डर सिस्टम',

            'footer p:nth-of-type(1)': 'रचनात्मकता के साथ डिजाइन और निर्माण ✦',
            'footer p:nth-of-type(2)': '© <span id="year"></span> चंदन कुमार। सर्वाधिकार सुरक्षित।'
        },

        questions: [
            'आप कौन-कौन सी सेवाएँ देते हैं?',
            'क्या आपकी वेबसाइट मोबाइल पर चलती हैं?',
            'मैं आपसे कैसे संपर्क कर सकता हूँ?',
            'क्या मैं अपनी पसंद की वेबसाइट बनवा सकता हूँ?',
            'क्या आप responsive डिजाइन बनाते हैं?'
        ]
    }
};

function applyLanguage(language) {

    const selectedLanguage = translations[language];

    Object.entries(selectedLanguage.texts).forEach(([selector, text]) => {

        const element = document.querySelector(selector);

        if (!element) return;

        if (element.tagName === "INPUT" ||
            element.tagName === "TEXTAREA") {
            element.placeholder = text;
        } else {
            element.innerHTML = text;
        }
    });
    document.dispatchEvent(new CustomEvent("languageChanged", {
    detail: { language }
    }));

        // Update copyright year after language change
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Translate FAQ questions without removing the plus icon
    document.querySelectorAll(".faq-question").forEach((button, index) => {
        const textNode = Array.from(button.childNodes)
            .find(node => node.nodeType === Node.TEXT_NODE);

        if (textNode) {
            textNode.textContent = selectedLanguage.questions[index];
        }
    });

    currentLanguage = language;

    languageToggle.textContent =
        language === "en" ? "हिंदी" : "English";

    document.documentElement.lang = language;
}

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const nextLanguage = currentLanguage === "en" ? "hi" : "en";
        applyLanguage(nextLanguage);
    });

    applyLanguage("en");
}
// ==============================
// REPEATABLE HERO TEXT ANIMATION
// ==============================

const heroSection = document.getElementById("home");
const heroContent = document.querySelector(".hero-content");

const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            heroContent.classList.add("hero-animate");
        } else {
            heroContent.classList.remove("hero-animate");
        }
    });
}, {
    threshold: 0.2
});

heroObserver.observe(heroSection);
