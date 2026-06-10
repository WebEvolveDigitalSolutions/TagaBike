const whatsappNumber = "573153827299";

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const whatsappButtons = document.querySelectorAll(".btn-whatsapp");
const backToTop = document.getElementById("backToTop");
const revealElements = document.querySelectorAll(".reveal");

/* Menú hamburguesa */
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

/* Cerrar menú al tocar un enlace */
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

/* Botones de WhatsApp personalizados */
whatsappButtons.forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();

    const product = button.getAttribute("data-product");
    const customMessage = button.getAttribute("data-msg");

    let message = "";

    if (product) {
      message = `Hola TAGABIKE, estoy interesado en el producto: ${product}. ¿Está disponible?`;
    } else {
      message = customMessage || "Hola TAGABIKE, quiero recibir más información sobre repuestos de bicicleta.";
    }

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
});

/* Animaciones al hacer scroll */
function revealOnScroll() {
  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 80) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* Botón volver arriba */
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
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

/* Menú activo según sección */
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});