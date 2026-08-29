# Consumo de APIs em aplicações web: estudo de caso com a PokéAPI

## Introdução

A evolução da tecnologia web trouxe mudanças significativas na forma como as aplicações interagem com os usuários e com os dados. A partir do surgimento de aplicações mais dinâmicas e interativas, tornou-se essencial que os sistemas consigam buscar informações em tempo real, apresentar conteúdo atualizado e responder de forma eficiente às demandas do usuário. Nesse contexto, as APIs (Application Programming Interfaces) surgem como uma solução fundamental para a comunicação entre sistemas.

Uma API permite que diferentes aplicações troquem informações de maneira padronizada, sem que seja necessário conhecer todos os detalhes internos de cada sistema. Em páginas web, essa comunicação costuma acontecer por meio do navegador, utilizando JavaScript para consumir dados disponibilizados por servidores externos. O uso de APIs possibilita a criação de aplicações mais ricas, com conteúdos em tempo real, dados atualizados e interface interativa.

No desenvolvimento de front-end, uma das características mais importantes é a manipulação do DOM (Document Object Model), que representa a estrutura da página HTML em memória. Por meio do JavaScript, é possível alterar textos, adicionar elementos, remover itens e criar interfaces que respondem às ações do usuário sem recarregar a página inteira.

## O que é uma API e como funciona o consumo de dados em tempo real

Uma API é um conjunto de regras, protocolos e ferramentas que permite a interação entre diferentes softwares. Ela funciona como um intermediário entre o cliente e o servidor. Quando um usuário acessa uma aplicação web, o navegador envia uma requisição para o servidor da API, que responde com dados em formatos como JSON ou XML.

Essas respostas são retornadas em tempo real e podem conter diversas informações, como textos, imagens, estatísticas, listas de produtos, personagens, comentários e muito mais. No caso deste projeto, a PokéAPI oferece dados de personagens Pokémon, seus nomes, números, imagens, tipos e atributos básicos.

O consumo em tempo real acontece porque a aplicação não precisa guardar todas as informações localmente. Em vez disso, ela solicita apenas o necessário ao servidor, assim que o usuário solicita uma ação, como carregar a página inicial ou buscar um Pokémon específico. Esse processo aumenta a flexibilidade e a atualização das informações, além de reduzir o armazenamento local.

## Fetch e o consumo de dados em aplicações web

No JavaScript moderno, a função principal para realizar requisições HTTP é o `fetch()`. Ela permite buscar recursos de uma API a partir de uma URL. O método retorna uma Promise, que representa a resposta assíncrona do servidor.

O fluxo básico de uso do `fetch()` envolve:

1. Fazer a requisição para a URL da API;
2. Verificar se a resposta foi bem-sucedida;
3. Converter a resposta para JSON;
4. Manipular os dados recebidos;
5. Atualizar a interface do usuário.

Esse processo é essencial para projetos que dependem de dados vindos de APIs externas. No projeto desenvolvido, o `fetch()` foi utilizado para buscar dados da PokéAPI e renderizar os personagens em cards na página.

Além disso, é importante considerar que as requisições são assíncronas. Isso significa que o código não espera uma resposta imediata antes de continuar executando. Por isso, o uso de `async` e `await` facilita a leitura e a organização do código.

## DOM manipulation e criação de elementos dinâmicos

O DOM é a representação em árvore de todos os elementos HTML presentes na página. Por meio do JavaScript, é possível acessar elementos específicos, alterar atributos, textos e até criar novos elementos dinamicamente.

Algumas funções importantes para essa manipulação são:

- `document.getElementById()`: acessa um elemento HTML pelo id;
- `document.createElement()`: cria um novo elemento no documento;
- `element.appendChild()`: adiciona um elemento como filho de outro;
- `element.innerHTML`: altera o conteúdo interno de um elemento.

Essas funções permitem que a interface seja montada de forma dinâmica, sem a necessidade de escrever manualmente todos os cards no HTML. Em vez disso, o código JavaScript percorre os dados retornados pela API e cria novos elementos para cada item encontrado.

Esse processo é especialmente útil quando se trabalha com listas de personagens, produtos ou qualquer conjunto de dados que pode crescer com facilidade. No projeto em questão, cada Pokémon foi apresentado em um card com imagem, nome, número e tipos, todos criados por JavaScript.

## Explicação da escolha da API

A escolha da PokéAPI foi motivada por sua facilidade de uso, documentação clara e alta disponibilidade de dados públicos. A API oferece informações detalhadas sobre os Pokémon, incluindo imagens, tipos, atributos, evoluções e estatísticas.

Além disso, o tema é altamente visual e familiar para a maioria dos usuários, o que ajuda a criar uma interface agradável e intuitiva. A PokéAPI é uma excelente opção para projetos acadêmicos porque permite demonstrar conceitos como consumo de API, manipulação do DOM e renderização dinâmica de conteúdos.

A API possui documentação oficial acessível em https://pokeapi.co/, com respostas em JSON e estrutura bem organizada. Para uso em projetos simples, não é necessário autenticação, o que facilita seu uso e torna o processo de aprendizado mais acessível.

## Estrutura da aplicação desenvolvida

A aplicação foi construída com HTML, CSS e JavaScript puro, seguindo a estrutura básica de uma página web. O HTML foi responsável pela organização da interface, incluindo a área de busca, o contêiner dos cards e o botão de carregamento de mais conteúdo. Já o CSS foi utilizado para criar a estética visual, com layout responsivo, espaçamento, cores e estilos dos cards.

O JavaScript, por sua vez, fez o trabalho de consumir a API, processar os dados e montar os elementos HTML dinamicamente. Essa separação de responsabilidades é importante para manter o código organizado e mais fácil de manter.

## Regras de acesso e documentação da API utilizada

A PokéAPI é uma API pública sem necessidade de token de autenticação para uso comum. Ela permite acesso gratuito e oferece várias rotas para consulta de dados, como listagem de Pokémon, busca por nome, tipos e detalhes específicos de cada personagem.

Para o funcionamento do projeto, foram utilizadas requisições do tipo `fetch` para a rota principal da API e para detalhes de cada Pokémon em específico. A resposta retornada pela API é formatada em JSON, o que facilita a manipulação em JavaScript.

Como qualquer API pública, é importante respeitar o limite de requisições e evitar múltiplas chamadas desnecessárias em curtas sequências de tempo. Essa prática melhora a eficiência da aplicação e reduz o risco de sobrecarregar o servidor.

## Considerações finais

O desenvolvimento de aplicações front-end que consomem APIs públicas é uma prática essencial no mercado atual. Isso permite que sites e sistemas utilizem dados em tempo real, criem experiências mais dinâmicas e ofereçam conteúdos mais relevantes para os usuários.

Ao utilizar JavaScript para consumir APIs e manipular o DOM, é possível criar páginas interativas, responsivas e visualmente atrativas. O projeto desenvolvido com a PokéAPI demonstra na prática como esses conceitos podem ser aplicados em um ambiente acadêmico e profissional.

Dessa forma, compreender o funcionamento de APIs, `fetch`, `Promise`, `async/await` e DOM manipulation é fundamental para qualquer estudante ou profissional que deseje atuar no desenvolvimento web moderno.

## Bibliografia

- MDN Web Docs. Fetch API. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch
- MDN Web Docs. Document.createElement. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/API/Document/createElement
- MDN Web Docs. Node.appendChild. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/API/Node/appendChild
- PokéAPI. Disponível em: https://pokeapi.co/
- DEV Community. JavaScript Fetch. Disponível em: https://www.devmedia.com.br/javascript-fetch/41206
