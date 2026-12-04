import "./App.css";
import { useState, useEffect } from "react";

const pokemons = [
  { id: 1, name: "Bulbasaur", type: "Grass", hp: 45, attack: 49 },
  { id: 4, name: "Charmander", type: "Fire", hp: 39, attack: 52 },
  { id: 7, name: "Squirtle", type: "Water", hp: 44, attack: 48 },
  { id: 25, name: "Pikachu", type: "Electric", hp: 35, attack: 55 },
  { id: 6, name: "Charizard", type: "Fire", hp: 78, attack: 84 },
  { id: 9, name: "Blastoise", type: "Water", hp: 79, attack: 83 },
  { id: 3, name: "Venusaur", type: "Grass", hp: 80, attack: 82 },
  { id: 150, name: "Mewtwo", type: "Psychic", hp: 106, attack: 110 },
  { id: 39, name: "Jigglypuff", type: "Normal", hp: 115, attack: 45 },
  { id: 143, name: "Snorlax", type: "Normal", hp: 160, attack: 110 },
  { id: 94, name: "Gengar", type: "Ghost", hp: 60, attack: 65 },
  { id: 131, name: "Lapras", type: "Water", hp: 130, attack: 85 },
  { id: 133, name: "Eevee", type: "Normal", hp: 55, attack: 55 },
  { id: 149, name: "Dragonite", type: "Dragon", hp: 91, attack: 134 },
  { id: 59, name: "Arcanine", type: "Fire", hp: 90, attack: 110 },
  { id: 65, name: "Alakazam", type: "Psychic", hp: 55, attack: 50 },
  { id: 68, name: "Machamp", type: "Fighting", hp: 90, attack: 130 },
  { id: 76, name: "Golem", type: "Rock", hp: 80, attack: 120 },
  { id: 130, name: "Gyarados", type: "Water", hp: 95, attack: 125 },
  { id: 148, name: "Dragonair", type: "Dragon", hp: 61, attack: 84 },
];

const typeColors = {
  Grass: "#b7d3a0",
  Fire: "#f2b07e",
  Water: "#a6c8e4",
  Electric: "#f3dc84",
  Psychic: "#eab0c6",
  Normal: "#d9d0c1",
  Ghost: "#bcaed3",
  Dragon: "#a9b0e0",
  Rock: "#cdbb8f",
  Fighting: "#dd9d8f",
};

const types = ["All", ...Object.keys(typeColors)];

const StatBar = ({ label, value }) => (
  <div className="stat">
    <span>{label}</span>
    <div className="track">
      <div className="fill" style={{ width: `${(value / 160) * 100}%` }} />
    </div>
    <span>{value}</span>
  </div>
);

export default function App() {
  const [type, setType] = useState("All");
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!selectedPokemon) return; // pop-up is closed: do nothing

    fetch(`https://pokeapi.co/api/v2/pokemon-species/${selectedPokemon.id}`)
      .then((response) => response.json())
      .then((data) => {
        const entry = data.flavor_text_entries.find(
          (item) => item.language.name === "en",
        );
        const text = entry.flavor_text
          .replace(/POKéMON/g, "Pokémon")
          .replace(/\s+/g, " ");
        setDescription(text);
      });
  }, [selectedPokemon]);

  const visiblePokemons = pokemons.filter(
    (pokemon) => type === "All" || pokemon.type === type,
  );

  return (
    <main className="poster">
      <h1>My pokémon collection</h1>

      <div className="filters">
        {types.map((t) => (
          <button
            key={t}
            className={t === type ? "active" : ""}
            onClick={() => setType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="sheet">
        <section className="frame">
          {visiblePokemons.map((pokemon, index) => (
            <button
              className="pokemon-item"
              key={pokemon.id}
              onClick={() => setSelectedPokemon(pokemon)}
              aria-label={`View ${pokemon.name}`}
            >
              <span className="number">{index + 1}.</span>

              <div
                className={`pokeball variant-${index % 8}`}
                style={{
                  "--ball-color": typeColors[pokemon.type],
                }}
              >
                <span className="ball-decoration" />
                <span className="ball-band" />
                <span className="ball-button">
                  <span />
                </span>
                <span className="ball-shine" />
              </div>
              <span className="ball-name">{pokemon.name}</span>
            </button>
          ))}
        </section>
      </div>

      <footer>
        <p>Developped as part of Yan Holtz's DataViz course</p>
        <p>
          {" "}
          Inspired by{" "}
          <a href="https://www.etsy.com/shop/JDelaneyDoodles">
            JDelaneyDoodles
          </a>
        </p>
      </footer>

      {selectedPokemon && (
        <div className="modal-overlay" onClick={() => setSelectedPokemon(null)}>
          <div
            className="pokemon-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedPokemon.name} details`}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedPokemon(null)}
              aria-label="Close details"
            >
              x
            </button>

            <span className="modal-number">
              NO. {String(selectedPokemon.id).padStart(3, "0")}
            </span>

            <img
              className="pokemon-image"
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${selectedPokemon.id}.png`}
              alt={selectedPokemon.name}
            />

            <h2>{selectedPokemon.name}</h2>

            <span
              className="type-label"
              style={{
                backgroundColor: typeColors[selectedPokemon.type],
              }}
            >
              {selectedPokemon.type}
            </span>

            <div className="pokemon-stats">
              <StatBar label="HP" value={selectedPokemon.hp} />

              <StatBar label="ATK" value={selectedPokemon.attack} />
            </div>

            <p className="modal-description">{description}</p>
          </div>
        </div>
      )}
    </main>
  );
}
