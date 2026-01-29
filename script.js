/* =========================
   MENU RESPONSIVO
========================= */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Fecha menu ao clicar em um link (mobile)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


/* =========================
   CALCULADORA DE SERVIÇOS
========================= */
let selectedServices = [];
let total = 0;

function selectService(card, name, price) {
  const index = selectedServices.findIndex(item => item.name === name);

  if (index > -1) {
    // Remove serviço
    selectedServices.splice(index, 1);
    total -= price;
    card.classList.remove("selected");
  } else {
    // Adiciona serviço
    selectedServices.push({ name, price });
    total += price;
    card.classList.add("selected");
  }

  updateBudget();
}

function updateBudget() {
  document.getElementById("count").innerText = selectedServices.length;
  document.getElementById("total-price").innerText =
    `R$ ${total.toFixed(2).replace(".", ",")}`;
}


/* =========================
   CHECKOUT WHATSAPP
========================= */
function checkout() {
  if (selectedServices.length === 0) {
    alert("Por favor, selecione pelo menos um serviço.");
    return;
  }

  let message = "Olá! Gostaria de agendar os seguintes serviços:%0A%0A";

  selectedServices.forEach(service => {
    message += `• ${service.name} - R$ ${service.price},00%0A`;
  });

  message += `%0ATotal: R$ ${total.toFixed(2).replace(".", ",")}%0A`;
  message += "%0A_Aguardando confirmação. Obrigado!_";

  const phone = "5511999999999"; // 🔴 TROQUE PARA O NÚMERO DO BARBEIRO
  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, "_blank");
}


/* =========================
   EFEITO NAVBAR AO SCROLL
========================= */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
