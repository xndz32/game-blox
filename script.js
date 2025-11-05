// Seleciona todos os botões de resgatar
const buttons = document.querySelectorAll('.buy-btn');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    alert("Você será redirecionado para o servidor para resgatar seu Brainrot!");
  });
});

// Efeito hover nos cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = "scale(1.05)";
    card.style.boxShadow = "0 8px 30px rgba(255,107,107,0.3)";
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = "scale(1)";
    card.style.boxShadow = "none";
  });
});