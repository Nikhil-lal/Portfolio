document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // 1. Mobile Navigation Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Change icon for better UX
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times'); // 'X' icon
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars'); // Hamburger icon
        }
    });

    // 2. Simple Scroll Spy (Optional: for better visual feedback)
    const sections = document.querySelectorAll('section[id]');
    const navA = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all links
                navA.forEach(a => a.classList.remove('active'));
                
                // Add active class to the link matching the current section ID
                const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the section is visible

    sections.forEach(section => {
        observer.observe(section);
    });
    
    // 3. CTA Form Submission Mockup
    const ctaForm = document.querySelector('.cta-form');
    ctaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = ctaForm.querySelector('input[type="email"]');
        
        // This is a production-level placeholder: in a real app, this would send data to a backend API.
        console.log(`Email submitted: ${emailInput.value}. In a real application, this would send to a server.`);
        
        // Provide simple user feedback
        alert(`Thank you for your interest! We will contact you at ${emailInput.value}. (Check the console for mock submission log)`);
        
        emailInput.value = ''; // Clear the input
    });
});