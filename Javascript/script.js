  //////////////////  Acordeon-01

function setMaxHeight(el) {
    if (!el) return;
    el.style.maxHeight = 'none';
    const h = el.scrollHeight;
    el.style.maxHeight = h + 'px';
  }
  function bubbleHeights(fromEl) {
    let p = fromEl.parentElement;
    while (p) {
      if (p.classList?.contains('accordion-content')) {
        const header = p.previousElementSibling;
        if (header && header.classList.contains('accordion-header') && header.classList.contains('active')) {
          setMaxHeight(p);
        }
      }
      p = p.parentElement;
    }
  }
  document.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const opening = !btn.classList.contains('active');
  
      btn.classList.toggle('active');
  
      if (opening) {
        setMaxHeight(content);
        bubbleHeights(content);
      } else {
        content.style.maxHeight = null;
        bubbleHeights(content);
      }
    });
  });
  const ro = new ResizeObserver(entries => {
    for (const entry of entries) {
      const el = entry.target;
      const header = el.previousElementSibling;
      if (header && header.classList.contains('accordion-header') && header.classList.contains('active')) {
        setMaxHeight(el);
        bubbleHeights(el);
      }
    }
  });
  document.querySelectorAll('.accordion-content').forEach(c => ro.observe(c));
  window.addEventListener('resize', () => {
    document.querySelectorAll('.accordion-header.active + .accordion-content')
      .forEach(setMaxHeight);
  });



  ////////////////// PLANTIlla

  const slots = document.querySelectorAll(".slot");
  let dragged = null;

  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("dragstart", e => {
      dragged = card;
      setTimeout(() => card.style.display = "none", 0);
    });

    card.addEventListener("dragend", e => {
      dragged.style.display = "flex";
      dragged = null;
    });
  });

  slots.forEach(slot => {
    slot.addEventListener("dragover", e => {
      e.preventDefault();
      slot.classList.add("over");
    });

    slot.addEventListener("dragleave", e => {
      slot.classList.remove("over");
    });

    slot.addEventListener("drop", e => {
      slot.classList.remove("over");
      if (slot.firstChild) {
        // Intercambiar cartas si ya hay una en el slot
        let temp = slot.firstChild;
        let parentDragged = dragged.parentNode;
        slot.replaceChild(dragged, temp);
        parentDragged.appendChild(temp);
      } else {
        slot.appendChild(dragged);
      }
    });
  });



//////////////////////////////////////////


