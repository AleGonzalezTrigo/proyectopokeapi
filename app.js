/**
 * PROYECTO POKEMON - app.js
 */

// Variable global para la colección (Ejercicio 4)
let coleccionPokemon = [];

/**
 * Ejercicio 1: Buscar y mostrar información con FETCH y ASYNC/AWAIT
 * (Se comenta o se intercambia con el Ejercicio 2 según se necesite)
 */
async function buscarPokemon() {
    const pokemonName = document.getElementById('pokemon-input').value.toLowerCase().trim();
    const resultSection = document.getElementById('result-section');
    const pokemonData = document.getElementById('pokemon-data');

    if (!pokemonName) return alert("Por favor, escribe un nombre.");

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        
        if (!response.ok) throw new Error("Pokémon no encontrado");

        const data = await response.json();
        renderizarPokemon(data);

    } catch (error) {
        pokemonData.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        resultSection.classList.remove('hidden');
    }
}

/**
 * Ejercicio 2: Integración con Promesas (Then/Catch)
 * Sustituye la lógica anterior para practicar promesas puras.
 */
function buscarPokemonPromesa() {
    const pokemonName = document.getElementById('pokemon-input').value.toLowerCase().trim();
    const pokemonData = document.getElementById('pokemon-data');
    const resultSection = document.getElementById('result-section');

    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        .then(response => {
            if (!response.ok) throw new Error("El Pokémon no fue encontrado.");
            return response.json();
        })
        .then(data => {
            renderizarPokemon(data);
        })
        .catch(error => {
            pokemonData.innerHTML = `<p style="color: red;">${error.message}</p>`;
            resultSection.classList.remove('hidden');
        });
}

/**
 * Ejercicio 3: Buscar con jQuery AJAX
 */
function buscarPokemonJQueryAJAX() {
    const pokemonName = $('#pokemon-input').val().toLowerCase().trim();

    $.ajax({
        url: `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
        method: 'GET',
        success: function(data) {
            renderizarPokemon(data);
        },
        error: function() {
            $('#pokemon-data').html('<p style="color: red;">Pokémon no encontrado (jQuery).</p>');
            $('#result-section').removeClass('hidden');
        }
    });
}

/**
 * Función Auxiliar para pintar el Pokémon en el DOM (Usada por todos los ejercicios)
 */
function renderizarPokemon(pokemon) {
    const pokemonData = document.getElementById('pokemon-data');
    const resultSection = document.getElementById('result-section');

    pokemonData.innerHTML = `
        <div class="pokemon-card">
            <h3>${pokemon.name.toUpperCase()} (ID: ${pokemon.id})</h3>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <br>
            <button onclick="agregarAColeccion('${pokemon.name}', '${pokemon.sprites.front_default}')">
                Agregar a la colección
            </button>
        </div>
    `;
    resultSection.classList.remove('hidden');
}

/**
 * Ejercicio 4: Colección de Pokémon
 */
function agregarAColeccion(nombre, sprite) {
    const existe = coleccionPokemon.some(p => p.nombre === nombre);
    
    if (!existe) {
        coleccionPokemon.push({ nombre, sprite });
        alert(`${nombre} ha sido añadido a tu colección.`);
    } else {
        alert("Ya tienes a este Pokémon.");
    }
}

function verColeccion() {
    const collectionSection = document.getElementById('collection-section');
    const collectionList = document.getElementById('collection-list');
    
    collectionList.innerHTML = ''; // Limpiar lista
    collectionSection.classList.remove('hidden');

    if (coleccionPokemon.length === 0) {
        collectionList.innerHTML = '<p>Aún no has capturado ningún Pokémon.</p>';
    }

    coleccionPokemon.forEach(p => {
        const item = document.createElement('div');
        item.innerHTML = `
            <img src="${p.sprite}" title="${p.nombre}" style="width: 80px;">
            <p>${p.nombre}</p>
        `;
        collectionList.appendChild(item);
    });
}

// --- EVENT LISTENERS ---

// Para Ejercicio 1 o 2 (Javascript Puro):
document.getElementById('search-btn').addEventListener('click', buscarPokemon);

// Para Ejercicio 3 (jQuery) - Descomentar si prefieres usar jQuery:
/*
$(document).ready(function(){
    $('#search-btn').off('click').on('click', buscarPokemonJQueryAJAX);
});
*/

// Botón Ver Colección
document.getElementById('view-collection-btn').addEventListener('click', verColeccion);