
function fetchPokemon(){

    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const localCache = localStorage.getItem(pokemonName);
    const imgElement = document.getElementById("pokemonImage");
    const pokemonSound = document.getElementById("pokemonAudio");
    const nameEle = document.getElementById("pokemonName");

    const move1 = document.getElementById("move1");
    const move2 = document.getElementById("move2");
    const move3 = document.getElementById("move3");
    const move4 = document.getElementById("move4");

    if(localCache){
        console.log("loaded from cahce");
        const cacheData = JSON.parse(localCache);
        listMoves(cacheData);

        nameEle.textContent= cacheData.name;

        const pokemonImage = cacheData.sprites.front_default;
        imgElement.src = pokemonImage;

        pokemonSound.src = `https://play.pokemonshowdown.com/audio/cries/${cacheData.name}.mp3`;
        pokemonSound.load();
        
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        .then(response => {
            if(!response.ok){
                throw new Error("couldnt fetch resource");
            }
            return response.json();
        })
        .then(data =>{
            console.log(data)
            localStorage.setItem(pokemonName,JSON.stringify(data));

            nameEle.textContent = data.name;
            
            const pokemonImage = data.sprites.front_default;
            imgElement.src = pokemonImage;
            imgElement.style.display = "block";

            pokemonSound.src = `https://play.pokemonshowdown.com/audio/cries/${data.name}.mp3`;
            pokemonSound.load();

            listMoves(data);

        })
        .catch(error => console.error(error));
}


function listMoves(moveData){
    const moveList =[
        document.getElementById("move1"),
        document.getElementById("move2"),
        document.getElementById("move3"),
        document.getElementById("move4"),
    ];


    for(let i = 0; i < moveList.length; i++){
        moveList[i].innerHTML = "";
    }

    for(let i = 0; i < moveData.moves.length; i++){
        const nameOfMove = moveData.moves[i].move.name;
        for(let j = 0; j < moveList.length; j++){
            const moveChoice = document.createElement('option');
            moveChoice.value = nameOfMove;
            moveChoice.textContent = nameOfMove;
            moveList[j].appendChild(moveChoice);
        }
    } 
}

function addPokemonToTeam(){
    const pokemonName = document.getElementById("pokemonName").value;
    const pokemonImage = document.getElementById("pokemonImage").src;

    const move1 = document.getElementById("move1").value;
    const move2 = document.getElementById("move2").value;
    const move3 = document.getElementById("move3").value;
    const move4 = document.getElementById("move4").value;

    const addToTeam = document.getElementById("addToTeam");

    const createTeam = document.createElement("div");
    createTeam.classList.add("teamFormat");

    const pokemonNameTeam = document.createElement("h2");
    pokemonNameTeam.textContent = pokemonName;
    const pokemonImageTeam = document.createElement("img");
    pokemonImageTeam.src = pokemonImage;

    const team = document.createElement("ul");
    const moves = [move1, move2, move3, move4];

    for(let i = 0; i < moves.length; i++){
        const teamList = document.createElement("li");
        teamList.textContent = moves[i];
        team.appendChild(teamList);
    }

    createTeam.appendChild(pokemonNameTeam);
    createTeam.appendChild(pokemonImageTeam);
    createTeam.appendChild(team);


    addToTeam.appendChild(createTeam);



}