const associations = [
  {
    name: "UEFA",
    img: "https://i.postimg.cc/XJZx0mFw/uefa.png",
    countries: [
      {
        name: "España",
        img: "https://i.postimg.cc/ZYBDkBF1/espa-a.png",
        clubs: [
          { name: "Athletic Club", img: "https://i.ibb.co/bMsFNRp5/espa-a-athetic.png", link: "https://realmadrid.com" },
          { name: "Atletico Madrid", img: "https://i.ibb.co/39495Tzb/espa-a-atleticomadrid.png", link: "https://realmadrid.com" },
          { name: "Barcelona", img: "https://i.ibb.co/gZKPbQBr/espa-a-barcelona.png", link: "https://realmadrid.com" },
          { name: "Celta de Vigo", img: "https://i.ibb.co/gFvhyVQ8/espa-a-celtavigo.png", link: "https://realmadrid.com" },
          { name: "Deportivo Alavés", img: "https://i.ibb.co/r2tC6Ssf/espa-a-deportivoalaves.png", link: "https://realmadrid.com" },
          { name: "Espanyol", img: "https://i.ibb.co/0pJkX4ht/espa-a-espanyol.png", link: "https://realmadrid.com" },
          { name: "Getafe", img: "https://i.ibb.co/N6dtXmLh/espa-a-getafe.png", link: "https://realmadrid.com" },
          { name: "Girona", img: "https://i.ibb.co/G4Fp0Q3r/espa-a-girona.png", link: "https://realmadrid.com" },
          { name: "Mallorca", img: "https://i.ibb.co/qMWh0Znm/espa-a-mallorca.png", link: "https://realmadrid.com" },
          { name: "Osasuna", img: "https://i.ibb.co/9kq6mbLB/espa-a-osasuna.png", link: "https://realmadrid.com" },
          { name: "Rayo Vallecano", img: "https://i.ibb.co/qLRz1G5w/espa-a-rayovallecano.png", link: "https://realmadrid.com" },
          { name: "Real Betis", img: "https://i.ibb.co/BHkHYp7R/espa-a-realbetis.png", link: "https://realmadrid.com" },
          { name: "Real Madrid", img: "https://i.ibb.co/7JCgfybT/espa-a-realmadrid.png", link: "https://realmadrid.com" },
          { name: "Real Sociedad", img: "https://i.ibb.co/JW3XQzh3/espa-a-realsociedad.png", link: "https://fcbarcelona.com" },
          { name: "Sevilla", img: "https://i.ibb.co/YTt90xKH/espa-a-sevilla.png", link: "https://realmadrid.com" },
          { name: "Valencia", img: "https://i.ibb.co/QjKYHRZj/espa-a-valencia.png", link: "https://realmadrid.com" },
          { name: "Villareal", img: "https://i.ibb.co/qL82H8VH/espa-a-villareal.png", link: "https://fcbarcelona.com" }
        ]
      },
      {
        name: "Inglaterra",
        img: "https://i.ibb.co/Wy2M3KK/alemania.png",
        clubs: [
          { name: "Manchester United", img: "https://i.ibb.co/N6dtXmLh/espa-a-getafe.png", link: "https://manutd.com" },
          { name: "Liverpool", img: "https://i.ibb.co/qMWh0Znm/espa-a-mallorca.png", link: "https://liverpoolfc.com" }
        ]
      }
    ]
  },
  {
    name: "CONMEBOL",
    img: "https://i.ibb.co/LXt8SSg8/conmebol.png",
    countries: [
      {
        name: "Argentina",
        img: "https://i.ibb.co/LZZdYcQ/chile.png",
        clubs: [
          { name: "Boca Juniors", img: "https://i.ibb.co/gMYpV2N1/alemania-bayernmunich.png", link: "https://bocajuniors.com" },
          { name: "River Plate", img: "https://i.ibb.co/N6sFrPZP/alemania-bvb.png", link: "https://riverplate.com" }
        ]
      },
      {
        name: "Brasil",
        img: "https://i.ibb.co/LDGBcP5b/bolivia.png",
        clubs: [
          { name: "Flamengo", img: "https://i.ibb.co/79fPjbN/alemania-unionberlin.png", link: "https://flamengo.com" },
          { name: "Palmeiras", img: "https://i.ibb.co/Cpt0FMHv/alemania-augsburgo.png", link: "https://palmeiras.com" }
        ]
      }
    ]
  }
];

// Índices actuales
let assocIndex = 0;
let countryIndex = 0;
let clubIndex = 0;

// Inicialización
function init() {
  updateAssociation();
  updateCountry();
  updateClub();
}

// Cambiar Asociación
function changeAssociation(step) {
  assocIndex = (assocIndex + step + associations.length) % associations.length;
  countryIndex = 0; // resetear país
  clubIndex = 0; // resetear club
  updateAssociation();
  updateCountry();
  updateClub();
}

// Cambiar País
function changeCountry(step) {
  const countries = associations[assocIndex].countries;
  countryIndex = (countryIndex + step + countries.length) % countries.length;
  clubIndex = 0; // resetear club
  updateCountry();
  updateClub();
}

// Cambiar Club
function changeClub(step) {
  const clubs = associations[assocIndex].countries[countryIndex].clubs;
  clubIndex = (clubIndex + step + clubs.length) % clubs.length;
  updateClub();
}

// Actualizar Asociación
function updateAssociation() {
  const assoc = associations[assocIndex];
  document.getElementById("fifa-association-img").src = assoc.img;
  document.getElementById("fifa-association-name").textContent = assoc.name;
}

// Actualizar País
function updateCountry() {
  const country = associations[assocIndex].countries[countryIndex];
  document.getElementById("fifa-country-img").src = country.img;
  document.getElementById("fifa-country-name").textContent = country.name;
}

// Actualizar Club
function updateClub() {
  const club = associations[assocIndex].countries[countryIndex].clubs[clubIndex];
  document.getElementById("fifa-club-img").src = club.img;
  document.getElementById("fifa-club-name").textContent = club.name;
  document.getElementById("fifa-select-btn").href = club.link;
}

// Iniciar al cargar
window.onload = init;
