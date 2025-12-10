// DeCode Project - Frame Navigation

document.addEventListener('DOMContentLoaded', function() {
    const frameViewer = document.getElementById('frame-viewer');
    const navButtons = document.querySelectorAll('.nav-button');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Load the frame
            const frameSrc = this.getAttribute('data-frame');
            frameViewer.src = frameSrc;
        });
    });
});
