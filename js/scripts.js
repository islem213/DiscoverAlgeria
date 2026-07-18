/*
  Last update : 25/01/2026
*/

const tourismData = {
  "01": [ // Adrar
    { name: "Ksar Tamentit", url: "https://www.google.com/maps/search/Ksar+Tamentit+Adrar" },
    { name: "Ksar Ighzer", url: "https://www.google.com/maps/search/Ksar+Ighzer+Adrar" },
    { name: "The Foggaras (Irrigation)", url: "https://www.google.com/maps/search/Foggaras+Adrar" },
    { name: "Ksar Ouled Said", url: "https://www.google.com/maps/search/Ksar+Ouled+Said+Adrar" }
  ],
  "02": [ // Chlef
    { name: "Ténès Old Casbah", url: "https://www.google.com/maps/search/Old+Casbah+Tenes+Chlef" },
    { name: "Sidi Marouane Lighthouse", url: "https://www.google.com/maps/search/Sidi+Marouane+Lighthouse+Chlef" },
    { name: "Beni Haoua Beach", url: "https://www.google.com/maps/search/Beni+Haoua+Beach+Chlef" }
  ],
  "03": [ // Laghouat
    { name: "Kourdane Palace", url: "https://www.google.com/maps/search/Kourdane+Palace+Laghouat" },
    { name: "Ain Madhi Ksar", url: "https://www.google.com/maps/search/Ain+Madhi+Laghouat" },
    { name: "El Ghicha Rock Art", url: "https://www.google.com/maps/search/El+Ghicha+Rock+Art+Laghouat" }
  ],
  "04": [ // Oum El Bouaghi
    { name: "Sigus Archaeological Site", url: "https://www.google.com/maps/search/Sigus+Archaeological+Site" },
    { name: "Guerrah El Guellif", url: "https://www.google.com/maps/search/Guerrah+El+Guellif" }
  ],
  "05": [ // Batna
    { name: "Timgad Roman Ruins", url: "https://www.google.com/maps/search/Timgad+Ruins+Batna" },
    { name: "Ghoufi Balconies", url: "https://www.google.com/maps/search/Ghoufi+Balconies+Batna" },
    { name: "Medracen Royal Tomb", url: "https://www.google.com/maps/search/Medracen+Tomb+Batna" }
  ],
  "06": [ // Bejaia
    { name: "Yemma Gouraya", url: "https://www.google.com/maps/search/Yemma+Gouraya+Bejaia" },
    { name: "Cap Carbon Lighthouse", url: "https://www.google.com/maps/search/Cap+Carbon+Bejaia" },
    { name: "Kefrida Waterfalls", url: "https://www.google.com/maps/search/Kefrida+Waterfalls+Bejaia" },
    { name: "Aokas Cave", url: "https://www.google.com/maps/search/Aokas+Cave+Bejaia" }
  ],
  "07": [ // Biskra
    { name: "El Kantara Gorges", url: "https://www.google.com/maps/search/El+Kantara+Biskra" },
    { name: "Sidi Okba Mosque", url: "https://www.google.com/maps/search/Sidi+Okba+Mosque+Biskra" },
    { name: "Hammam Essalihine", url: "https://www.google.com/maps/search/Hammam+Essalihine+Biskra" }
  ],
  "08": [ // Bechar
    { name: "Taghit Old Ksar", url: "https://www.google.com/maps/search/Taghit+Old+Ksar+Bechar" },
    { name: "Kenadsa Ksar", url: "https://www.google.com/maps/search/Kenadsa+Bechar" }
  ],
  "09": [ // Blida
    { name: "Chrea National Park", url: "https://www.google.com/maps/search/Chrea+National+Park+Blida" },
    { name: "Shiffa Gorges", url: "https://www.google.com/maps/search/Shiffa+Gorges+Blida" }
  ],
  "10": [ // Bouira
    { name: "Tikjda Mountain Resort", url: "https://www.google.com/maps/search/Tikjda+Bouira" },
    { name: "Lalla Khedidja Peak", url: "https://www.google.com/maps/search/Lalla+Khedidja+Bouira" }
  ],
  "11": [ // Tamanrasset
    { name: "Assekram (Hoggar)", url: "https://www.google.com/maps/search/Assekram+Tamanrasset" },
    { name: "Hermitage of Charles de Foucauld", url: "https://www.google.com/maps/search/Hermitage+Foucauld+Tamanrasset" }
  ],
  "12": [ // Tebessa
    { name: "Caracalla Arch", url: "https://www.google.com/maps/search/Caracalla+Arch+Tebessa" },
    { name: "Byzantine Wall", url: "https://www.google.com/maps/search/Byzantine+Wall+Tebessa" }
  ],
  "13": [ // Tlemcen
    { name: "Mechouar Palace", url: "https://www.google.com/maps/search/Mechouar+Palace+Tlemcen" },
    { name: "Mansourah Minaret", url: "https://www.google.com/maps/search/Mansourah+Ruins+Tlemcen" },
    { name: "Beni Add Caves", url: "https://www.google.com/maps/search/Beni+Add+Caves+Tlemcen" },
    { name: "Sidi Boumediene Mosque", url: "https://www.google.com/maps/search/Sidi+Boumediene+Tlemcen" }
  ],
  "14": [ // Tiaret
    { name: "Jedars Tombs", url: "https://www.google.com/maps/search/Jedars+Tombs+Tiaret" },
    { name: "Ibn Khaldoun Cave", url: "https://www.google.com/maps/search/Ibn+Khaldoun+Cave+Tiaret" }
  ],
  "15": [ // Tizi Ouzou
    { name: "Tigzirt Roman Ruins", url: "https://www.google.com/maps/search/Tigzirt+Ruins+Tizi+Ouzou" },
    { name: "Azzefoun Coast", url: "https://www.google.com/maps/search/Azzefoun+Tizi+Ouzou" },
    { name: "Djurdjura National Park", url: "https://www.google.com/maps/search/Djurdjura+National+Park" }
  ],
  "16": [ // Algiers
    { name: "Casbah of Algiers", url: "https://www.google.com/maps/search/Casbah+Algiers" },
    { name: "Maqam Echahid", url: "https://www.google.com/maps/search/Maqam+Echahid+Algiers" },
    { name: "Hamma Botanical Garden", url: "https://www.google.com/maps/search/Jardin+d'Essai+du+Hamma" },
    { name: "Notre Dame d'Afrique", url: "https://www.google.com/maps/search/Notre+Dame+Afrique+Algiers" },
    { name: "Great Mosque of Algiers", url: "https://www.google.com/maps/search/Djamaa+el+Djazair" }
  ],
  "17": [ // Djelfa
    { name: "Rock Art of Zaccar", url: "https://www.google.com/maps/search/Rock+Art+Zaccar+Djelfa" },
    { name: "Charef Forest", url: "https://www.google.com/maps/search/Charef+Forest+Djelfa" }
  ],
  "18": [ // Jijel
    { name: "The Wonderful Caves", url: "https://www.google.com/maps/search/Wonderful+Caves+Jijel" },
    { name: "Grand Phare Lighthouse", url: "https://www.google.com/maps/search/Grand+Phare+Jijel" },
    { name: "Beni Belaid Beach", url: "https://www.google.com/maps/search/Beni+Belaid+Beach+Jijel" }
  ],
  "19": [ // Setif
    { name: "Djemila (Cuicul) Ruins", url: "https://www.google.com/maps/search/Djemila+Ruins+Setif" },
    { name: "Ain El Fouara Fountain", url: "https://www.google.com/maps/search/Ain+El+Fouara+Setif" }
  ],
  "20": [ // Saida
    { name: "Tiferet Waterfalls", url: "https://www.google.com/maps/search/Tiferet+Waterfall+Saida" },
    { name: "Hammam Rabi", url: "https://www.google.com/maps/search/Hammam+Rabi+Saida" }
  ],
  "21": [ // Skikda
    { name: "Jeanne d'Arc Beach", url: "https://www.google.com/maps/search/Larbi+Ben+M'hidi+Beach+Skikda" },
    { name: "Stora Port", url: "https://www.google.com/maps/search/Stora+Port+Skikda" }
  ],
  "22": [ // Sidi Bel Abbes
    { name: "Sidi M'hamed El Bouhali", url: "https://www.google.com/maps/search/Sidi+Mhamed+El+Bouhali" },
    { name: "Tessala Mountains", url: "https://www.google.com/maps/search/Tessala+Mountains" }
  ],
"23": [ // Annaba
    { 
      name: "Seraïdi and its Forests", 
      url: "https://www.google.com/maps/search/Seraïdi+Forests+Annaba" 
    },
    { 
      name: "Ain Barbar", 
      url: "https://www.google.com/maps/search/Ain+Barbar+Annaba" 
    },
    { 
      name: "Hôtel El Mountazah", 
      url: "https://www.google.com/maps/search/Hotel+El+Mountazah+Seraidi" 
    },
    { 
      name: "Seraïdi Waterfalls", 
      url: "https://www.google.com/maps/search/Cascades+Seraidi+Annaba" 
    },
    { 
      name: "Chetaïbi", 
      url: "https://www.google.com/maps/search/Chetaïbi+Annaba" 
    },
    { 
      name: "Carrière Beach (Seraïdi)", 
      url: "https://www.google.com/maps/search/Plage+Carrière+Seraïdi" 
    },
    { 
      name: "Museum of Antiquities", 
      url: "https://www.google.com/maps/search/Musée+d'Hippone+Annaba" 
    },
    { 
      name: "Sidi Bou Merouane Mosque", 
      url: "https://www.google.com/maps/search/Mosquée+Sidi+Bou+Merouane+Annaba" 
    },
    { 
      name: "Zaouia of Sidi Brahim", 
      url: "https://www.google.com/maps/search/Zaouia+Sidi+Brahim+Annaba" 
    },
    { 
      name: "Ras El Hamra Lighthouse", 
      url: "https://www.google.com/maps/search/Phare+Ras+El+Hamra+Annaba" 
    },
    { 
      name: "Old Town (La Place d'Armes)", 
      url: "https://www.google.com/maps/search/Place+d'Armes+Annaba" 
    },
    { 
      name: "Annaba Corniche and Beach", 
      url: "https://www.google.com/maps/search/Corniche+Annaba" 
    },
    { 
      name: "Sidi Achour Amusement Park (Farouk Land)", 
      url: "https://www.google.com/maps/search/Farouk+Land+Annaba" 
    },
    { 
      name: "Basilica of Saint Augustine & Hippo Regius Ruins", 
      url: "https://www.google.com/maps/search/Basilique+Saint+Augustin+Annaba" 
    },
    { 
      name: "Kaf Omar Island (Chetaïbi)", 
      url: "https://www.google.com/maps/search/Île+Kaf+Omar+Chetaïbi" 
    }
  ],
  "24": [ // Guelma
    { name: "Hammam Meskhoutine", url: "https://www.google.com/maps/search/Hammam+Meskhoutine+Guelma" },
    { name: "Roman Theater", url: "https://www.google.com/maps/search/Roman+Theater+Guelma" }
  ],
  "25": [ // Constantine
    { name: "Sidi M'Cid Bridge", url: "https://www.google.com/maps/search/Sidi+MCid+Bridge+Constantine" },
    { name: "Ahmed Bey Palace", url: "https://www.google.com/maps/search/Ahmed+Bey+Palace+Constantine" },
    { name: "Emir Abdelkader Mosque", url: "https://www.google.com/maps/search/Emir+Abdelkader+Mosque+Constantine" }
  ],
  "26": [ // Medea
    { name: "Tamesguida Forest", url: "https://www.google.com/maps/search/Tamesguida+Medea" },
    { name: "Tibhirine Monastery", url: "https://www.google.com/maps/search/Tibhirine+Monastery+Medea" }
  ],
  "27": [ // Mostaganem
    { name: "Sidi Lakhdar Beach", url: "https://www.google.com/maps/search/Sidi+Lakhdar+Beach+Mostaganem" },
    { name: "Cap Ivi Lighthouse", url: "https://www.google.com/maps/search/Cap+Ivi+Lighthouse+Mostaganem" }
  ],
  "28": [ // M'Sila
    { name: "Beni Hammad Fort", url: "https://www.google.com/maps/search/Beni+Hammad+Fort+Msila" },
    { name: "Bou Saada Oasis", url: "https://www.google.com/maps/search/Bou+Saada+Msila" }
  ],
  "29": [ // Mascara
    { name: "Emir Abdelkader Mosque", url: "https://www.google.com/maps/search/Emir+Abdelkader+Mosque+Mascara" },
    { name: "Beni Chougrane Mountains", url: "https://www.google.com/maps/search/Beni+Chougrane+Mascara" }
  ],
  "30": [ // Ouargla
    { name: "Sahara Museum", url: "https://www.google.com/maps/search/Sahara+Museum+Ouargla" },
    { name: "Sidi Khouiled Oasis", url: "https://www.google.com/maps/search/Sidi+Khouiled+Ouargla" }
  ],
  "31": [ // Oran
    { name: "Fort Santa Cruz", url: "https://www.google.com/maps/search/Fort+Santa+Cruz+Oran" },
    { name: "Sidi El Houari District", url: "https://www.google.com/maps/search/Sidi+El+Houari+Oran" },
    { name: "Madagh Beach", url: "https://www.google.com/maps/search/Madagh+Beach+Oran" }
  ],
  "32": [ // El Bayadh
    { name: "Ksar El Abiodh Sidi Cheikh", url: "https://www.google.com/maps/search/El+Abiodh+Sidi+Cheikh" },
    { name: "Brezina Oasis", url: "https://www.google.com/maps/search/Brezina+El+Bayadh" }
  ],
  "33": [ // Illizi
    { name: "Tassili n'Ajjer National Park", url: "https://www.google.com/maps/search/Tassili+n'Ajjer+Illizi" },
    { name: "Djanet Oasis", url: "https://www.google.com/maps/search/Djanet+Illizi" }
  ],
  "34": [ // Bordj Bou Arreridj
    { name: "Kalaat Beni Abbas", url: "https://www.google.com/maps/search/Kalaat+Beni+Abbas" },
    { name: "Zemmouri Forest", url: "https://www.google.com/maps/search/Zemmouri+Forest" }
  ],
  "35": [ // Boumerdes
    { name: "Dellys Old Port", url: "https://www.google.com/maps/search/Dellys+Casbah+Boumerdes" },
    { name: "Figuier Beach", url: "https://www.google.com/maps/search/Figuier+Beach+Boumerdes" }
  ],
  "36": [ // El Tarf
    { name: "El Kala National Park", url: "https://www.google.com/maps/search/El+Kala+National+Park+El+Tarf" },
    { name: "Lake Tonga", url: "https://www.google.com/maps/search/Lake+Tonga+El+Tarf" }
  ],
  "37": [ // Tindouf
    { name: "Gara Djebilet", url: "https://www.google.com/maps/search/Gara+Djebilet+Tindouf" },
    { name: "Tindouf Museum", url: "https://www.google.com/maps/search/Tindouf+Museum" }
  ],
  "38": [ // Tissemsilt
    { name: "Theniet El Had Cedar Park", url: "https://www.google.com/maps/search/Theniet+El+Had+National+Park" },
    { name: "Ain Loutaya Falls", url: "https://www.google.com/maps/search/Ain+Loutaya+Tissemsilt" }
  ],
  "39": [ // El Oued
    { name: "City of a Thousand Domes", url: "https://www.google.com/maps/search/El+Oued+Souf" },
    { name: "Nakhla Oasis", url: "https://www.google.com/maps/search/Nakhla+Oasis+El+Oued" }
  ],
  "40": [ // Khenchela
    { name: "Hammam Essalihine (Roman Bath)", url: "https://www.google.com/maps/search/Hammam+Essalihine+Khenchela" },
    { name: "Chelia Peak", url: "https://www.google.com/maps/search/Djebel+Chelia+Khenchela" }
  ],
  "41": [ // Souk Ahras
    { name: "Thagaste Ruins (Madaure)", url: "https://www.google.com/maps/search/Madaure+Souk+Ahras" },
    { name: "Olive Tree of Saint Augustine", url: "https://www.google.com/maps/search/Olive+Tree+Saint+Augustine" }
  ],
  "42": [ // Tipaza
    { name: "Tipasa Roman Ruins", url: "https://www.google.com/maps/search/Tipaza+Archaeological+Park" },
    { name: "Royal Mauretanian Mausoleum", url: "https://www.google.com/maps/search/Tombeau+de+la+Chretienne+Tipaza" },
    { name: "Mount Chenoua", url: "https://www.google.com/maps/search/Mount+Chenoua+Tipaza" }
  ],
  "43": [ // Mila
    { name: "Sidi Ghanem Mosque", url: "https://www.google.com/maps/search/Sidi+Ghanem+Mosque+Mila" },
    { name: "Beni Haroun Dam", url: "https://www.google.com/maps/search/Beni+Haroun+Dam+Mila" }
  ],
  "44": [ // Ain Defla
    { name: "Miliana Old City", url: "https://www.google.com/maps/search/Miliana+Ain+Defla" },
    { name: "Emir Abdelkader Factory", url: "https://www.google.com/maps/search/Manufacture+Emir+Abdelkader" }
  ],
  "45": [ // Naama
    { name: "Ain Sefra Sand Dunes", url: "https://www.google.com/maps/search/Ain+Sefra+Dunes+Naama" },
    { name: "Tiout Oasis", url: "https://www.google.com/maps/search/Tiout+Oasis+Naama" }
  ],
  "46": [ // Ain Temouchent
    { name: "Beni Saf Port", url: "https://www.google.com/maps/search/Beni+Saf+Ain+Temouchent" },
    { name: "Rachgoun Island", url: "https://www.google.com/maps/search/Rachgoun+Island+Ain+Temouchent" }
  ],
  "47": [ // Ghardaia
    { name: "M'zab Valley (UNESCO)", url: "https://www.google.com/maps/search/Mzab+Valley+Ghardaia" },
    { name: "Beni Isguen Market", url: "https://www.google.com/maps/search/Beni+Isguen+Market+Ghardaia" },
    { name: "Zelfana Thermal Springs", url: "https://www.google.com/maps/search/Zelfana+Ghardaia" }
  ],
  "48": [ // Relizane
    { name: "Zidouri Cave", url: "https://www.google.com/maps/search/Zidouri+Cave+Relizane" },
    { name: "Mina Dam", url: "https://www.google.com/maps/search/Mina+Dam+Relizane" }
  ],
  // NEW WILAYAS (49-58)
  "49": [ { name: "Timimoun Ksar", url: "https://www.google.com/maps/search/Timimoun+Ksar" } ],
  "50": [ { name: "Bordj Badji Mokhtar Desert", url: "https://www.google.com/maps/search/Bordj+Badji+Mokhtar" } ],
  "51": [ { name: "Ouled Djellal Palm Groves", url: "https://www.google.com/maps/search/Ouled+Djellal" } ],
  "52": [ { name: "Beni Abbes Grand Erg", url: "https://www.google.com/maps/search/Beni+Abbes" } ],
  "53": [ { name: "In Salah Dunes", url: "https://www.google.com/maps/search/In+Salah" } ],
  "54": [ { name: "In Guezzam Rock Formations", url: "https://www.google.com/maps/search/In+Guezzam" } ],
  "55": [ { name: "Touggourt Zaouia", url: "https://www.google.com/maps/search/Touggourt" } ],
  "56": [ { name: "Djanet Tassili", url: "https://www.google.com/maps/search/Djanet" } ],
  "57": [ { name: "El M'Ghair Chott", url: "https://www.google.com/maps/search/El+Mghair" } ],
  "58": [ { name: "El Meniaa Ksar", url: "https://www.google.com/maps/search/El+Meniaa" } ]
};

