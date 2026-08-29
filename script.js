
const pokemonContainer = document.getElementById("pokemonContainer");
const loadMoreButton = document.getElementById("loadMoreButton");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const clearSearchButton = document.getElementById("clearSearchButton");

const API_URL = "https://pokeapi.co/api/v2/pokemon";
const POKEMON_POR_PAGINA = 12;

let offset = 0;
let isLoading = false;
let activeMode = "list";

function atualizarBotoesCarregando(loading) {
    searchButton.disabled = loading;
    clearSearchButton.disabled = loading;
    loadMoreButton.disabled = loading;
}

function mostrarCarregando(mensagem = "Carregando Pokémon...") {
    pokemonContainer.innerHTML = `
        <p class="loading-message">${mensagem}</p>
    `;
}

function mostrarErro(mensagem = "Não foi possível carregar os Pokémon. Tente novamente.") {
    pokemonContainer.innerHTML = `
        <p class="error-message">${mensagem}</p>
    `;
}

function obterImagemPokemon(pokemon) {
    return (
        pokemon?.sprites?.other?.["official-artwork"]?.front_default ||
        pokemon?.sprites?.front_default ||
        "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png"
    );
}

function criarCard(pokemon) {
    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    const numero = document.createElement("p");
    numero.classList.add("pokemon-number");
    numero.textContent = `#${pokemon.id.toString().padStart(3, "0")}`;

    const imagem = document.createElement("img");
    imagem.src = obterImagemPokemon(pokemon);
    imagem.alt = `Imagem do Pokémon ${pokemon.name}`;

    const nome = document.createElement("h2");
    nome.textContent = pokemon.name;

    const informacoes = document.createElement("div");
    informacoes.classList.add("pokemon-info");

    pokemon.types.forEach((tipoPokemon) => {
        const tipo = document.createElement("span");
        tipo.classList.add("pokemon-type");
        tipo.textContent = tipoPokemon.type.name;
        informacoes.appendChild(tipo);
    });

    const experiencia = document.createElement("p");
    experiencia.classList.add("pokemon-experience");
    experiencia.textContent = `EXP Base: ${pokemon.base_experience ?? "N/A"}`;

    card.appendChild(numero);
    card.appendChild(imagem);
    card.appendChild(nome);
    card.appendChild(informacoes);
    card.appendChild(experiencia);

    pokemonContainer.appendChild(card);
}

async function buscarPokemon() {
    if (isLoading || activeMode === "search") {
        return;
    }

    isLoading = true;
    atualizarBotoesCarregando(true);
    mostrarCarregando();

    try {
        const resposta = await fetch(
            `${API_URL}?limit=${POKEMON_POR_PAGINA}&offset=${offset}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao acessar a PokéAPI.");
        }

        const dados = await resposta.json();

        const pokemons = await Promise.all(
            dados.results.map(async (pokemon) => {
                const respostaPokemon = await fetch(pokemon.url);

                if (!respostaPokemon.ok) {
                    throw new Error(`Erro ao buscar detalhes de ${pokemon.name}.`);
                }

                return respostaPokemon.json();
            })
        );

        pokemonContainer.innerHTML = "";
        pokemons.forEach((pokemon) => criarCard(pokemon));
        offset += POKEMON_POR_PAGINA;
        loadMoreButton.style.display = "block";
    } catch (erro) {
        console.error("Erro ao buscar os Pokémon:", erro);
        mostrarErro();
        loadMoreButton.style.display = "none";
    } finally {
        isLoading = false;
        atualizarBotoesCarregando(false);
    }
}

async function pesquisarPokemon() {
    const busca = searchInput.value.trim().toLowerCase();

    if (busca === "") {
        alert("Digite o nome ou número de um Pokémon.");
        return;
    }

    if (isLoading) {
        return;
    }

    isLoading = true;
    activeMode = "search";
    atualizarBotoesCarregando(true);
    mostrarCarregando("Buscando Pokémon...");

    try {
        const resposta = await fetch(`${API_URL}/${busca}`);

        if (!resposta.ok) {
            throw new Error("Pokémon não encontrado.");
        }

        const pokemon = await resposta.json();
        pokemonContainer.innerHTML = "";
        criarCard(pokemon);
        loadMoreButton.style.display = "none";
    } catch (erro) {
        console.error(erro);
        pokemonContainer.innerHTML = `
            <p class="error-message">
                Pokémon não encontrado.
                Verifique o nome ou número digitado.
            </p>
        `;
        loadMoreButton.style.display = "none";
    } finally {
        isLoading = false;
        atualizarBotoesCarregando(false);
    }
}

function mostrarTodos() {
    if (isLoading) {
        return;
    }

    activeMode = "list";
    pokemonContainer.innerHTML = "";
    offset = 0;
    searchInput.value = "";
    loadMoreButton.style.display = "block";
    buscarPokemon();
}

searchButton.addEventListener("click", pesquisarPokemon);

searchInput.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        pesquisarPokemon();
    }
});

clearSearchButton.addEventListener("click", mostrarTodos);
loadMoreButton.addEventListener("click", buscarPokemon);

buscarPokemon();