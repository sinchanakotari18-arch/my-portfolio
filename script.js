document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================
       1. DYNAMIC NAVIGATION HIGHLIGHTING
       ========================================== */
    const sections = document.querySelectorAll("section, header");
    const navLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Evaluates section position against current window scroll metrics
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute("id") || "Home"; 
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}` || 
               (currentSectionId === "Home" && link.getAttribute("href") === "#Home")) {
                link.classList.add("active");
            }
        });
    });

    /* ==========================================
       2. INTERACTIVE PROJECT FILTER SYSTEM
       ========================================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Adjust Active Toggle States
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const selectedFilter = button.textContent.trim().toLowerCase();

            // Evaluate Match Criteria Across Data Tags
            projectCards.forEach(card => {
                const tags = card.querySelectorAll(".tech-tags span");
                let hasMatch = false;

                tags.forEach(tag => {
                    if (tag.textContent.trim().toLowerCase() === selectedFilter) {
                        hasMatch = true;
                    }
                });

                if (selectedFilter === "all" || hasMatch) {
                    card.style.display = "block";
                    // Brief delay to cleanly trigger any CSS entry transitions if needed
                    setTimeout(() => card.style.opacity = "1", 10);
                } else {
                    card.style.opacity = "0";
                    card.style.display = "none";
                }
            });
        });
    });

    /* ==========================================
       3. CONTACT FORM SUBMISSION HANDLER
       ========================================== */
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Prevents default submission reloading page

            // Data extraction ready to integrate with EmailJS, Formspree, or local servers
            const formData = {
                name: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                message: contactForm.querySelector('textarea').value
            };

            // Display success status to portfolio viewer
            alert(`Thank you, ${formData.name}! Your message has been safely intercepted. (Form backend hook placeholder execution complete).`);
            
            contactForm.reset();
        });
    }
});