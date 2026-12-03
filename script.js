
const WHATSAPP = "5511999999999";

// ABRIR WHATSAPP
function enviarWhatsApp(mensagem) {
  if (WHATSAPP === "5511999999999") {
    alert("Configure o número de WhatsApp no início do arquivo script.js.");
    return;
  }

  const link = "https://wa.me/" + WHATSAPP +
    "?text=" + encodeURIComponent(mensagem);

  window.open(link, "_blank");
}

// BOTÕES DE INSCRIÇÃO DOS CURSOS
document.querySelectorAll(".enroll-btn").forEach(botao => {
  botao.addEventListener("click", () => {
    const curso = botao.dataset.course;

    document.getElementById("courseSelect").value = curso;

    document.getElementById("inscricao").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// FORMULÁRIO DE INSCRIÇÃO
document.getElementById("registrationForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = new FormData(this);

    const nome = dados.get("name");
    const email = dados.get("email");
    const telefone = dados.get("phone");
    const curso = dados.get("course");

    const mensagem =
      `Olá! Quero me inscrever no Ateliê Criativo.\n\n` +
      `Nome: ${nome}\n` +
      `E-mail: ${email}\n` +
      `Telefone: ${telefone}\n` +
      `Curso escolhido: ${curso}`;

    enviarWhatsApp(mensagem);
  });

// FORMULÁRIO DE CONTATO
document.getElementById("contactForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = new FormData(this);

    const nome = dados.get("name");
    const mensagem = dados.get("message");

    enviarWhatsApp(
      `Olá! Meu nome é ${nome}.\n\n${mensagem}`
    );
  });
