// ── PROVIDED STARTER CODE — do not modify ──────────────────
async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response   = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data          = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement    = document.getElementById("pokemonSprite");

    imgElement.src           = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}

// ── TASK 2: handleSearch function ───────────────────────────
function handleSearch() {
  const input        = document.getElementById("pokemonName");
  const errorMessage = document.getElementById("errorMessage");
  const spriteImg    = document.getElementById("pokemonSprite");
  const spriteLabel  = document.getElementById("spriteLabel");

  const value = input.value; 

  // ── TASK 3: Validate the input ────────────────────────────
  if (value.trim() === "") {
    errorMessage.textContent = "⚠️ Please enter a Pokémon name before searching.";
    return; 
  }

  const validPattern = /^[a-zA-Z-]+$/;
  if (!validPattern.test(value.trim())) {
    errorMessage.textContent = "⚠️ Invalid characters! Pokémon names can only contain letters and hyphens ( - ).";
    return;
  }

  if (value.trim().length > 30) {
    errorMessage.textContent = "⚠️ Name is too long! Pokémon names must be 30 characters or fewer.";
    return;
  }

  // ── TASK 4: Clear previous results before new search ──────
  errorMessage.textContent   = "";        
  spriteImg.style.display    = "none";    
  spriteImg.src              = "";       
  spriteLabel.textContent    = "";      

  fetchData().then(() => {
    if (spriteImg.src && spriteImg.style.display === "block") {
      spriteLabel.textContent = value.trim().toLowerCase();
    }
  });
}

document.getElementById("searchBtn").addEventListener("click", handleSearch);