// Favorites Management using localStorage
const FAVORITES_KEY = 'algeria_map_favorites';

function getFavorites() {
  const stored = localStorage.getItem(FAVORITES_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function addFavorite(wilayaCode, placeName) {
  const favorites = getFavorites();
  if (!favorites.some(fav => fav.wilayaCode === wilayaCode && fav.placeName === placeName)) {
    favorites.push({ wilayaCode, placeName, timestamp: Date.now() });
    saveFavorites(favorites);
  }
}

function removeFavorite(wilayaCode, placeName) {
  const favorites = getFavorites().filter(fav =>
    !(fav.wilayaCode === wilayaCode && fav.placeName === placeName)
  );
  saveFavorites(favorites);
}

function isFavorite(wilayaCode, placeName) {
  return getFavorites().some(fav => fav.wilayaCode === wilayaCode && fav.placeName === placeName);
}

const infoPanel = document.getElementById("info-panel");

// Function to detect categories from place names
function detectCategories(places) {
  const categories = new Set();

  const categoryKeywords = {
    beach: ['beach', 'coast', 'sea', 'port', 'corniche', 'shore', 'island', 'bay'],
    mountain: ['mountain', 'peak', 'djebel', 'gorge', 'cliff', 'highland', 'hill', 'canyon', 'valley'],
    mosque: ['mosque', 'basilica', 'church', 'zaouia', 'shrine', 'sanctuary', 'monastery'],
    forest: ['forest', 'park', 'garden', 'national', 'oasis', 'nature', 'waterfall', 'dam']
  };

  places.forEach(place => {
    const placeName = place.name.toLowerCase();

    Object.entries(categoryKeywords).forEach(([category, keywords]) => {
      if (keywords.some(keyword => placeName.includes(keyword))) {
        categories.add(category);
      }
    });
  });

  return categories;
}

// Function to get category icons
function getCategoryIcons(categories) {
  const icons = {
    beach: '🏖️',
    mountain: '⛰️',
    mosque: '🕌',
    forest: '🌲'
  };

  return Array.from(categories)
    .map(cat => icons[cat])
    .join(' ');
}

document.querySelectorAll("#algeria-map-69-wilaya path")
  .forEach(wilaya => {
    wilaya.addEventListener("click", () => {

      /* 🔵 Remove previous active wilaya */
      document
        .querySelectorAll("#algeria-map-69-wilaya path.active")
        .forEach(w => w.classList.remove("active"));

      /* 🔵 Activate current wilaya */
      wilaya.classList.add("active");

      const code = wilaya.id.replace("wilaya-", "");
      const nameLatin = wilaya.dataset.nameLatin;
      const nameArabic = wilaya.dataset.nameAr;
      const places = tourismData[code] || [];

      const categories = detectCategories(places);
      const categoryIcons = getCategoryIcons(categories);

      /* 🔵 Render Bootstrap card */
      infoPanel.innerHTML = `
        <div class="card-body">
          <h5 class="card-title">${nameLatin}</h5>
          <h6 class="card-subtitle mb-3 text-muted">${nameArabic}</h6>

          <div class="mb-3">
            <small class="text-muted">
              <strong>${places.length}</strong> location${places.length !== 1 ? 's' : ''}
            </small>
            ${categoryIcons ? `<div class="mt-2">${categoryIcons}</div>` : ''}
          </div>

          ${
            places.length === 0
              ? `<p class="text-muted">No touristic places available.</p>`
              : places.map(place => {
                  const isFav = isFavorite(code, place.name);
                  return `
                    <div class="mb-2 d-flex align-items-start gap-2">
                      <span class="favorite-btn" data-wilaya="${code}" data-place="${place.name}" style="user-select: none; cursor: pointer; font-size: 1.2em; margin-top: 2px;">
                        ${isFav ? '⭐' : '☆'}
                      </span>
                      <a href="${place.url}" target="_blank" class="fw-semibold">
                        ${place.name}
                      </a>
                    </div>
                  `;
                }).join("")
          }
        </div>
      `;
    });
  });

// Event handler for favorite button clicks
infoPanel.addEventListener("click", (event) => {
  const favoriteBtn = event.target.closest(".favorite-btn");
  if (!favoriteBtn) return;

  const wilayaCode = favoriteBtn.dataset.wilaya;
  const placeName = favoriteBtn.dataset.place;

  // Toggle favorite status
  if (isFavorite(wilayaCode, placeName)) {
    removeFavorite(wilayaCode, placeName);
    favoriteBtn.textContent = "☆";
  } else {
    addFavorite(wilayaCode, placeName);
    favoriteBtn.textContent = "⭐";
  }
});
