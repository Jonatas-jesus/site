document.addEventListener("DOMContentLoaded", () => {
    const cadastroForm = document.getElementById("cadastroForm");
    const loginForm = document.getElementById("loginForm");
    const catalogoForm = document.getElementById("catalogoForm");
  
    if (cadastroForm) {
      cadastroForm.addEventListener("submit", function (e) {
        e.preventDefault();
  
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const cpf = document.getElementById("cpf").value;
        const telefone = document.getElementById("telefone").value;
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;
        const mensagem = document.getElementById("mensagemCadastro");
  
        if (senha !== confirmarSenha) {
          mensagem.textContent = "As senhas não coincidem.";
          mensagem.style.color = "red";
          return;
        }
  
        const usuario = {
          nome,
          email,
          cpf,
          telefone,
          endereco,
          bairro,
          senha
        };
  
        localStorage.setItem("usuario", JSON.stringify(usuario));
        mensagem.style.color = "green";
        mensagem.textContent = "Cadastro realizado com sucesso!";
        cadastroForm.reset();
      });
    }
  
    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
  
        const email = document.getElementById("loginEmail").value;
        const senha = document.getElementById("loginSenha").value;
        const mensagem = document.getElementById("mensagemLogin");
  
        const usuario = JSON.parse(localStorage.getItem("usuario"));
  
        if (usuario && usuario.email === email && usuario.senha === senha) {
          mensagem.style.color = "green";
          mensagem.textContent = "Login realizado com sucesso!";
        } else {
          mensagem.style.color = "red";
          mensagem.textContent = "Email ou senha incorretos.";
        }
      });
    }
  });
  