const cardContainer = document.querySelector(".card-container");
// Selecionar todos os botões de tag
const tagButtons = document.querySelectorAll(".tag-buttons button");

let dados = [];
let filtroTag = "Todos";

// Carregar JSON
async function carregarDados() {
  try {
    const resposta = await fetch("data.json");
    if (!resposta.ok) throw new Error("Erro ao carregar JSON");

    dados = await resposta.json();
    // A chamada para mostrarCards será feita na inicialização completa
  } catch (erro) {
    console.error("Erro durante o carregamento:", erro);
    cardContainer.innerHTML = "<p>Erro ao carregar os dados.</p>";
  }
}

// Botões de tag: Adiciona lógica para o estado ativo
tagButtons.forEach((botao) => {
  botao.addEventListener("click", () => {
    // 1. Remover a classe 'active' de todos os botões
    tagButtons.forEach((b) => b.classList.remove("active"));

    // 2. Adicionar a classe 'active' ao botão clicado
    botao.classList.add("active");

    // 3. Atualizar filtro e mostrar cards
    filtroTag = botao.dataset.tag;
    mostrarCards();
  });
});

// Mostrar cards com filtro
function mostrarCards() {
  /* Pega o valor digitado no input de pesquisa e transforma em minúsculo, 
  para facilitar a comparação (pesquisa case-insensitive)*/
  const termo = document.querySelector("header input").value.toLowerCase();

  // Limpa a área onde os cards serão exibidos antes de mostrar os resultados
  cardContainer.innerHTML = "";

  const encontrados = dados.filter((livro) => {
    // Verifica se o nome do livro contém o termo digitado
    const matchNome = livro.nome.toLowerCase().includes(termo);

    // Inicialmente considera que o livro passa no filtro de tag
    let matchTag = true;
    // Se houver uma tag selecionada diferente de "Todos", verifica se o livro possui essa tag
    if (filtroTag !== "Todos") {
      matchTag = livro.tags.includes(filtroTag);
    }
    // Retorna true apenas se o livro corresponder ao nome e à tag
    return matchNome && matchTag;
  });

  if (encontrados.length === 0) {
    cardContainer.innerHTML = "<p>Nenhum resultado encontrado.</p>";
    return;
  }

  renderizarCards(encontrados);
}

// Criar cards (adicionando data-tag para cores e mostrando todas as tags)
function renderizarCards(lista) {
  lista.forEach((livro) => {
    const article = document.createElement("article");
    article.classList.add("card");

    // Define data-tag para cores
    if (filtroTag !== "Todos") {
      article.dataset.tag = filtroTag;
    }

    // Criar a lista de Tags do livro em formato de "pill" (uma espécie de etiqueta visual)
    const tagsHtml = livro.tags
      /* Para cada tag no array de tags do livro:

      Coloca a tag formatada em um <span> com a classe "tag-pill" que será estilizada pelo CSS para aparecer como uma etiqueta.

      .replace(/_/g, " ") substitui underline "_" por espaço, caso a tag tenha (ex: "ficcao_cientifica" -> "ficcao cientifica").
      */
      .map((tag) => `<span class="tag-pill">${tag.replace(/_/g, " ")}</span>`)
      // Junta todas as tags em uma única string HTML, sem separadores.
      .join("");

    article.innerHTML = `
      <h2>${livro.nome}</h2>
      <p><strong>Publicação:</strong> ${livro.data_publicacao}</p>
      <p class="description">${livro.descricao}</p>
      <div class="tags-list">${tagsHtml}</div> <a href="${livro.link}" target="_blank" rel="noopener noreferrer">Saiba mais &rarr;</a>
    `;
    cardContainer.appendChild(article);
  });
}

// Busca em tempo real
document.querySelector("header input").addEventListener("input", mostrarCards);

//  Função de Inicialização. Garante que o botão 'Todos' comece ativo
async function inicializar() {
  await carregarDados(); // Carrega os dados primeiro
  // Simula o clique no botão "Todos" para inicializar a lista e o estado ativo
  const botaoTodos = document.querySelector('[data-tag="Todos"]');
  if (botaoTodos) {
    botaoTodos.click();
  } else {
    mostrarCards();
  }
}

inicializar();
