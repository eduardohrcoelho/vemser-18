document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;

  // 1. Atualiza o ano dinâmico no rodapé
  const spanAno = document.getElementById("ano-atual");
  if (spanAno) {
    spanAno.textContent = String(new Date().getFullYear());
  }

  // 2. Controle relativo de fonte (A+ e A-)
  let tamanhoFonte = Number(localStorage.getItem("vp_fonte")) || 100;

  const atualizarFonte = (novoValor) => {
    tamanhoFonte = Math.min(137.5, Math.max(87.5, novoValor));
    html.style.fontSize = `${tamanhoFonte}%`;
    localStorage.setItem("vp_fonte", String(tamanhoFonte));
  };

  atualizarFonte(tamanhoFonte);

  document.getElementById("btn-aumentar-fonte")?.addEventListener("click", () => {
    atualizarFonte(tamanhoFonte + 12.5);
  });

  document.getElementById("btn-diminuir-fonte")?.addEventListener("click", () => {
    atualizarFonte(tamanhoFonte - 12.5);
  });

  // 3. Alternância de Alto Contraste
  const btnContraste = document.getElementById("btn-alto-contraste");
  const contrasteAtivo = localStorage.getItem("vp_contraste") === "true";

  const aplicarContraste = (ativo) => {
    html.setAttribute("data-alto-contraste", String(ativo));
    btnContraste?.setAttribute("aria-pressed", String(ativo));
    localStorage.setItem("vp_contraste", String(ativo));
  };

  aplicarContraste(contrasteAtivo);

  btnContraste?.addEventListener("click", () => {
    const atual = btnContraste.getAttribute("aria-pressed") === "true";
    aplicarContraste(!atual);
  });

  // 4. Alternância de filtro na imagem do banner
  const btnFiltroImagem = document.getElementById("btn-filtro-imagem");
  const imagemSaude = document.getElementById("imagem-saude");

  btnFiltroImagem?.addEventListener("click", () => {
    const atual = btnFiltroImagem.getAttribute("aria-pressed") === "true";
    const proximo = !atual;
    btnFiltroImagem.setAttribute("aria-pressed", String(proximo));
    imagemSaude?.classList.toggle("filtro-ativo", proximo);
  });

  // 5. Validação acessível do formulário de contato
  const form = document.getElementById("form-atendimento");
  const feedback = document.getElementById("feedback-formulario");

  const validarCampo = (campo) => {
    if (!campo) return true;
    const spanErro = document.getElementById(`erro-${campo.id}`);
    let mensagem = "";

    if (campo.validity.valueMissing) {
      mensagem = "Este campo é obrigatório.";
    } else if (campo.validity.tooShort) {
      mensagem = `Digite pelo menos ${campo.minLength} caracteres.`;
    } else if (campo.validity.typeMismatch && campo.type === "email") {
      mensagem = "Informe um e-mail válido.";
    } else if (campo.validity.patternMismatch && campo.type === "tel") {
      mensagem = "Informe um telefone válido com DDD.";
    }

    if (mensagem) {
      campo.setAttribute("aria-invalid", "true");
      if (spanErro) spanErro.textContent = mensagem;
      return false;
    }

    campo.removeAttribute("aria-invalid");
    if (spanErro) spanErro.textContent = "";
    return true;
  };

  const campos = ["nome", "email", "telefone", "modalidade", "mensagem"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  campos.forEach((campo) => {
    campo.addEventListener("blur", () => validarCampo(campo));
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const validacoes = campos.map((campo) => validarCampo(campo));
    const invalido = campos.find((_, i) => !validacoes[i]);

    if (invalido) {
      if (feedback) {
        feedback.hidden = false;
        feedback.classList.add("erro");
        feedback.textContent = "Corrija os campos destacados antes de enviar.";
      }
      invalido.focus();
      return;
    }

    if (feedback) {
      feedback.hidden = false;
      feedback.classList.remove("erro");
      feedback.textContent = "Solicitação enviada com sucesso! Retornaremos em breve.";
    }
    form.reset();
    campos.forEach((campo) => campo.removeAttribute("aria-invalid"));
  });
});