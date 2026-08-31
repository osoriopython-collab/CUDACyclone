/* ==========================================================================
   Secretarias Digitais — comportamento do site
   Sem dependências externas. Tudo degrada bem se o JS estiver desativado.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.SD_CONFIG || {};
  var numero = String(cfg.whatsapp || "").replace(/\D/g, "");

  /* ------------------------------------------------------- Links WhatsApp -- */
  function montarLink(mensagem) {
    var texto = encodeURIComponent(mensagem || cfg.mensagemPadrao || "");
    return "https://wa.me/" + numero + (texto ? "?text=" + texto : "");
  }

  function aplicarLinksWhatsApp() {
    if (!numero) return;
    var alvos = document.querySelectorAll("[data-whatsapp]");
    Array.prototype.forEach.call(alvos, function (el) {
      var custom = el.getAttribute("data-whatsapp-mensagem");
      el.setAttribute("href", montarLink(custom));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
  }

  /* -------------------------------------- Dados de contato configuráveis -- */
  function aplicarDadosContato() {
    var mapa = {
      "email": cfg.email,
      "horario": cfg.horario,
      "local": cfg.local
    };

    Object.keys(mapa).forEach(function (chave) {
      var valor = mapa[chave];
      var alvos = document.querySelectorAll('[data-config="' + chave + '"]');
      Array.prototype.forEach.call(alvos, function (el) {
        if (!valor) {
          // Sem valor configurado: remove o bloco inteiro, se houver.
          var bloco = el.closest("[data-config-bloco]");
          (bloco || el).remove();
          return;
        }
        el.textContent = valor;
        if (chave === "email" && el.tagName === "A") {
          el.setAttribute("href", "mailto:" + valor);
        }
      });
    });
  }

  /* ------------------------------------------------------- Menu (mobile) -- */
  function iniciarMenu() {
    var botao = document.querySelector("[data-menu-alternar]");
    var nav = document.querySelector("[data-nav]");
    if (!botao || !nav) return;

    function fechar() {
      nav.classList.remove("esta-aberta");
      botao.setAttribute("aria-expanded", "false");
    }

    botao.addEventListener("click", function () {
      var aberto = nav.classList.toggle("esta-aberta");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });

    nav.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) fechar();
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") fechar();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1040) fechar();
    });
  }

  /* -------------------------------------- Cabeçalho com sombra ao rolar -- */
  function iniciarCabecalho() {
    var cabecalho = document.querySelector("[data-cabecalho]");
    var flutuante = document.querySelector("[data-whats-flutuante]");
    if (!cabecalho && !flutuante) return;

    function atualizar() {
      var y = window.scrollY || window.pageYOffset;
      if (cabecalho) cabecalho.classList.toggle("esta-rolado", y > 8);
      if (flutuante) flutuante.classList.toggle("esta-visivel", y > 480);
    }

    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
  }

  /* --------------------------------------- Item de menu da seção visível -- */
  function iniciarMenuAtivo() {
    var links = document.querySelectorAll("[data-nav] a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;

    var porId = {};
    var secoes = [];
    Array.prototype.forEach.call(links, function (link) {
      var id = link.getAttribute("href").slice(1);
      var secao = id && document.getElementById(id);
      if (!secao) return;
      porId[id] = link;
      secoes.push(secao);
    });

    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        Array.prototype.forEach.call(links, function (l) {
          l.classList.remove("esta-ativo");
        });
        var ativo = porId[entrada.target.id];
        if (ativo) ativo.classList.add("esta-ativo");
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    secoes.forEach(function (s) { observador.observe(s); });
  }

  /* -------------------------------------------- Revelar blocos ao rolar -- */
  function iniciarRevelacao() {
    var alvos = document.querySelectorAll(".revelar");
    if (!alvos.length) return;

    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(alvos, function (el) {
        el.classList.add("esta-visivel");
      });
      return;
    }

    var observador = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("esta-visivel");
        obs.unobserve(entrada.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    Array.prototype.forEach.call(alvos, function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      observador.observe(el);
    });
  }

  /* -------------------------------------------------- Formulário → Whats -- */
  /* O site não possui servidor: o formulário monta uma mensagem organizada
     e abre a conversa no WhatsApp com ela já preenchida.                   */
  function iniciarFormulario() {
    var form = document.querySelector("[data-form-contato]");
    if (!form) return;

    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      if (!numero) return;

      var dados = new FormData(form);
      var linhas = [
        "Olá! Vim pelo site da Secretarias Digitais.",
        "",
        "Nome: " + (dados.get("nome") || "-"),
        "Clínica/consultório: " + (dados.get("clinica") || "-"),
        "Especialidade: " + (dados.get("especialidade") || "-"),
        "Telefone: " + (dados.get("telefone") || "-")
      ];

      var mensagem = String(dados.get("mensagem") || "").trim();
      if (mensagem) linhas.push("", "Mensagem: " + mensagem);

      window.open(montarLink(linhas.join("\n")), "_blank", "noopener");
    });
  }

  /* ------------------------------------------------------------- Rodapé -- */
  function aplicarAno() {
    var alvos = document.querySelectorAll("[data-ano]");
    Array.prototype.forEach.call(alvos, function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* --------------------------------------------------------------- Init -- */
  function iniciar() {
    aplicarLinksWhatsApp();
    aplicarDadosContato();
    iniciarMenu();
    iniciarCabecalho();
    iniciarMenuAtivo();
    iniciarRevelacao();
    iniciarFormulario();
    aplicarAno();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
