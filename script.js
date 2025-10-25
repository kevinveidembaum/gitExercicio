const form = document.getElementById("loginForm");
const usuario = document.getElementById("usuario");
const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // evita o recarregamento da página

    if (usuario.value === "" || senha.value === "") {
      mensagem.textContent = "Preencha todos os campos!";
    } else if (usuario.value === "adm" && senha.value === "123") {
      mensagem.style.color = "#03dac6";
      mensagem.textContent = "Login realizado com sucesso!";
      window.location.href = "dashboard.html";
    } else {
      mensagem.textContent = "Usuário ou senha incorretos.";
    }
  });
}

const cadastroForm = document.getElementById("cadastro-form");
const usuarioCadastrado = document.getElementById("cadastrar-user");

if (cadastroForm) {
  cadastroForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = usuarioCadastrado.value.trim();

    if (nome === "") {
      alert("Digite um nome antes de cadastrar!");
      return;
    }

    localStorage.setItem("nomeCadastrado", nome);

    window.location.href = "cadastro.html";
  });
}

const cadastroTxt = document.getElementById("cadastro-txt");

if (cadastroTxt) {
  const nome = localStorage.getItem("nomeCadastrado");

  if (nome) {
    cadastroTxt.textContent = `Usuário ${nome} cadastrado com sucesso!`;
  } else {
    cadastroTxt.textContent = "Nenhum usuário cadastrado.";
  }

  localStorage.removeItem("nomeCadastrado");
}
