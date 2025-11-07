// Script para el menú móvil
document.getElementById('mobileMenuToggle').addEventListener('click', function() {
    document.querySelector('.sidebar').classList.add('active');
});

document.getElementById('menuToggle').addEventListener('click', function() {
    document.querySelector('.sidebar').classList.remove('active');
});

// Smooth scroll para los enlaces del sidebar
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        

        if (targetId === '#') {
            e.preventDefault();
            

            if (window.innerWidth <= 575) {
                document.querySelector('.sidebar').classList.remove('active');
            }
            

            setTimeout(() => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }, window.innerWidth <= 575 ? 300 : 0);
            return;
        }
        

        if (targetId.startsWith('#')) {
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {

                if (window.innerWidth <= 575) {
                    document.querySelector('.sidebar').classList.remove('active');
                }
                

                setTimeout(() => {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, window.innerWidth <= 575 ? 300 : 0);
            }
        }
    });
});

// Seleccionar todos los enlaces del sidebar
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e){
        // Evita que el enlace salte automáticamente (opcional)
        e.preventDefault();

        // Quita la clase active de todos los enlaces
        navLinks.forEach(link => link.classList.remove('active'));

        // Añade la clase active al enlace clickeado
        this.classList.add('active');

        // Si quieres que haga scroll hacia la sección
        const target = this.getAttribute('href');
        if(target.startsWith("#")){
            document.querySelector(target).scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Cambio de paginas

  const galleryItems = document.querySelectorAll('#gallery .gallery-item');
  const itemsPerPage = 12;
  let currentPage = 1;
  const totalPages = Math.ceil(galleryItems.length / itemsPerPage);

  function showPage(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    galleryItems.forEach((item, index) => {
      item.style.display = (index >= start && index < end) ? 'block' : 'none';
    });

    document.getElementById('page-info').textContent = `${page} / ${totalPages}`;

    document.getElementById('prev').disabled = (page === 1);
    document.getElementById('next').disabled = (page === totalPages);
  }

  document.getElementById('prev').addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      showPage(currentPage);
    }
  });

  document.getElementById('next').addEventListener('click', () => {
    if (currentPage < totalPages) {
      currentPage++;
      showPage(currentPage);
    }
  });

  showPage(currentPage);