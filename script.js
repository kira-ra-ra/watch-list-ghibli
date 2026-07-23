// document.querySelector("#cards").innerHTML = `
//     <div class="card">
//       <img class="card-photo" src="https://i.pinimg.com/736x/d1/2c/ad/d12cadc3f62500594821be0278aef5a8.jpg" alt="my neighbour Totoro">
//       <div class="card-info">
//         <div class="card-title"> <a href="https://www.netflix.com/it-en/title/60032294" target="_blank">my neighbour Totoro</a></div>
//         <div class="card-genre">action</div>
//         <div class="card-stars">⭐⭐⭐⭐⭐</div>
//       </div>
//       <div class="card-status status-watched">Переглянуто</div>
//     </div>
//   `;
// const movie = {
//   title: "spirited away",
//   genre: "action",
//   rating: "⭐⭐⭐⭐⭐",
//   status: "Переглянуто2",
//   link: "https://uakinogo.org/4403-unesennye-prizrakami.html",
//   image:
//     "https://i.pinimg.com/736x/93/6b/c2/936bc2c8a46385dddd69ecaa1fe1d2d5.jpg",
// };
// document.querySelector("#cards").innerHTML += `
//     <div class="card">
//       <img class="card-photo" src="${movie.image}" alt="${movie.title}">
//       <div class="card-info">
//         <div class="card-title"> <a href="${movie.link}" target="_blank">${movie.title}</a></div>
//         <div class="card-genre">${movie.genre}</div>
//         <div class="card-stars">${movie.rating}</div>
//       </div>
//       <div class="card-status status-watched">${movie.status}</div>
//     </div>
//   `;
const films = [
  {
    title: "My Neighbor Totoro",
    director: "Hayao Miyazaki",
    stars: 5,
    status: "Переглянуто",
    image: "https://i.pinimg.com/736x/d1/2c/ad/d12cadc3f62500594821be0278aef5a8.jpg",
    link: "https://www.netflix.com/it-en/title/60032294",
  },
  {
    title: "Spirited Away",
    director: "Hayao Miyazaki",
    stars: 5,
    status: "Переглянуто",
    image: "https://i.pinimg.com/736x/93/6b/c2/936bc2c8a46385dddd69ecaa1fe1d2d5.jpg",
    link: "https://uakinogo.org/4403-unesennye-prizrakami.html",
  },
  {
    title: "Howl's Moving Castle ",
    director: "Hayao Miyazaki",
    stars: 5,
    status: "Переглянуто",
    image: "https://i.pinimg.com/vwebp/1200x/46/f9/55/46f9552430ea825fe01527f501f78393.webp",
    link: "https://uakinogo.org/4403-unesennye-prizrakami.html",
  },
   {
    title: "•	Kiki's Delivery Service  ",
    director: "Hayao Miyazaki",
    stars: 5,
    status: "Дивлюся",
    image: "https://i.pinimg.com/1200x/00/8d/46/008d46ace95658aa8141c23b5612f5c9.jpg",
    link: "https://uakino.best/animeukr/anime-solo/2162-vdmina-ekspres-poshta-vdmacka-sluzhba-dostavki.html",
  },
  {
    title: "Princess Mononoke   ",
    director: "Hayao Miyazaki",
    stars: 5,
    status: "хочу подивитися",
    image: "https://i.pinimg.com/vwebp/736x/62/1f/a3/621fa391eb10f4196393f684ccb5175d.webp",
    link: "https://uakinogo.io/anime/31974-princessa-mononoke.html",
  },
   {
    title: "The Boy and the Heron",
    director: "Hayao Miyazaki",
    stars: 5,
    status: "хочу подивитися",
    image: "https://i.pinimg.com/vwebp/1200x/c7/38/cc/c738cc7f1672bd0c71f6624e35f3476b.webp",
    link: " https://uakinogo.tv/109307--malchik-i-ptica.html",
  },
   {
    title: "Ponyo",
    director: "Hayao Miyazaki",
    stars: 5,
    status: "Переглянуто",
    image: "https://i.pinimg.com/vwebp/1200x/53/9a/e3/539ae3093d3f6b120a69000f0ff37d21.webp",
    link: " https://uakinogo.org/4371-rybka-pono-na-utese.html",
  },
];
function renderstars(count) {
  let stars = "";
  for (let i =0; i < count; i++) {
    stars += "⭐";
  }
  return stars;
}
function addStatus(status) {
  if (status === "Переглянуто") {
    return "status-watched";
    
  }
  if (status === "Дивлюся") {
    return "status-watching";
  }
  return "status-want";
}
let currentSearch = "";
 let currentFilter = "all";
function renderFilms() {
  document.querySelector("#cards").innerHTML = ""; // Clear the container
  for (const film of films) {
    const matchSearch = film.title.toLowerCase().includes(currentSearch.toLowerCase());
    let matchFilter;
      if (currentFilter === "all") {
        matchFilter = true;
      } else {
        matchFilter = film.status === currentFilter;
      }
    if (!matchSearch) continue;
    if (!matchFilter) continue;
  document.querySelector("#cards").innerHTML += `
    <div class="card">
      <img class="card-photo" src="${film.image}" alt="${film.title}">
      <div class="card-info">
        <div class="card-title"> <a href="${film.link}" target="_blank">${film.title}</a></div>
        <div class="card-director">${film.director}</div>
        <div class="card-stars">${renderstars(film.stars)}</div>
      </div>
      <div class="card-status ${addStatus(film.status)}">${film.status}</div>
    </div>
  `;  
  }
}
renderFilms();
 const searchField = document.getElementById("search");
searchField.addEventListener('input', (event) => {
   currentSearch= searchField.value;
    renderFilms();
    // You can add filtering logic here if needed
    });
      const btnAll      = document.querySelector('#btn-all');
  const btnWatched  = document.querySelector('#btn-watched');
  const btnWatching = document.querySelector('#btn-watching');
  const btnWant     = document.querySelector('#btn-want');
  function setActiveButton(activeButton) {
    btnAll.classList.remove('active');
    btnWatched.classList.remove('active');
    btnWatching.classList.remove('active');
    btnWant.classList.remove('active');
    activeButton.classList.add('active');
  }
  btnAll.addEventListener('click', function () {
    currentFilter = "all";
    setActiveButton(btnAll);
    renderFilms();
  });
   btnWatched.addEventListener('click', function () {
    currentFilter = "Переглянуто";
    setActiveButton(btnWatched);
    renderFilms();
  });
   btnWatching.addEventListener('click', function () {
    currentFilter = "Дивлюся";
    setActiveButton(btnWatching);
    renderFilms ();
  });
   btnWant.addEventListener('click', function () {
    currentFilter = "хочу подивитися";
    setActiveButton(btnWant);
    renderFilms();
      });