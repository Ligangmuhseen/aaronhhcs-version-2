document.addEventListener("DOMContentLoaded", function () {
  // Animate the entire header to fade in from the top

  // Animate the header top elements sequentially
  gsap.from(".header-top-left li", {
    duration: 0.8,
    x: -20,
    opacity: 0,
    stagger: 0.2,
    delay: 0.3,
    ease: "back.out",
  });

  // Animate social icons more reliably
  gsap.from(".header-top-social a", {
    duration: 0.8,
    y: 10,
    opacity: 0,

    delay: 0.3,
    ease: "power2.out",
    onComplete: function () {
      gsap.set(".header-top-social a", { clearProps: "all" });
    },
  });

  // Animate the logo
  gsap.from(".navbar-brand img", {
    duration: 0.8,
    scale: 0.9,
    delay: 0.4,
    ease: "back.in(1.7)",
  });

  // Animate the navigation links
  gsap.from(".navbar-nav .nav-item", {
    duration: 0.6,
    y: -20,
    opacity: 0,
    stagger: 0.1,
    delay: 0.6,
    ease: "circ.out",
  });

  // Animate the mobile menu button (hamburger)
  gsap.from(".mobile-menu-right .navbar-toggler span", {
    duration: 0.5,
    scale: 0,
    opacity: 0,
    stagger: 0.1,
    delay: 1,
    ease: "back.out",
  });

  // FEATURES SECTION

  // Animate each feature item on scroll with delayed entrance
  gsap.registerPlugin(ScrollTrigger);

  const items = gsap.utils.toArray(".feature-item");

  items.forEach((item, i) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: "top 85%",
        toggleActions: "play reverse play reverse",
      },
    });

    tl.fromTo(
      item,
      {
        opacity: 0,
        scale: 0.85,
        rotateY: 60,
        y: -40,
      },
      {
        opacity: 1,
        scale: 1,
        rotateY: 0,
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: i * 0.15, // 👈 this now works correctly
      }
    );
  });

  // ABOUT SECTION

  // Flip animation for images
  gsap.from(".about-img .img-1", {
    scrollTrigger: {
      trigger: ".about-img",
      start: "top 85%",
      toggleActions: "play reverse play reverse", // <--- Add this
    },
    opacity: 0,
    rotateY: 90,
    duration: 1,
    ease: "power3.out",
  });

  gsap.from(".about-img .img-2", {
    scrollTrigger: {
      trigger: ".about-img",
      start: "top 85%",
      toggleActions: "play reverse play reverse", // <--- Add this
    },
    opacity: 0,
    rotateX: 90,
    duration: 1,
    delay: 0.2,
    ease: "power3.out",
  });

  gsap.from(".about-img .img-3", {
    scrollTrigger: {
      trigger: ".about-img",
      start: "top 85%",
      toggleActions: "play reverse play reverse", // <--- Add this
    },
    opacity: 0,
    rotateY: -90,
    duration: 1,
    delay: 0.4,
    ease: "power3.out",
  });

  // Slide in heading from right
  gsap.from(".about-right .site-heading", {
    scrollTrigger: {
      trigger: ".about-right .site-heading",
      start: "top 90%",
      toggleActions: "play reverse play reverse", // <--- Add this
    },
    opacity: 0,
    x: 200,
    duration: 1,
    ease: "power3.out",
  });

  // Fade in the text content after heading
  gsap.from(".about-text", {
    scrollTrigger: {
      trigger: ".about-text",
      start: "top 95%",
      toggleActions: "play reverse play reverse", // <--- Add this
    },
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.2,
    ease: "power2.out",
  });

  // Stagger animation for about items
  gsap.from(".about-item", {
    scrollTrigger: {
      trigger: ".about-content",
      start: "top 95%",
      toggleActions: "play reverse play reverse", // <--- Add this
    },
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
  });

  // Pop-in animation for "30+ Years Of Experience"
  // Pop-in effect
  gsap.from(".about-experience", {
    scrollTrigger: {
      trigger: ".about-experience",
      start: "top 90%",
    },
    scale: 0,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    ease: "back.out(1.7)",
    onComplete: function () {
      // Start glow loop after pop-in completes
      gsap.to(".about-experience", {
        boxShadow: "0 0 25px rgba(39, 58, 41, 0.6)",
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    },
  });

  // SERVICES SECTION

  // Animate service section heading
  gsap.from(".service-area2 .site-heading", {
    scrollTrigger: {
      trigger: ".service-area2 .site-heading",
      start: "top 85%",
      toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: -50,
    duration: 1,
    ease: "power2.out",
  });

  // Animate each service item with staggered delay
  gsap.utils.toArray(".service-item").forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 85%",
        toggleActions: "play reverse play reverse",
      },
      opacity: 0,
      y: 60,
      duration: 1,
      delay: i * 0.15, // Stagger effect based on order
      ease: "power2.out",
    });
  });

  // TESTIMONIALS SECTION

  // 1️⃣ Slide-in left for the left column
  gsap.from(".testimonial-area .col-lg-4", {
    scrollTrigger: {
      trigger: ".testimonial-area .col-lg-4",
      start: "top 85%",
      toggleActions: "play reverse play reverse",
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // 2️⃣ Animate testimonial items individually (fade + pop effect)
  gsap.utils.toArray(".testimonial-item").forEach((item, i) => {
    gsap.fromTo(
      item,
      {
        opacity: 0,
        scale: 0.85,
      },
      {
        scrollTrigger: {
          trigger: item,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
        opacity: 1,
        scale: 1,
        delay: i * 0.1,
        duration: 0.8,
        ease: "power2.out",
      }
    );
  });
});


//CTA SECTION

// 1️⃣ Animate the whole CTA content in from the bottom
gsap.from(".cta-content", {
  scrollTrigger: {
    trigger: ".cta-area",
    start: "top 85%",
    toggleActions: "play none none reverse",
  },
  y: 60,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});



// 3️⃣ Glowing loop effect for CTA button
gsap.to(".cta-content .theme-btn", {
  boxShadow: "0 0 20px rgba(39, 58, 41, 0.6)",
  repeat: -1,
  yoyo: true,
  duration: 1.5,
  ease: "power1.inOut"
});


// CONTACT SECTION
// 2️⃣ Contact Header (form title + paragraph)
gsap.from(".contact-form-header h2", {
  scrollTrigger: {
    trigger: ".contact-form-header h2",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  scale: 0.8,
  opacity: 0,
  duration: 1,
  ease: "back.out(1.7)"
});

gsap.from(".contact-form-header p", {
  scrollTrigger: {
    trigger: ".contact-form-header h2",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  opacity: 0,
  y: 20,
  delay: 0.2,
  duration: 0.8,
  ease: "power2.out"
});

// 3️⃣ Form Inputs and Textarea
gsap.from(".contact-form .form-group", {
  scrollTrigger: {
    trigger: ".contact-form",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  opacity: 0,
  y: 40,
  duration: 0.8,
  ease: "power2.out",
  stagger: 0.2
});

// 4️⃣ Submit Button
gsap.from(".contact-form button", {
  scrollTrigger: {
    trigger: ".contact-form",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  opacity: 0,
  scale: 0.95,
  duration: 0.8,
  delay: 0.5,
  ease: "back.out(1.5)"
});

// 5️⃣ Contact Image (Right Side)
gsap.from(".contact-img img", {
  scrollTrigger: {
    trigger: ".contact-img",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  x: 80,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});



// FAQS ANIMATION GASP
// FAQ Content - Slide from far left
gsap.from(".faq-content", {
  scrollTrigger: {
    trigger: ".faq-content",
    start: "top 85%",
    toggleActions: "play none none reverse",
  },
  x: -350,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});


// SERVICE DETAIL PAGE


// Animate the sidebar sliding in from the left
gsap.from(".service-sidebar", {
  scrollTrigger: {
    trigger: ".service-sidebar",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  x: -150,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

// Animate the main service content sliding in from the right
gsap.from(".service-details", {
  scrollTrigger: {
    trigger: ".service-details",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  x: 150,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

// Animate the service title and paragraph
gsap.from(".service-details h3", {
  scrollTrigger: {
    trigger: ".service-details h3",
    start: "top 95%",
  },
  y: 30,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out"
});

gsap.from(".service-details p", {
  scrollTrigger: {
    trigger: ".service-details p",
    start: "top 95%",
  },
  y: 30,
  opacity: 0,
  duration: 0.8,
  delay: 0.2,
  ease: "power2.out"
});

// Animate bullet list items one by one
gsap.from(".service-details .list li", {
  scrollTrigger: {
    trigger: ".service-details .list",
    start: "top 95%",
  },
  y: 20,
  opacity: 0,
  duration: 0.6,
  ease: "power1.out",
  stagger: 0.1
});



// BREADCRUMB ANIMATION
// Animate the whole breadcrumb background section
gsap.from(".site-breadcrumb", {
  scrollTrigger: {
    trigger: ".site-breadcrumb",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  y: -100,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

// Animate the breadcrumb title (pop-in)
gsap.from(".breadcrumb-title", {
  scrollTrigger: {
    trigger: ".breadcrumb-title",
    start: "top 95%",
  },
  scale: 0.8,
  opacity: 0,
  duration: 1,
  ease: "back.out(1.7)"
});

// Animate breadcrumb links with staggered slide
gsap.from(".breadcrumb-menu li", {
  scrollTrigger: {
    trigger: ".breadcrumb-menu",
    start: "top 95%",
  },
  y: 20,
  opacity: 0,
  duration: 0.6,
  ease: "power2.out",
  stagger: 0.15
});



// Animate each .event-item with stagger and fadeInUp effect
gsap.utils.toArray(".event-item").forEach((item, index) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power3.out",
    delay: index * 0.1
  });
});