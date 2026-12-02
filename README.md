Catálogo de Livros — Harry Potter

Aplicação web desenvolvida em React como atividade avaliativa da disciplina Frontend Frameworks. Ao clicar em Buscar Livros, a aplicação consulta a PotterAPI, exibe a lista de livros (somente título e ano de publicação) e, ao selecionar um livro, mostra um card com a capa, a descrição e o número de páginas.

Tecnologias utilizadas
React
JavaScript
JSX
CSS
Fetch API
Vite
Pré-requisitos
Node.js (versão LTS recomendada)
npm (instalado junto com o Node.js)
Git
Como executar
bash
# Clonar o repositório
git clone https://github.com/marciojose07/Cat-logo-de-Livros-Harry-Potter.git

# Entrar na pasta do projeto
cd potter-books

# Instalar as dependências
npm install

# Iniciar a aplicação
npm run dev

Depois, abra no navegador o endereço exibido no terminal (por exemplo, http://localhost:5173).

Funcionalidades
Tela inicial com título e botão Buscar Livros (nenhuma consulta automática)
Consulta à API somente após o clique no botão
Mensagem Carregando livros... e botão desabilitado durante a requisição
Mensagem de erro compreensível em caso de falha de rede ou resposta HTTP não exitosa
Listagem dinâmica (com map()) mostrando apenas título e ano de publicação
Card de detalhes com título, ano, descrição, número de páginas e capa
Alternativa visual quando o livro não possui capa
Orientação "Selecione um livro para visualizar os detalhes." antes da seleção
Atualização do card ao selecionar outro livro, sem recarregar a página
Layout responsivo
Estrutura do projeto
potter-books/
├── public/
├── src/
│   ├── components/
│   │   ├── BookList/       # Lista de livros
│   │   ├── BookItem/       # Item clicável (título e ano)
│   │   └── BookDetails/    # Card com detalhes e capa
│   ├── App.jsx             # Estados e consulta à API
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
API utilizada
Documentação: https://github.com/fedeperin/potterapi
Endpoint: GET https://potterapi-fedeperin.vercel.app/pt/books

Campos utilizados: title, releaseDate, description, pages e cover.

Autor

Marcio Jose Da Silva Morais Junior  01813686