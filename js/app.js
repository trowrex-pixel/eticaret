// ============================================================
// LA CASA GAMING — UYGULAMA MANTIĞI
// ============================================================

const STORAGE_KEY = "lacasa_gaming_teams";
const TOURNAMENT_STORAGE = "lacasa_gaming_tournaments";

// Turnuva verileri (mock)
const tournaments = [
  {
    id: 1,
    game: "valorant",
    name: "Valorant Spring Cup 2026",
    prize: "₺5.000",
    date: "15 Aralık 2026",
    players: "64 / 128",
    type: "Online",
    image: "https://images.unsplash.com/photo-1542751371-adc38446a086?w=600&q=80",
    description: "5v5 taktiksel FPS turnuvası. En iyi ekibin belasını expectations et."
  },
  {
    id: 2,
    game: "lol",
    name: "League of Legends Winter Clash",
    prize: "₺3.500",
    date: "22 Aralık 2026",
    players: "32 / 64",
    type: "Online",
    image: "https://images.unsplash.com/photo-1591445131162-95e17759a403?w=600&q=80",
    description: "5v5 MOBA turnuvası. Summoner's Rift'te egemenlik kur."
  },
  {
    id: 3,
    game: "fifa",
    name: "FC 26 1v1 Championship",
    prize: "₺2.000",
    date: "5 Ocak 2027",
    players: "16 / 32",
    type: "Online",
    image: "https://images.unsplash.com/photo-1527934370409-c1c2d71a7a03?w=600&q=80",
    description: "Tek karşı tek futbol mücadelesi. Şampiyon ol."
  },
  {
    id: 4,
    game: "pubg",
    name: "PUBG Mobile Battle Royale",
    prize: "₺4.000",
    date: "12 Ocak 2027",
    players: "48 / 100",
    type: "Online",
    image: "https://images.unsplash.com/photo-1617167287264-7e91950e6373?w=600&q=80",
    description: "Son hayatta kalan kazan. Büyük harita, büyük mücadele."
  },
  {
    id: 5,
    game: "cs2",
    name: "Counter-Strike 2 Major Qualifier",
    prize: "₺6.000",
    date: "20 Ocak 2027",
    players: "16 / 16",
    type: "LAN",
    image: "https://images.unsplash.com/photo-1535740121888-05a0a3321173?w=600&q=80",
    description: "5v5 CS2 büyük turnuvası. Profesyonel organizzasyon."
  },
  {
    id: 6,
    game: "rocket",
    name: "Rocket League 3v3 Cup",
    prize: "₺2.500",
    date: "28 Ocak 2027",
    players: "24 / 48",
    type: "Online",
    image: "https://images.unsplash.com/photo-1579793632840-4c8c9b8004d7?w=600&q=80",
    description: "Araçlarla futbol! 3v3 hızlı ve eğlenceli turnuva."
  }
];

// Oyun isimleri
const gameNames = {
  valorant: "Valorant",
  lol: "League of Legends",
  fifa: "FIFA / FC 26",
  pubg: "PUBG Mobile",
  cs2: "Counter-Strike 2",
  rocket: "Rocket League"
};

// Takım verileri (localStorage'dan yüklenir)
let teams = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: 1, name: "LA CASA Esports", game: "valorant", players: 5, rank: 1, score: 2450, wins: 12 },
  { id: 2, name: "Neon Strikers", game: "lol", players: 5, rank: 2, score: 2310, wins: 10 },
  { id: 3, name: "Iron Claw", game: "cs2", players: 5, rank: 3, score: 2180, wins: 8 }
];

// Sıralama (leaderboard)
const leaderboard = [
  { rank: 1, team: "LA CASA Esports", game: "Valorant", score: 2450, wins: 12, losses: 2 },
  { rank: 2, team: "Neon Strikers", game: "League of Legends", score: 2310, wins: 10, losses: 4 },
  { rank: 3, team: "Iron Claw", game: "Counter-Strike 2", score: 2180, wins: 8, losses: 6 },
  { rank: 4, team: "Pixel Hunters", game: "PUBG Mobile", score: 1980, wins: 7, losses: 5 },
  { rank: 5, team: "Turbo Wheels", game: "Rocket League", score: 1850, wins: 6, losses: 7 }
];

// Takım kayıt et
function createTeam(formData) {
  const team = {
    id: Date.now(),
    name: formData.name,
    game: formData.game,
    captain: formData.captain,
    email: formData.email,
    players: Number(formData.players) || 5,
    createdAt: new Date().toISOString(),
    score: 0,
    wins: 0
  };
  teams.push(team);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
  return team;
}

// Tüm takımları getir
function getTeams() {
  return teams;
}

// Turnuva filtrele
function getTournaments(filter) {
  if (!filter || filter === "all") return tournaments;
  return tournaments.filter(t => t.game === filter);
}

// Turnuva bul
function getTournamentById(id) {
  return tournaments.find(t => t.id === id);
}

// Katılım kaydı (demo)
function joinTournament(tournamentId, playerName) {
  const key = `joined_${tournamentId}`;
  let joined = JSON.parse(localStorage.getItem(key)) || [];
  if (!joined.includes(playerName)) {
    joined.push(playerName);
    localStorage.setItem(key, JSON.stringify(joined));
  }
  return joined;
}

// Global erişim
window.tournaments = tournaments;
window.gameNames = gameNames;
window.teams = teams;
window.leaderboard = leaderboard;
window.createTeam = createTeam;
window.getTeams = getTeams;
window.getTournaments = getTournaments;
window.getTournamentById = getTournamentById;
window.joinTournament = joinTournament;
