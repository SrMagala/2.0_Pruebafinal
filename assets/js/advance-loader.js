
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded - Concept Art by Diego Navarro');
    
    const images = document.querySelectorAll('.portfolio-image');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
});