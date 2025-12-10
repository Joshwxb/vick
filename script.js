document.addEventListener('DOMContentLoaded', () => {

    // --- Hamburger Menu Toggle Functionality ---
    const hamburger = document.getElementById('hamburger-icon');
    const navLinks = document.getElementById('nav-links-menu');
    const navLinksItems = document.querySelectorAll('#nav-links-menu li');
    
    // Function to toggle menu state
    const navToggle = () => {
        // Toggle Nav
        navLinks.classList.toggle('nav-active');

        // Toggle Icon (Bars <-> X)
        const icon = hamburger.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
        
        // Animate Links In
        navLinksItems.forEach((link, index) => {
            if (navLinks.classList.contains('nav-active')) {
                // Animate in (staggered effect)
                link.style.transition = `opacity 0.5s ease-in ${index * 0.1}s`;
                link.style.opacity = '1';
            } else {
                // Animate out
                link.style.transition = `opacity 0.3s ease`;
                link.style.opacity = '0';
            }
        });
    };

    // Event Listener for the Hamburger
    hamburger.addEventListener('click', navToggle);


    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close menu after clicking a link on mobile
                if (window.innerWidth <= 768 && navLinks.classList.contains('nav-active')) {
                     navToggle();
                }
            }
        });
    });

    // --- "Buy Now" Modal Functionality ---
    const modal = document.getElementById('car-modal');
    const closeButton = document.querySelector('.close-button');
    const carNameDisplay = document.getElementById('modal-car-name');
    const carDetailsDisplay = document.getElementById('modal-car-details');
    const finalBuyLink = document.querySelector('.final-buy-link');
    
    // The base WhatsApp number (replace with your actual number)
    const whatsappNumber = "1234567890"; 

    // Open Modal when Buy Now is clicked
    document.querySelectorAll('.buy-button').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.car-card');
            const carName = card.getAttribute('data-car-name');
            const carDetails = card.getAttribute('data-car-details');
            const carPrice = card.querySelector('.price').textContent; // Get the price
            
            // Generate a pre-filled WhatsApp message
            const whatsappMessage = `Hello VICK AUTO, I am interested in purchasing the ${carName}. It is listed for ${carPrice}. Can you provide more details?`;
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // Populate Modal
            carNameDisplay.textContent = carName;
            carDetailsDisplay.textContent = carDetails;
            
            // Set the Whatsapp link
            finalBuyLink.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            finalBuyLink.target = '_blank'; // Open in a new tab

            modal.style.display = 'block';
        });
    });

    // Close Modal when (x) is clicked
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close Modal when clicking anywhere outside of it
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // --- Simple Form Submission Handling (for Contact) ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you shortly.');
            // In a real application, you would use 'fetch' here to send data to a server.
            this.reset(); // Clear the form
        });
    }

});