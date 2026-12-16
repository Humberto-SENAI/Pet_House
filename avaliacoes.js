document.addEventListener("DOMContentLoaded", function () {
  const CHAVE_STORAGE = "avaliacoes_pet_paloma_v1";
  const BASE_CONTADOR = 616;

  const formAvaliacao = document.getElementById("form-nova-avaliacao");
  const listaAvaliacoes = document.getElementById("lista-avaliacoes");
  const contadorAvaliacoes = document.getElementById("contador-avaliacoes");

  if (!formAvaliacao || !listaAvaliacoes) return;

  // Função que monta o card exatamente com a estrutura e classes originais
  function criarElementoAvaliacao(dados) {
    const inicial = dados.nome.charAt(0).toUpperCase();
    const estrelas = "\u2B50".repeat(dados.nota); // ⭐ em Unicode seguro

    const novoCard = document.createElement("article");
    novoCard.className = "avaliacao-item";

    const cabecalho = document.createElement("div");
    cabecalho.className = "avaliacao-cabecalho";

    const autorDiv = document.createElement("div");
    autorDiv.className = "avaliacao-autor";

    const avatarDiv = document.createElement("div");
    avatarDiv.className = "avatar-letra";
    avatarDiv.textContent = inicial;

    const infoDiv = document.createElement("div");
    const nomeStrong = document.createElement("strong");
    nomeStrong.textContent = dados.nome;

    const dataSpan = document.createElement("span");
    dataSpan.className = "avaliacao-data";
    dataSpan.textContent = `${dados.data} • Tutor(a) de ${dados.pet}`;

    infoDiv.appendChild(nomeStrong);
    infoDiv.appendChild(dataSpan);
    autorDiv.appendChild(avatarDiv);
    autorDiv.appendChild(infoDiv);

    const estrelasDiv = document.createElement("div");
    estrelasDiv.className = "avaliacao-estrelas";
    estrelasDiv.textContent = estrelas;

    cabecalho.appendChild(autorDiv);
    cabecalho.appendChild(estrelasDiv);

    const textoP = document.createElement("p");
    textoP.className = "avaliacao-texto";
    textoP.textContent = dados.comentario;

    novoCard.appendChild(cabecalho);
    novoCard.appendChild(textoP);

    return novoCard;
  }

  // Carrega as avaliações salvas no navegador ao abrir/atualizar a página
  function carregarAvaliacoesSalvas() {
    let salvas = [];
    try {
      salvas = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
    } catch (erro) {
      salvas = [];
    }

    salvas.forEach(function (item) {
      const card = criarElementoAvaliacao(item);
      listaAvaliacoes.prepend(card);
    });

    if (contadorAvaliacoes) {
      contadorAvaliacoes.textContent = BASE_CONTADOR + salvas.length;
    }
  }

  // Ao enviar uma nova avaliação
  formAvaliacao.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("aval-nome").value.trim();
    const pet = document.getElementById("aval-pet").value.trim();
    const nota = parseInt(document.getElementById("aval-nota").value, 10) || 5;
    const comentario = document.getElementById("aval-comentario").value.trim();

    if (!nome || !pet || !comentario) return;

    const dataHoje = new Date().toLocaleDateString("pt-BR");

    const novaAvaliacao = {
      nome: nome,
      pet: pet,
      nota: nota,
      comentario: comentario,
      data: dataHoje,
    };

    // Salva no localStorage
    let salvas = [];
    try {
      salvas = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
    } catch (erro) {
      salvas = [];
    }

    salvas.push(novaAvaliacao);
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(salvas));

    // Exibe na tela imediatamente
    const novoCard = criarElementoAvaliacao({
      ...novaAvaliacao,
      data: "Agora mesmo",
    });
    listaAvaliacoes.prepend(novoCard);

    // Atualiza o contador total
    if (contadorAvaliacoes) {
      contadorAvaliacoes.textContent = BASE_CONTADOR + salvas.length;
    }

    formAvaliacao.reset();
  });

  // Executa o carregamento inicial
  carregarAvaliacoesSalvas();
});
