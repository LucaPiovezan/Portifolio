const toggleBtn = document.getElementById("toggle-mode");
  const body = document.body;

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      toggleBtn.textContent = "☀️ Modo Claro";
    } else {
      toggleBtn.textContent = "🌙 Modo Escuro";
    }
  });

  const arrow = document.querySelector('.scroll-down');
let direction = 1; 
let position = 0;

function animateArrow() {
  position += direction * 1; 
  if (position > 20) direction = -1; 
  if (position < 0) direction = 1;  
  arrow.style.transform = `translateX(-50%) translateY(${-position}px)`;
  requestAnimationFrame(animateArrow);
}
 
  const texto = document.getElementById('tipo-texto');
const palavras = ["Desenvolvedor Junior", "Desenvolvedor Web", "Programador Front-end", "Designer Digital"];
let i = 0;
let j = 0;
let deletando = false;

function digitar() {
  const palavra = palavras[i];

  if (!deletando && j <= palavra.length) {
    texto.textContent = palavra.substring(0, j);
    j++;
    setTimeout(digitar, 150);
  } else if (deletando && j >= 0) {
    texto.textContent = palavra.substring(0, j);
    j--;
    setTimeout(digitar, 50);
  } else {
    deletando = !deletando;
    if (!deletando) i = (i + 1) % palavras.length;
    setTimeout(digitar, 1000);
  }
}

document.querySelector('.c').addEventListener('click', () => {
  document.getElementById('modal-c').style.display = 'flex';
});
document.querySelector('.davinci').addEventListener('click', () => {
  document.getElementById('modal-davinci').style.display = 'flex';
});
document.querySelector('.excel').addEventListener('click', () => {
  document.getElementById('modal-excel').style.display = 'flex';
});


document.querySelectorAll('.close').forEach(btn => {
  btn.addEventListener('click', e => {
    const modalId = e.target.getAttribute('data-close');
    document.getElementById(modalId).style.display = 'none';
  });
});


window.addEventListener('click', e => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});

  const btnTopo = document.getElementById("btnTopo");

  window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      btnTopo.style.display = "block";
    } else {
      btnTopo.style.display = "none";
    }
  };

  btnTopo.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
const telefoneInput = document.getElementById('telefone');

telefoneInput.addEventListener('input', () => {
  let valor = telefoneInput.value;

 
  valor = valor.replace(/\D/g, '');

  
  if (valor.length > 0) valor = '(' + valor;
  if (valor.length > 3) valor = valor.slice(0, 3) + ') ' + valor.slice(3);
  if (valor.length > 10) valor = valor.slice(0, 10) + '-' + valor.slice(10, 14);

  telefoneInput.value = valor;
});







digitar();
animateArrow();
