# GameZone Store - Vitrine de E-commerce

## Sobre o projeto

Este projeto foi desenvolvido como **atividade prática do SENAI CENTRO 4.0**. O objetivo foi construir uma vitrine de e-commerce dinâmica, separando a estrutura da página, os dados dos produtos e o comportamento da interface.

A loja apresenta produtos do nicho de jogos e eletrônicos. O catálogo é carregado a partir de um arquivo JSON e exibido dinamicamente na página por meio da manipulação do DOM com JavaScript.

## O que foi feito

### Requisitos principais

- Estrutura HTML semântica com `header`, `main`, `nav` e `footer`.
- Layout responsivo desenvolvido com CSS Grid e Flexbox.
- Catálogo com 8 produtos no arquivo `produtos.json`.
- Cada produto possui `id`, `nome`, `categoria`, `preco`, `emEstoque` e `imagem`.
- Consumo dos dados com `fetch()` e `async/await`.
- Tratamento de erros durante o carregamento do catálogo.
- Renderização dinâmica dos cards no elemento `<main>`.
- Formatação dos preços no padrão brasileiro com `Intl.NumberFormat`.
- Diferenciação visual para produtos esgotados:
  - Opacidade reduzida;
  - etiqueta **Esgotado**;
  - botão desabilitado.

### Funcionalidades bônus implementadas

- **Filtro por categoria:** mostra todos os produtos ou filtra por Consoles, Jogos e Acessórios.
- **Busca em tempo real:** pesquisa produtos pelo nome enquanto o usuário digita.
- **Contador do carrinho:** incrementa ao adicionar um produto disponível.
- **Notificação:** exibe uma mensagem temporária após adicionar um produto ao carrinho.
- **Contador de resultados:** informa quantos produtos correspondem aos filtros aplicados.

## Arquivos do projeto

```text
Atividade_E-Comerce/
├── index.html
├── style.css
├── script.js
├── produtos.json
├── README.md
└── Atividade Prática_ Vitrine de E-commerce com JSON e Manipulação do DOM.docx
```

- `index.html`: estrutura da página e referências aos arquivos CSS e JavaScript.
- `style.css`: aparência, responsividade, cards, filtros e notificações.
- `script.js`: carregamento do JSON, filtros, busca, renderização e carrinho.
- `produtos.json`: catálogo de produtos.
- `Atividade Prática_ Vitrine de E-commerce com JSON e Manipulação do DOM.docx`: enunciado da atividade prática.

## Tecnologias utilizadas

- HTML5;
- CSS3;
- JavaScript;
- JSON;
- API `fetch()`;
- `async/await`;
- Manipulação do DOM;
- API `Intl.NumberFormat`.

## Como acessar

O projeto deve ser executado em um servidor local. Abrir o `index.html` diretamente pelo Windows pode impedir o carregamento do arquivo `produtos.json` por regras de segurança CORS do navegador.

### Opção 1: Live Server no VS Code

1. Abra a pasta do projeto no VS Code.
2. Instale a extensão **Live Server**, caso ainda não esteja instalada.
3. Clique com o botão direito em `index.html`.
4. Selecione **Open with Live Server**.
5. O navegador será aberto automaticamente, normalmente em `http://127.0.0.1:5500`.

### Opção 2: servidor local com Python

Com Python instalado, abra o terminal na pasta do projeto e execute:

```bash
python -m http.server 5500
```

Depois, acesse:

```text
http://localhost:5500
```

## Como usar

1. Use os botões de categoria para filtrar os produtos.
2. Digite o nome de um produto no campo de busca.
3. Observe o contador de produtos encontrados.
4. Clique em **Adicionar ao Carrinho** nos produtos disponíveis.
5. Veja a quantidade atualizada no contador do cabeçalho.
6. Produtos sem estoque aparecem como indisponíveis.
