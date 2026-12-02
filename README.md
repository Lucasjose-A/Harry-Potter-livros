# Catálogo de Livros — Harry Potter

Aplicação Front-End em React que consome a [PotterAPI](https://github.com/fedeperin/potterapi), lista os livros de Harry Potter (título e ano) e mostra um card com os detalhes do livro selecionado (descrição, número de páginas e capa). Desenvolvida como atividade avaliativa da disciplina **Frontend Frameworks**.

## Funcionalidades

- Botão **Buscar Livros**: a API só é consultada após o clique
- Estado de carregamento (`Carregando livros...`) com botão desabilitado durante a requisição
- Tratamento de erro de rede e de resposta HTTP não exitosa (`response.ok`)
- Lista renderizada com `map()`, exibindo somente título e ano
- Card de detalhes com título, ano, descrição, páginas e capa
- Alternativa visual quando o livro não tem capa ou a imagem falha
- Layout responsivo

## Tecnologias utilizadas

- React 18 (`useState`)
- JavaScript (ES6+) e JSX
- CSS
- Fetch API
- Vite

## API utilizada

`GET https://potterapi-fedeperin.vercel.app/en/books`

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (instalado junto com o Node.js)
- Git

## Como executar

```bash
# clonar o repositório
git clone https://github.com/SEU-USUARIO/potter-books.git
cd potter-books

# instalar as dependências
npm install

# iniciar a aplicação em modo de desenvolvimento
npm run dev
```

Abra no navegador o endereço informado pelo Vite (normalmente `http://localhost:5173`).

## Estrutura do projeto

```
potter-books/
├── public/
├── src/
│   ├── components/
│   │   ├── BookList/
│   │   ├── BookItem/
│   │   └── BookDetails/
│   ├── utils/
│   │   └── getYear.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Autor

**Lucas José Alves da Silva**
