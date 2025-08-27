// ================================
// Prática Integrada — script.js (final COMENTADO)
// Explica o propósito de cada parte sem alterar o comportamento atual.
// ================================

// 1) Seleção de elementos usados na página -------------------------------
// Pega o formulário e seus campos para aplicar validação e ler valores
const form = document.getElementById('form-contato');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const mensagem = document.getElementById('mensagem');
// Span que mostra a contagem "0/200" do textarea
const contador = document.getElementById('contador');

// 2) Validação simples de formulário -------------------------------------
// Intercepta o envio do formulário
form?.addEventListener('submit', (event) => {
  event.preventDefault(); // Impede o recarregamento da página no submit

  // Verifica se Nome e Email não estão vazios (trim remove espaços nas bordas)
  if (!nome.value.trim() || !email.value.trim()) {
    alert('Por favor, preencha Nome e Email.');
    return; // Cancela o envio
  }

  // Validação de formato de email (simples): algo@algo.dominio
  // ^[^\s@]+  => um ou mais caracteres que não são espaço nem @ no início
  // @         => símbolo obrigatório
  // [^\s@]+  => domínio antes do ponto
  // \.       => ponto do domínio (usamos \\ para escapar na string)
  // [^\s@]+$ => sufixo do domínio até o fim (ex: com, br, org)
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email.value.trim())) {
    alert('Por favor, insira um email válido (ex: usuario@gmail.com).');
    email.focus(); // Leva o cursor para o campo com problema
    return; // Cancela o envio
  }

  // Se tudo ok, apenas simulamos o envio com um alerta e limpamos o formulário
  alert('Mensagem enviada com sucesso!');
  form.reset(); // Limpa todos os campos do form
  if (contador) contador.textContent = '0/200'; // Zera o contador do textarea
});

// 3) Modo Claro/Escuro ----------------------------------------------------
// Botão que alterna a classe .dark-mode no <body>
const btnDark = document.getElementById('btn-darkmode');
btnDark?.addEventListener('click', () => {
  // toggle adiciona/remove a classe e retorna true (se adicionou) ou false (se removeu)
  const isDark = document.body.classList.toggle('dark-mode');
  // Acessibilidade: reflete o estado pressionado para leitores de tela
  btnDark.setAttribute('aria-pressed', String(isDark));
  // Feedback visual: muda o texto do botão conforme o tema ativo
  btnDark.textContent = isDark ? 'Modo Claro' : 'Modo Escuro';
});

// 4) Contador de caracteres do textarea ----------------------------------
// Atualiza o "X/200" conforme o usuário digita no campo de mensagem
mensagem?.addEventListener('input', () => {
  const len = mensagem.value.length; // tamanho atual do texto
  if (contador) contador.textContent = `${len}/200`;
});

// 5) Menu Mobile (desafio) ------------------------------------------------
// Alterna a visibilidade do menu (nav) em telas pequenas
const btnMenu = document.getElementById('btn-menu');
const nav = document.getElementById('menu-principal');
btnMenu?.addEventListener('click', () => {
  // Alterna a classe .active para mostrar/ocultar o menu conforme o CSS
  const active = nav.classList.toggle('active');
  // Acessibilidade: reflete se o menu está expandido no atributo aria-expanded
  btnMenu.setAttribute('aria-expanded', String(active));
});
