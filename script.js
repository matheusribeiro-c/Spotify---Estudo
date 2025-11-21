 document.addEventListener("DOMContentLoaded", () => {
   
    const artistData = [
    {name: "Felipe Rodrigues", image:"./img/felipe.jpg"},
    {name: "Oficina G3", image:"./img/oficinag3.jpg"},
    {name: "Bethel church", image:"./img/bethel church.jpg"},
    {name: "Eli Soares", image:"./img/eli.jpg"},
    {name: "kirk Frankilin", image:"./img/kirk.jpg"},
    {name: "Mauro Henrique", image:"./img/mauro.jpg"},
    {name: "Mavericks", image:"./img/Mavericks.jpg"},
    {name: "Nivea Soares", image:"./img/niveasoares.jpg"},
    {name: "Thalles Roberto", image:"./img/tr.jpg"},
];
    const artistGrid = document.querySelector(".artists-grid")
    const albumsGrid = document.querySelector(".albums-grid")

    artistData.forEach(artist => {
        const artistCard = document.createElement("div")
        artistCard.classList.add("artist-card")
        artistCard.innerHTML =  `
        <img src="${artist.image}" alt="imagem do ${artist.name}">
        <div>
            <h3>${artist.name}</h3>
            <p>artista</p>
        </div>
        `
        artistGrid.appendChild(artistCard)

    })

 })


