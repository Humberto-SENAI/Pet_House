document.addEventListener("DOMContentLoaded", function () {
  const btnMenuPrecos = document.getElementById("btn-menu-precos");
  const modalPrecos = document.getElementById("modal-precos");
  const btnFecharPrecos = document.getElementById("btn-fechar-precos");

  if (!btnMenuPrecos || !modalPrecos || !btnFecharPrecos) return;

  function abrirModalPrecos(e) {
    if (e) e.preventDefault(); // Evita pular para #card-hospedagem
    modalPrecos.classList.remove("modal-precos-oculto");
    modalPrecos.setAttribute("aria-hidden", "false");
  }

  function fecharModalPrecos() {
    modalPrecos.classList.add("modal-precos-oculto");
    modalPrecos.setAttribute("aria-hidden", "true");
  }

  btnMenuPrecos.addEventListener("click", abrirModalPrecos);
  btnFecharPrecos.addEventListener("click", fecharModalPrecos);

  // Fecha ao clicar no fundo escuro fora da caixa
  modalPrecos.addEventListener("click", function (e) {
    if (e.target === modalPrecos) {
      fecharModalPrecos();
    }
  });

  // Fecha ao pressionar ESC
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modalPrecos.classList.contains("modal-precos-oculto")) {
      fecharModalPrecos();
    }
  });
});