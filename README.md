# Base de Conhecimento Interativa: Diversidade Literária 📚

## 🏆 Projeto de Imersão: Destaque em Escabilidade e UX

Este projeto é uma **Base de Conhecimento interativa** e responsiva, focada na catalogação e disseminação de obras literárias importantes que abordam temas de diversidade, como questões Raciais (Negros e Indígenas) e de Gênero (LGBT+).

O grande diferencial deste repositório é a combinação de um **Front-end limpo e acessível** (atendendo às regras da imersão com HTML, CSS puro e JavaScript Vanilla) com um **Pipeline de Geração de Dados** (usando Node.js e a Gemini API) para garantir que a base de livros seja facilmente escalável e atualizada.

---

## ✨ 1. Front-end (Aplicação Principal)

Interface de usuário construída estritamente com as tecnologias base, focada em usabilidade e design escuro (`--bg-color: #202124`).

### Funcionalidades em Destaque

* **Design Responsivo:** A interface adapta-se perfeitamente a qualquer dispositivo (desktop, tablet, smartphone).
* **Filtro por Tags Visuais:** Cards categorizados com cores laterais para identificação imediata das tags principais (`Negros`, `Indígenas`, `LGBT`).
* **Estado Ativo (UX):** Botões de filtro possuem um estado visual ativo, dando *feedback* imediato sobre a categoria selecionada.
* **Busca em Tempo Real:** Filtragem dinâmica e instantânea por nome do livro, usando JavaScript puro, sem recarregar a página.
* **Tags Detalhadas:** Exibição de todas as tags de cada livro em formato de "pill" (rótulo) para enriquecer a informação e o contexto da obra.

---

## ⚙️ 2. Pipeline de Geração de Dados (Node.js + Gemini API)

A base de dados (`baseDeConhecimento.json`) é gerada e expandida automaticamente por um script em Node.js, garantindo que o catálogo possa crescer de forma inteligente e organizada.

### Detalhes do Gerador

* **Tecnologia de IA:** Utiliza a **Gemini API** (`gemini-2.5-flash`) para gerar conteúdo altamente estruturado.
* **Geração Estruturada:** O script solicita exatamente **25 novas entradas** a cada execução.
* **Validação Rígida:** Força o modelo de IA a seguir um `responseSchema` JSON estrito, garantindo a integridade dos dados (campos: `nome`, `descricao`, `data_publicacao`, `link`, `tags`).
* **Inteligência de Tags:** O prompt de engenharia instrui a Gemini API a adicionar as tags de diversidade (`Negros`, `Indígenas`, `LGBT`) de forma contextualizada, evitando repetições e mantendo a curadoria.
* **Resiliência:** Implementa **tentativas com *backoff* exponencial** para lidar com falhas de API, garantindo a conclusão do processo.
* **Atualização de Base:** Carrega a base existente, gera as 25 novas entradas, mescla e sobrescreve o arquivo `baseDeConhecimento.json`.

---

## 🛠️ Tecnologias Utilizadas (Visão Geral)

| Categoria | Tecnologia | Finalidade |
| :--- | :--- | :--- |
| **Front-end** | HTML5, CSS3, JavaScript (Vanilla) | Interface de usuário, lógica de filtragem e design responsivo. |
| **Backend/Data** | Node.js | Ambiente de execução do script de geração. |
| **Inteligência** | Gemini API (`gemini-2.5-flash`) | Geração de conteúdo literário estruturado e curado. |
| **Dados** | JSON | Armazenamento e comunicação dos dados do catálogo. |

---

## 💻 Modo de Uso

### 1. Para Visualizar o Catálogo (Front-end)

Simplesmente clique duas vezes no arquivo `index.html` e abra-o no seu navegador.

### 2. Para Expandir a Base de Dados (Node.js / Gemini API)

Siga estas instruções para rodar o script de geração:

1.  **Instale dependências:**
    ```bash
    npm install
    ```
2.  **Configure sua chave:** Crie um arquivo `.env` na raiz do projeto com sua chave da API:
    ```ini
    GEMINI_API_KEY="SUA_CHAVE_AQUI"
    ```
3.  **Execute o gerador:**
    ```bash
    npm start
    ```
    O script irá adicionar 25 novos livros ao arquivo `baseDeConhecimento.json`.

---

## 🤝 Contribuições

Este projeto foi desenvolvido por **Sarah Vargas** como parte de um desafio/imersão de programação.

* [GitHub](https://github.com/SarahVargas79)
* [LinkedIn](https://linkedin.com/in/sarah-vargas-3656552b9)
