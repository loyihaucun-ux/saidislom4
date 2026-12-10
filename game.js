/* ==========================================================================
   ULTIMATE CAR PARKING SIMULATOR 3D - COMPLETE AAA WEBGL ENGINE & GAMEPLAY
   ========================================================================== */

// ---------------------- 1. LOCALIZATION (EN / UZ) ----------------------
const I18N = {
    en: {
        loading: "Loading 3D Engine & Physics...",
        daily: "Daily",
        subtitle: "AAA Driving & Precision Parking Simulation",
        play: "PLAY",
        garage: "GARAGE",
        missions: "MISSIONS",
        maps: "MAPS",
        settings: "SETTINGS",
        active_car: "Active Vehicle:",
        back: "BACK",
        garage_title: "GARAGE & TUNING",
        top_speed: "Top Speed",
        acceleration: "Acceleration",
        handling: "Handling",
        braking: "Braking",
        paint_color: "Paint Color",
        wheel_style: "Wheel Rim Style",
        upgrades: "Performance Upgrades",
        upg_engine: "Engine",
        upg_brakes: "Brakes",
        upg_handling: "Handling",
        upg_suspension: "Suspension",
        select_mission: "SELECT MISSION (22 LEVELS)",
        select_map: "SELECT ENVIRONMENT",
        settings_title: "SETTINGS",
        language: "Language / Til",
        graphics: "Graphics Quality",
        day_night: "Environment Time",
        sfx_vol: "Sound Effects Volume",
        music_vol: "Background Music Volume",
        controls_mode: "Touch Controls (Mobile/Tablet)",
        reset_progress: "Reset All Progress",
        paused: "GAME PAUSED",
        resume: "RESUME",
        restart: "RESTART MISSION",
        main_menu: "MAIN MENU",
        next_mission: "NEXT MISSION",
        retry: "RETRY",
        select_btn: "SELECT",
        selected_btn: "SELECTED",
        buy_btn: "BUY FOR $",
        collision_warn: "Collision! Avoid obstacles!",
        mission_complete: "MISSION COMPLETE!",
        mission_failed: "MISSION FAILED!",
        too_many_hits: "Too many collisions! Vehicle damaged.",
        time_up: "Time expired! Try to park faster."
    },
    uz: {
        loading: "3D Dvigatel va Fizika Yuklanmoqda...",
        daily: "Kunlik",
        subtitle: "Professional 3D Avtomobil Parkovka Simulyatori",
        play: "O'YNASH",
        garage: "GARAJ",
        missions: "MISSIYALAR",
        maps: "XARITALAR",
        settings: "SOZLAMALAR",
        active_car: "Tanlangan Mashina:",
        back: "ORQAGA",
        garage_title: "GARAJ VA TYUNING",
        top_speed: "Maksimal Tezlik",
        acceleration: "Tezlanish",
        handling: "Boshqaruv",
        braking: "Tormozlash",
        paint_color: "Kuzov Rangi",
        wheel_style: "Disklar Turi",
        upgrades: "Kuchaytirish (Tyuning)",
        upg_engine: "Dvigatel",
        upg_brakes: "Tormoz",
        upg_handling: "Rul Boshqaruvi",
        upg_suspension: "Podveska",
        select_mission: "MISSIYANI TANLANG (22 BOSQICH)",
        select_map: "MUHITNI TANLANG",
        settings_title: "SOZLAMALAR",
        language: "Til / Language",
        graphics: "Grafika Sifati",
        day_night: "Kun va Tun Rejimi",
        sfx_vol: "Ovoz Effektlari",
        music_vol: "Fon Musiqasi",
        controls_mode: "Sensor Boshqaruv (Telefon)",
        reset_progress: "Natijalarni Tozalash",
        paused: "O'YIN TO'XTATILDI",
        resume: "DAVOM ETTIRISH",
        restart: "QAYTA BOSHLASH",
        main_menu: "ASOSIY MENYU",
        next_mission: "KEYINGI MISSIYA",
        retry: "QAYTA URINISH",
        select_btn: "TANLASH",
        selected_btn: "TANLANGAN",
        buy_btn: "SOTIB OLISH $",
        collision_warn: "To'qnashuv! Ehtiyot bo'ling!",
        mission_complete: "MISSIYA BAJARILDI!",
        mission_failed: "MISSIYA MUVAFFAQIYATSIZ!",
        too_many_hits: "Juda ko'p urilish! Mashina shikastlandi.",
        time_up: "Vaqt tugadi! Tezroq parkovka qiling."
    }
};

// ---------------------- 2. GAME DATA & CONFIG ----------------------
const CAR_MODELS = [
    {
        id: "apex_s1",
        name: "Apex Urban S1",
        class: "Compact Sedan",
        price: 0,
        baseSpeed: 24,
        baseAccel: 14,
        baseHandling: 2.6,
        baseBraking: 26,
        width: 1.9,
        length: 4.3,
        height: 1.4,
        cabinLength: 2.2,
        cabinOffset: -0.1,
        defaultColor: "#00bcd4"
    },
    {
        id: "vortex_gt",
        name: "Vortex Coupe GT",
        class: "Sport Coupe",
        price: 2500,
        baseSpeed: 30,
        baseAccel: 18,
        baseHandling: 2.9,
        baseBraking: 32,
        width: 2.0,
        length: 4.4,
        height: 1.25,
        cabinLength: 1.9,
        cabinOffset: -0.25,
        defaultColor: "#ff1744"
    },
    {
        id: "titan_suv",
        name: "Titan X7 4x4",
        class: "Luxury SUV",
        price: 4500,
        baseSpeed: 25,
        baseAccel: 15,
        baseHandling: 2.3,
        baseBraking: 28,
        width: 2.15,
        length: 4.7,
        height: 1.75,
        cabinLength: 3.0,
        cabinOffset: -0.15,
        defaultColor: "#eceff1"
    },
    {
        id: "phantom_rs",
        name: "Phantom Hyper RS",
        class: "Supercar",
        price: 8000,
        baseSpeed: 36,
        baseAccel: 23,
        baseHandling: 3.2,
        baseBraking: 38,
        width: 2.05,
        length: 4.5,
        height: 1.18,
        cabinLength: 1.8,
        cabinOffset: 0.05,
        defaultColor: "#ffab00"
    },
    {
        id: "hauler_pro",
        name: "Atlas Cargo Van",
        class: "Commercial Long",
        price: 6000,
        baseSpeed: 21,
        baseAccel: 12,
        baseHandling: 2.0,
        baseBraking: 24,
        width: 2.2,
        length: 5.3,
        height: 2.1,
        cabinLength: 4.2,
        cabinOffset: -0.2,
        defaultColor: "#2979ff"
    }
];

const PAINT_COLORS = [
    "#00bcd4", "#ff1744", "#eceff1", "#1e293b", "#ffab00",
    "#00e676", "#651fff", "#ff6d00", "#ec407a", "#26a69a"
];

const MAPS_DATA = [
    {
        id: "city",
        name: "City Parking Plaza",
        nameUz: "Shahar Parkovka Maydoni",
        desc: "Modern downtown streets, shopping plaza bays & active AI traffic.",
        descUz: "Zamonaviy shahar ko'chalari, savdo markazi va tirband yo'llar.",
        icon: "🏙️",
        unlockMission: 1,
        timeMode: "day"
    },
    {
        id: "training",
        name: "Pro Driving Academy",
        nameUz: "Professional O'quv Markazi",
        desc: "Technical cone slaloms, narrow bays, ramps & precision challenges.",
        descUz: "Konuslar, tor yo'laklar, estakada va aniq parkovka sinovlari.",
        icon: "🚧",
        unlockMission: 6,
        timeMode: "sunset"
    },
    {
        id: "night",
        name: "Neon Night Metropolis",
        nameUz: "Tungi Neon Shahar",
        desc: "Illuminated skyscrapers, street lamps & night vision parking.",
        descUz: "Yoritilgan osmono'par binolar va tungi chiroqlar ostida parkovka.",
        icon: "🌃",
        unlockMission: 13,
        timeMode: "night"
    }
];

// 22 Handcrafted Playable Missions
const MISSIONS = [
    // MAP 1: CITY PARKING (1 - 7)
    { id: 1, map: "city", title: "1. Basic Forward Park", titleUz: "1. Oddiy Oldinga Parkovka", desc: "Drive straight ahead into the green bay and stop.", descUz: "To'g'riga yurib yashil joyga to'xtang.", start: {x: 0, z: 24, rot: Math.PI}, target: {x: 0, z: 4, rot: Math.PI}, time: 90, reward: 400, reverseReq: false, obstacles: [{type:"car", x:-3.5, z:4, rot:Math.PI}, {type:"car", x:3.5, z:4, rot:Math.PI}] },
    { id: 2, map: "city", title: "2. Right Turn Bay", titleUz: "2. O'ngga Burilib Parkovka", desc: "Turn right at the plaza intersection and park cleanly.", descUz: "Chorrahada o'ngga burilib joyga kiring.", start: {x: -18, z: 18, rot: -Math.PI/2}, target: {x: 6, z: 4, rot: Math.PI}, time: 90, reward: 450, reverseReq: false, obstacles: [{type:"car", x:2.5, z:4, rot:Math.PI}, {type:"car", x:9.5, z:4, rot:Math.PI}] },
    { id: 3, map: "city", title: "3. Reverse Bay Entry", titleUz: "3. Orqa Bilan Kirish", desc: "Back your car into the highlighted parking slot.", descUz: "Mashinani orqa tomoni bilan joyga kiriting.", start: {x: 6, z: 20, rot: Math.PI}, target: {x: 0, z: 4, rot: 0}, time: 100, reward: 550, reverseReq: true, obstacles: [{type:"car", x:-3.5, z:4, rot:0}, {type:"car", x:3.5, z:4, rot:0}] },
    { id: 4, map: "city", title: "4. Parallel Street Park", titleUz: "4. Parallel Parkovka", desc: "Slide smoothly between the two parked sedans on the avenue.", descUz: "Ikki mashina orasiga parallel joylashing.", start: {x: -10, z: 22, rot: Math.PI}, target: {x: -14, z: 8, rot: Math.PI}, time: 110, reward: 650, reverseReq: false, obstacles: [{type:"car", x:-14, z:15.5, rot:Math.PI}, {type:"car", x:-14, z:0.5, rot:Math.PI}] },
    { id: 5, map: "city", title: "5. Tight Mall Slot", titleUz: "5. Savdo Markazi Tor Joyi", desc: "Navigate around concrete planters into a narrow slot.", descUz: "Beton to'siqlarni aylanib tor joyga kiring.", start: {x: 18, z: 24, rot: Math.PI}, target: {x: -6, z: 4, rot: Math.PI}, time: 110, reward: 700, reverseReq: false, obstacles: [{type:"car", x:-9.3, z:4, rot:Math.PI}, {type:"car", x:-2.7, z:4, rot:Math.PI}, {type:"barrier", x:6, z:14, rot:0}] },
    { id: 6, map: "city", title: "6. S-Curve Plaza", titleUz: "6. S-Shaklida Burilish", desc: "Weave through traffic barriers and park at the north wing.", descUz: "To'siqlar orasidan o'tib shimoliy qanotga qo'ying.", start: {x: -22, z: 26, rot: -Math.PI/2}, target: {x: 12, z: -12, rot: 0}, time: 120, reward: 800, reverseReq: false, obstacles: [{type:"barrier", x:-8, z:22, rot:0}, {type:"barrier", x:4, z:12, rot:0}, {type:"car", x:8.5, z:-12, rot:0}, {type:"car", x:15.5, z:-12, rot:0}] },
    { id: 7, map: "city", title: "7. Rush Hour Squeeze", titleUz: "7. Tig'iz Vaqt Sinovi", desc: "Busy plaza! Avoid moving traffic and reverse into bay.", descUz: "Harakatdagi mashinalarga urilmay orqa bilan kiring.", start: {x: 20, z: -20, rot: Math.PI/2}, target: {x: -6, z: -12, rot: Math.PI}, time: 120, reward: 900, reverseReq: true, obstacles: [{type:"car", x:-9.5, z:-12, rot:Math.PI}, {type:"car", x:-2.5, z:-12, rot:Math.PI}] },

    // MAP 2: TRAINING CENTER (8 - 14)
    { id: 8, map: "training", title: "8. Cone Corridor", titleUz: "8. Konuslar Yo'lagi", desc: "Drive through the narrow cone lane without touching any cone.", descUz: "Konuslarga tegmasdan tor yo'lakdan o'ting.", start: {x: 0, z: 28, rot: Math.PI}, target: {x: 0, z: -16, rot: Math.PI}, time: 95, reward: 850, reverseReq: false, obstacles: [
        {type:"cone", x:-2.1, z:18}, {type:"cone", x:2.1, z:18},
        {type:"cone", x:-2.1, z:10}, {type:"cone", x:2.1, z:10},
        {type:"cone", x:-2.1, z:2}, {type:"cone", x:2.1, z:2},
        {type:"cone", x:-2.1, z:-6}, {type:"cone", x:2.1, z:-6}
    ]},
    { id: 9, map: "training", title: "9. 90-Degree Alley Dock", titleUz: "9. 90-Daraja Orqa Kirish", desc: "Execute a textbook 90-degree reverse into the cone box.", descUz: "90 gradus burchak ostida orqa bilan kirib to'xtang.", start: {x: -14, z: 8, rot: -Math.PI/2}, target: {x: 0, z: -8, rot: 0}, time: 110, reward: 950, reverseReq: true, obstacles: [
        {type:"cone", x:-2.2, z:-5}, {type:"cone", x:2.2, z:-5},
        {type:"cone", x:-2.2, z:-11}, {type:"cone", x:2.2, z:-11},
        {type:"barrier", x:0, z:15, rot:0}
    ]},
    { id: 10, map: "training", title: "10. Slalom Agility", titleUz: "10. Ilonizi (Slalom) Sinovi", desc: "Weave left and right around the slalom cones to the finish.", descUz: "Konuslar orasidan ilonizi yurib marraga yeting.", start: {x: 0, z: 28, rot: Math.PI}, target: {x: 0, z: -22, rot: Math.PI}, time: 105, reward: 1000, reverseReq: false, obstacles: [
        {type:"cone", x:0, z:18}, {type:"cone", x:-3.5, z:10}, {type:"cone", x:3.5, z:2}, {type:"cone", x:-3.5, z:-6}, {type:"cone", x:0, z:-14}
    ]},
    { id: 11, map: "training", title: "11. Elevated Ramp Park", titleUz: "11. Estakada Ustida Parkovka", desc: "Climb the training platform ramp and stop precisely on top.", descUz: "Estakada ko'prigiga chiqib tepasida aniq to'xtang.", start: {x: 0, z: 26, rot: Math.PI}, target: {x: 0, z: -4, rot: Math.PI, y: 1.5}, ramp: true, time: 110, reward: 1150, reverseReq: false, obstacles: [
        {type:"cone", x:-2.3, z:12}, {type:"cone", x:2.3, z:12}
    ]},
    { id: 12, map: "training", title: "12. Precision Hairpin", titleUz: "12. Keskin Qayrilish", desc: "Navigate a tight U-turn walled by concrete barriers.", descUz: "Beton to'siqli keskin burilishdan o'ting.", start: {x: -12, z: 22, rot: Math.PI}, target: {x: 12, z: 22, rot: 0}, time: 115, reward: 1200, reverseReq: false, obstacles: [
        {type:"barrier", x:0, z:14, rot:Math.PI/2}, {type:"barrier", x:0, z:6, rot:Math.PI/2},
        {type:"barrier", x:-6, z:-2, rot:0}, {type:"barrier", x:6, z:-2, rot:0}
    ]},
    { id: 13, map: "training", title: "13. Reverse Parallel Pro", titleUz: "13. Murakkab Parallel Parkovka", desc: "Reverse parallel park inside a tight cone perimeter.", descUz: "Tor konuslar orasiga orqa bilan parallel kiring.", start: {x: 6, z: -12, rot: 0}, target: {x: 11, z: 2, rot: 0}, time: 120, reward: 1300, reverseReq: true, obstacles: [
        {type:"car", x:11, z:9.5, rot:0}, {type:"car", x:11, z:-5.5, rot:0},
        {type:"cone", x:8.5, z:5}, {type:"cone", x:8.5, z:-1}
    ]},
    { id: 14, map: "training", title: "14. Academy Final Exam", titleUz: "14. Akademiya Yakuniy Imtihoni", desc: "Combine slalom, narrow gate, and reverse bay parking.", descUz: "Slalom, tor darvoza va orqa parkovkani bajaring.", start: {x: -18, z: 26, rot: Math.PI}, target: {x: 16, z: -18, rot: Math.PI/2}, time: 140, reward: 1500, reverseReq: true, obstacles: [
        {type:"cone", x:-18, z:16}, {type:"cone", x:-14, z:8},
        {type:"barrier", x:-4, z:4, rot:0}, {type:"barrier", x:6, z:-6, rot:Math.PI/2},
        {type:"car", x:16, z:-14.5, rot:Math.PI/2}, {type:"car", x:16, z:-21.5, rot:Math.PI/2}
    ]},

    // MAP 3: NIGHT CITY (15 - 22)
    { id: 15, map: "night", title: "15. Midnight Boulevard", titleUz: "15. Yarim Tun Xiyoboni", desc: "Use your headlights to locate and park in the neon bay.", descUz: "Faralarni yoqib tungi neon joyga parkovka qiling.", start: {x: 0, z: 26, rot: Math.PI}, target: {x: 8, z: 4, rot: Math.PI}, time: 100, reward: 1400, reverseReq: false, obstacles: [{type:"car", x:4.5, z:4, rot:Math.PI}, {type:"car", x:11.5, z:4, rot:Math.PI}] },
    { id: 16, map: "night", title: "16. Neon Hotel Valet", titleUz: "16. Tungi Mehmonxona Valeti", desc: "Reverse park at the VIP hotel entrance under street lamps.", descUz: "VIP mehmonxona kirishiga orqa bilan parkovka qiling.", start: {x: -16, z: 16, rot: -Math.PI/2}, target: {x: -6, z: -12, rot: 0}, time: 110, reward: 1550, reverseReq: true, obstacles: [{type:"car", x:-9.5, z:-12, rot:0}, {type:"car", x:-2.5, z:-12, rot:0}] },
    { id: 17, map: "night", title: "17. Downtown Alleyway", titleUz: "17. Tungi Tor Ko'cha", desc: "Thread between construction barriers and parked supercars.", descUz: "Qurilish to'siqlari va sportkarlar orasidan o'ting.", start: {x: 20, z: 24, rot: Math.PI}, target: {x: -14, z: 8, rot: Math.PI}, time: 120, reward: 1700, reverseReq: false, obstacles: [{type:"barrier", x:10, z:16, rot:0}, {type:"barrier", x:-2, z:12, rot:0}, {type:"car", x:-14, z:15, rot:Math.PI}, {type:"car", x:-14, z:1, rot:Math.PI}] },
    { id: 18, map: "night", title: "18. Night Shift Express", titleUz: "18. Tungi Tezkor Parkovka", desc: "Beat the clock! Park accurately before the 75s timer runs out.", descUz: "Vaqtga qarshi! 75 soniya ichida aniq joylashing.", start: {x: -22, z: -22, rot: -Math.PI/2}, target: {x: 12, z: 12, rot: Math.PI}, time: 75, reward: 1850, reverseReq: false, obstacles: [{type:"car", x:8.5, z:12, rot:Math.PI}, {type:"car", x:15.5, z:12, rot:Math.PI}] },
    { id: 19, map: "night", title: "19. Double Reverse Maze", titleUz: "19. Tungi Labirint", desc: "Navigate around blocked lanes and reverse into the inner court.", descUz: "Yopiq yo'llarni aylanib ichki hovliga orqa bilan kiring.", start: {x: 22, z: -22, rot: Math.PI/2}, target: {x: 0, z: 4, rot: 0}, time: 130, reward: 2000, reverseReq: true, obstacles: [{type:"barrier", x:8, z:-14, rot:0}, {type:"barrier", x:-8, z:-6, rot:0}, {type:"car", x:-3.4, z:4, rot:0}, {type:"car", x:3.4, z:4, rot:0}] },
    { id: 20, map: "night", title: "20. VIP Penthouse Garage", titleUz: "20. VIP Pentxaus Garaji", desc: "Ultra-tight clearance between luxury vehicles at night.", descUz: "Hashamatli mashinalar orasidagi o'ta tor joyga kiring.", start: {x: 0, z: -26, rot: 0}, target: {x: 6, z: 4, rot: Math.PI}, time: 125, reward: 2200, reverseReq: true, obstacles: [{type:"car", x:2.8, z:4, rot:Math.PI}, {type:"car", x:9.2, z:4, rot:Math.PI}] },
    { id: 21, map: "night", title: "21. Metropolis Master", titleUz: "21. Megapolis Ustasi", desc: "Heavy night traffic + tight parallel spot. Zero margin for error.", descUz: "Tungi tirbandlik va tor parallel joy. Xatoga o'rin yo'q!", start: {x: 18, z: 26, rot: Math.PI}, target: {x: -14, z: -8, rot: Math.PI}, time: 130, reward: 2500, reverseReq: false, obstacles: [{type:"car", x:-14, z:-1.2, rot:Math.PI}, {type:"car", x:-14, z:-14.8, rot:Math.PI}, {type:"cone", x:-10.5, z:-8}] },
    { id: 22, map: "night", title: "22. Ultimate Parking Legend", titleUz: "22. Afsonaviy Parkovka Ustasi", desc: "The ultimate test of precision, speed, and reverse mastery.", descUz: "Aniqlik, tezlik va mahoratning eng oliy sinovi!", start: {x: -24, z: 26, rot: -Math.PI/2}, target: {x: 14, z: -14, rot: Math.PI/2}, time: 135, reward: 3500, reverseReq: true, obstacles: [
        {type:"barrier", x:-10, z:20, rot:Math.PI/2}, {type:"barrier", x:0, z:10, rot:0},
        {type:"cone", x:6, z:0}, {type:"cone", x:6, z:-8},
        {type:"car", x:14, z:-10.7, rot:Math.PI/2}, {type:"car", x:14, z:-17.3, rot:Math.PI/2}
    ]}
];

const ACHIEVEMENTS = [
    { id: "first_park", title: "First Steps", desc: "Complete your first parking mission", reward: 300, check: s => s.completedMissions.length >= 1 },
    { id: "five_stars", title: "Star Collector", desc: "Earn 15 total stars", reward: 600, check: s => Object.values(s.missionStars).reduce((a,b)=>a+b,0) >= 15 },
    { id: "car_buyer", title: "Collector", desc: "Own at least 2 vehicles", reward: 800, check: s => s.unlockedCars.length >= 2 },
    { id: "tuner", title: "Street Tuner", desc: "Upgrade any car stat to Level 3", reward: 500, check: s => Object.values(s.carCustom).some(c => c.engine>=3 || c.brakes>=3 || c.handling>=3) },
    { id: "night_owl", title: "Night Driver", desc: "Complete a mission in Neon Night Metropolis", reward: 1000, check: s => s.completedMissions.some(id => id >= 15) }
];

// ---------------------- 3. SAVE SYSTEM (LOCALSTORAGE) ----------------------
const DEFAULT_SAVE = {
    money: 3000,
    xp: 0,
    level: 1,
    selectedCar: "apex_s1",
    unlockedCars: ["apex_s1"],
    carCustom: {
        apex_s1: { color: "#00bcd4", rim: 0, engine: 1, brakes: 1, handling: 1, suspension: 1 },
        vortex_gt: { color: "#ff1744", rim: 0, engine: 1, brakes: 1, handling: 1, suspension: 1 },
        titan_suv: { color: "#eceff1", rim: 0, engine: 1, brakes: 1, handling: 1, suspension: 1 },
        phantom_rs: { color: "#ffab00", rim: 0, engine: 1, brakes: 1, handling: 1, suspension: 1 },
        hauler_pro: { color: "#2979ff", rim: 0, engine: 1, brakes: 1, handling: 1, suspension: 1 }
    },
    completedMissions: [],
    missionStars: {},
    currentMissionId: 1,
    selectedMap: "city",
    claimedAchievements: [],
    lastDailyDate: "",
    settings: {
        lang: "en",
        graphics: "medium",
        timeMode: "day",
        sfxVol: 0.7,
        musicVol: 0.4,
        touchMode: "auto"
    }
};

let saveData = loadGame();

function loadGame() {
    try {
        const raw = localStorage.getItem("ucps3d_save_v1");
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                ...DEFAULT_SAVE,
                ...parsed,
                carCustom: { ...DEFAULT_SAVE.carCustom, ...(parsed.carCustom || {}) },
                settings: { ...DEFAULT_SAVE.settings, ...(parsed.settings || {}) }
            };
        }
    } catch (e) {
        console.warn("Save load failed, using defaults", e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_SAVE));
}

function saveGame() {
    try {
        localStorage.setItem("ucps3d_save_v1", JSON.stringify(saveData));
    } catch (e) {
        console.warn("Save failed", e);
    }
}

// ---------------------- 4. PROCEDURAL WEB AUDIO ENGINE ----------------------
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.engineOsc = null;
        this.engineGain = null;
        this.musicTimer = null;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        // Continuous Engine Oscillator
        this.engineOsc = this.ctx.createOscillator();
        this.engineOsc.type = "sawtooth";
        this.engineOsc.frequency.value = 45;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 180;

        this.engineGain = this.ctx.createGain();
        this.engineGain.gain.value = 0;

        this.engineOsc.connect(filter);
        filter.connect(this.engineGain);
        this.engineGain.connect(this.ctx.destination);
        this.engineOsc.start();

        this.initialized = true;
        this.startBackgroundMusic();
    }

    resume() {
        if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume();
        }
    }

    updateEngine(speedRatio, isPlaying) {
        if (!this.initialized || !this.engineGain) return;
        const vol = isPlaying ? saveData.settings.sfxVol * 0.14 : 0;
        this.engineGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.08);
        const freq = 42 + Math.abs(speedRatio) * 115;
        this.engineOsc.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.08);
    }

    playClick() {
        if (!this.initialized || saveData.settings.sfxVol <= 0) return;
        this.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(620, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(900, this.ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(saveData.settings.sfxVol * 0.25, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.07);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.07);
    }

    playCollision() {
        if (!this.initialized || saveData.settings.sfxVol <= 0) return;
        this.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(130, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(35, this.ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(saveData.settings.sfxVol * 0.5, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.26);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.26);
    }

    playSuccess() {
        if (!this.initialized || saveData.settings.sfxVol <= 0) return;
        this.resume();
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            const t = this.ctx.currentTime + idx * 0.1;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(saveData.settings.sfxVol * 0.3, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.36);
        });
    }

    startBackgroundMusic() {
        if (this.musicTimer) clearInterval(this.musicTimer);
        const bassNotes = [110, 110, 130.81, 146.83, 98, 98, 130.81, 123.47];
        let step = 0;
        this.musicTimer = setInterval(() => {
            if (!this.initialized || saveData.settings.musicVol <= 0) return;
            if (this.ctx.state !== "running") return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(bassNotes[step % bassNotes.length], this.ctx.currentTime);
            gain.gain.setValueAtTime(saveData.settings.musicVol * 0.08, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.38);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.4);
            step++;
        }, 450);
    }
}

const sound = new SoundEngine();

// ---------------------- 5. THREE.JS 3D WORLD & VEHICLE BUILDER ----------------------
let scene, camera, renderer, dirLight, hemiLight;
let gameState = "MENU"; // MENU, GARAGE, PLAYING, PAUSED, RESULT
let activeMission = null;
let garageCarIndex = 0;

// Dynamic 3D Groups
let worldGroup = new THREE.Group();
let missionGroup = new THREE.Group();
let trafficGroup = new THREE.Group();
let playerCarMesh = null;
let playerWheels = [];
let playerFrontPivots = [];
let brakeLightMat = null;
let headlightObjects = [];
let streetLampLights = [];

// Colliders & Traffic
let staticColliders = []; // {x, z, halfW, halfL, rot, isCone, mesh}
let trafficCars = [];
let pedestrians = [];
let parkingZoneMesh = null;
let parkingZoneRing = null;

// Physics State
const carPhysics = {
    x: 0,
    y: 0,
    z: 0,
    rot: Math.PI,
    speed: 0,
    steerAngle: 0,
    gear: "D", // D, R, P
    headlightsOn: true,
    suspensionPitch: 0,
    suspensionRoll: 0
};

// Mission Runtime State
let missionTimer = 90;
let collisionCount = 0;
let collisionCooldown = 0;
let parkHoldTimer = 0;
let headlightsManual = false;

// Camera Modes
const CAMERA_MODES = ["Chase", "Cockpit", "Hood", "Reverse", "Top-Down"];
let cameraModeIdx = 0;

// Input State
const keys = {};
const touchInput = {
    gas: false,
    brake: false,
    handbrake: false,
    steer: 0 // -1 to 1
};

function initThree() {
    const container = document.getElementById("game-container");
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.FogExp2(0x87ceeb, 0.0065);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.2, 450);
    camera.position.set(0, 6, 14);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 0.75);
    scene.add(hemiLight);

    dirLight = new THREE.DirectionalLight(0xfff5e4, 1.1);
    dirLight.position.set(45, 75, 35);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 10;
    dirLight.shadow.camera.far = 180;
    const d = 55;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    scene.add(dirLight);

    scene.add(worldGroup);
    scene.add(missionGroup);
    scene.add(trafficGroup);

    applyGraphicsSettings();
    buildEnvironment(saveData.selectedMap);
    spawnPlayerCar(saveData.selectedCar);
    applyTimeOfDay(saveData.settings.timeMode);

    window.addEventListener("resize", onWindowResize);
}

function applyGraphicsSettings() {
    const q = saveData.settings.graphics;
    if (q === "low") {
        renderer.setPixelRatio(1);
        renderer.shadowMap.enabled = false;
    } else if (q === "medium") {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.shadowMap.enabled = true;
    } else {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
    }
}

function applyTimeOfDay(mode) {
    streetLampLights.forEach(l => l.visible = (mode === "night"));
    if (mode === "day") {
        scene.background = new THREE.Color(0x7ec8e3);
        scene.fog.color.setHex(0x7ec8e3);
        hemiLight.intensity = 0.85;
        dirLight.intensity = 1.15;
        dirLight.color.setHex(0xfff8eb);
    } else if (mode === "sunset") {
        scene.background = new THREE.Color(0xf97316);
        scene.fog.color.setHex(0xfb923c);
        hemiLight.intensity = 0.65;
        dirLight.intensity = 1.0;
        dirLight.color.setHex(0xffedd5);
    } else {
        scene.background = new THREE.Color(0x070b14);
        scene.fog.color.setHex(0x070b14);
        hemiLight.intensity = 0.25;
        dirLight.intensity = 0.25;
        dirLight.color.setHex(0x60a5fa);
    }
    if (!headlightsManual) {
        carPhysics.headlightsOn = (mode === "night" || mode === "sunset");
        updateHeadlightMeshes();
    }
}

// Procedural 3D Car Builder (Original AAA Styled Vehicles)
function buildCarMesh(carSpec, customSpec, isTraffic = false) {
    const carGroup = new THREE.Group();
    const colorHex = customSpec ? customSpec.color : carSpec.defaultColor;
    const rimStyle = customSpec ? customSpec.rim : 0;

    const bodyMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        metalness: 0.55,
        roughness: 0.25
    });
    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.9,
        roughness: 0.1
    });
    const trimMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.7
    });

    // Lower Chassis
    const chassisH = carSpec.height * 0.52;
    const chassisGeo = new THREE.BoxGeometry(carSpec.width, chassisH, carSpec.length);
    const chassis = new THREE.Mesh(chassisGeo, bodyMat);
    chassis.position.y = 0.38 + chassisH / 2;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    carGroup.add(chassis);

    // Cabin / Greenhouse
    const cabinH = carSpec.height * 0.45;
    const cabinGeo = new THREE.BoxGeometry(carSpec.width * 0.84, cabinH, carSpec.cabinLength);
    const cabin = new THREE.Mesh(cabinGeo, glassMat);
    cabin.position.set(0, 0.38 + chassisH + cabinH / 2 - 0.04, carSpec.cabinOffset);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Roof Cap
    const roofGeo = new THREE.BoxGeometry(carSpec.width * 0.82, 0.07, carSpec.cabinLength * 0.94);
    const roof = new THREE.Mesh(roofGeo, bodyMat);
    roof.position.set(0, 0.38 + chassisH + cabinH - 0.02, carSpec.cabinOffset);
    carGroup.add(roof);

    // Front Bumper & Grille
    const bumperGeo = new THREE.BoxGeometry(carSpec.width * 1.02, 0.24, 0.22);
    const frontBumper = new THREE.Mesh(bumperGeo, trimMat);
    frontBumper.position.set(0, 0.42, carSpec.length / 2 + 0.04);
    carGroup.add(frontBumper);

    const rearBumper = new THREE.Mesh(bumperGeo, trimMat);
    rearBumper.position.set(0, 0.42, -carSpec.length / 2 - 0.04);
    carGroup.add(rearBumper);

    // Headlights (+Z is forward in local space)
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const hlGeo = new THREE.BoxGeometry(0.36, 0.14, 0.08);
    const hlLeft = new THREE.Mesh(hlGeo, hlMat);
    hlLeft.position.set(-carSpec.width * 0.34, 0.65, carSpec.length / 2 + 0.02);
    const hlRight = hlLeft.clone();
    hlRight.position.x = carSpec.width * 0.34;
    carGroup.add(hlLeft, hlRight);

    // Brake Lights (-Z is rear)
    const localBrakeMat = new THREE.MeshBasicMaterial({ color: 0x660000 });
    const blGeo = new THREE.BoxGeometry(0.4, 0.14, 0.08);
    const blLeft = new THREE.Mesh(blGeo, localBrakeMat);
    blLeft.position.set(-carSpec.width * 0.33, 0.68, -carSpec.length / 2 - 0.02);
    const blRight = blLeft.clone();
    blRight.position.x = carSpec.width * 0.33;
    carGroup.add(blLeft, blRight);

    if (!isTraffic) {
        brakeLightMat = localBrakeMat;
        headlightObjects = [];
        const spotL = new THREE.SpotLight(0xfffbeb, 2.2, 32, Math.PI / 5, 0.4, 1);
        spotL.position.set(-carSpec.width * 0.32, 0.7, carSpec.length / 2);
        spotL.target.position.set(-carSpec.width * 0.32, 0.1, carSpec.length / 2 + 12);
        carGroup.add(spotL, spotL.target);

        const spotR = new THREE.SpotLight(0xfffbeb, 2.2, 32, Math.PI / 5, 0.4, 1);
        spotR.position.set(carSpec.width * 0.32, 0.7, carSpec.length / 2);
        spotR.target.position.set(carSpec.width * 0.32, 0.1, carSpec.length / 2 + 12);
        carGroup.add(spotR, spotR.target);

        headlightObjects.push(spotL, spotR);
    }

    // 4 Wheels + Rims
    const wheelRadius = 0.38;
    const wheelWidth = 0.26;
    const tireGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelWidth, 18);
    tireGeo.rotateZ(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });

    const rimColor = rimStyle === 2 ? 0xffd700 : (rimStyle === 1 ? 0x00e5ff : 0xcbd5e1);
    const rimGeo = new THREE.CylinderGeometry(wheelRadius * 0.62, wheelRadius * 0.62, wheelWidth + 0.02, 12);
    rimGeo.rotateZ(Math.PI / 2);
    const rimMat = new THREE.MeshStandardMaterial({ color: rimColor, metalness: 0.8, roughness: 0.2 });

    const wheelPositions = [
        { x: -carSpec.width / 2 - 0.02, z: carSpec.length * 0.31, front: true },
        { x:  carSpec.width / 2 + 0.02, z: carSpec.length * 0.31, front: true },
        { x: -carSpec.width / 2 - 0.02, z: -carSpec.length * 0.31, front: false },
        { x:  carSpec.width / 2 + 0.02, z: -carSpec.length * 0.31, front: false }
    ];

    const wheels = [];
    const pivots = [];

    wheelPositions.forEach(wp => {
        const pivot = new THREE.Group();
        pivot.position.set(wp.x, wheelRadius, wp.z);

        const wheelMesh = new THREE.Group();
        const tire = new THREE.Mesh(tireGeo, tireMat);
        tire.castShadow = true;
        const rim = new THREE.Mesh(rimGeo, rimMat);
        wheelMesh.add(tire, rim);

        pivot.add(wheelMesh);
        carGroup.add(pivot);
        wheels.push(wheelMesh);
        if (wp.front) pivots.push(pivot);
    });

    return { mesh: carGroup, wheels, pivots };
}

function spawnPlayerCar(carId) {
    if (playerCarMesh) scene.remove(playerCarMesh);
    const spec = CAR_MODELS.find(c => c.id === carId) || CAR_MODELS[0];
    const custom = saveData.carCustom[spec.id];
    const built = buildCarMesh(spec, custom, false);
    playerCarMesh = built.mesh;
    playerWheels = built.wheels;
    playerFrontPivots = built.pivots;

    // Suspension height offset
    const suspLift = ((custom?.suspension || 1) - 1) * 0.035;
    playerCarMesh.position.y = suspLift;

    scene.add(playerCarMesh);
    updateHeadlightMeshes();
}

function updateHeadlightMeshes() {
    headlightObjects.forEach(l => l.visible = carPhysics.headlightsOn);
}

// ---------------------- 6. ENVIRONMENT & MAPS BUILDER ----------------------
function clearGroup(group) {
    while (group.children.length > 0) {
        group.remove(group.children[0]);
    }
}

function buildEnvironment(mapId) {
    clearGroup(worldGroup);
    clearGroup(trafficGroup);
    staticColliders = [];
    trafficCars = [];
    pedestrians = [];
    streetLampLights = [];

    // Ground Asphalt
    const groundGeo = new THREE.PlaneGeometry(240, 240);
    groundGeo.rotateX(-Math.PI / 2);
    const groundColor = mapId === "training" ? 0x263238 : 0x1e2530;
    const groundMat = new THREE.MeshStandardMaterial({ color: groundColor, roughness: 0.85 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    worldGroup.add(ground);

    // Outer Grass / Perimeter
    const outerGeo = new THREE.RingGeometry(65, 180, 32);
    outerGeo.rotateX(-Math.PI / 2);
    const outerMat = new THREE.MeshStandardMaterial({ color: mapId === "night" ? 0x0f291e : 0x2e7d32, roughness: 0.9 });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    outer.position.y = 0.02;
    worldGroup.add(outer);

    // Distant Mountains
    const mountainMat = new THREE.MeshStandardMaterial({ color: mapId === "night" ? 0x111827 : 0x475569, roughness: 0.9 });
    for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        const dist = 125 + (i % 3) * 15;
        const h = 25 + (i % 4) * 12;
        const mGeo = new THREE.ConeGeometry(28, h, 6);
        const mMesh = new THREE.Mesh(mGeo, mountainMat);
        mMesh.position.set(Math.cos(angle) * dist, h / 2 - 1, Math.sin(angle) * dist);
        worldGroup.add(mMesh);
    }

    // Road Markings & Parking Lines
    buildRoadMarkings(mapId);

    // Perimeter Boundary Walls
    addBoundaryWall(0, -48, 96, 1.5, 2.5);
    addBoundaryWall(0, 48, 96, 1.5, 2.5);
    addBoundaryWall(-48, 0, 1.5, 96, 2.5);
    addBoundaryWall(48, 0, 1.5, 96, 2.5);

    if (mapId === "city" || mapId === "night") {
        buildCityBuildings(mapId === "night");
        buildStreetLamps();
        buildTrafficLights();
        spawnAITraffic();
        spawnPedestrians();
    } else {
        buildTrainingFacility();
    }
}

function buildRoadMarkings(mapId) {
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const yellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    // Main Perimeter Avenue Roads
    const roadRingPositions = [
        { x: 0, z: 32, w: 68, l: 8 },
        { x: 0, z: -32, w: 68, l: 8 },
        { x: 32, z: 0, w: 8, l: 56 },
        { x: -32, z: 0, w: 8, l: 56 }
    ];

    const roadMat = new THREE.MeshStandardMaterial({ color: 0x11161f, roughness: 0.8 });
    roadRingPositions.forEach(r => {
        const rGeo = new THREE.PlaneGeometry(r.w, r.l);
        rGeo.rotateX(-Math.PI / 2);
        const rMesh = new THREE.Mesh(rGeo, roadMat);
        rMesh.position.set(r.x, 0.03, r.z);
        rMesh.receiveShadow = true;
        worldGroup.add(rMesh);
    });

    // Center dashed yellow lines
    for (let x = -28; x <= 28; x += 5) {
        const dash1 = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.25).rotateX(-Math.PI/2), yellowMat);
        dash1.position.set(x, 0.04, 32);
        const dash2 = dash1.clone();
        dash2.position.set(x, 0.04, -32);
        worldGroup.add(dash1, dash2);
    }

    // Parking Bay Lines in Center Plaza
    const bayRows = [4, -12];
    bayRows.forEach(bz => {
        for (let bx = -12; bx <= 12; bx += 3.5) {
            const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 5.4).rotateX(-Math.PI/2), lineMat);
            stripe.position.set(bx - 1.75, 0.04, bz);
            worldGroup.add(stripe);
        }
    });
}

function addBoundaryWall(x, z, w, l, h) {
    const geo = new THREE.BoxGeometry(w, h, l);
    const mat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, h / 2, z);
    mesh.receiveShadow = true;
    worldGroup.add(mesh);
    staticColliders.push({ x, z, halfW: w / 2, halfL: l / 2, isCone: false });
}

function buildCityBuildings(isNight) {
    const colors = [0x3b82f6, 0x64748b, 0x0ea5e9, 0x6366f1, 0x475569, 0x0284c7];
    const positions = [
        { x: -42, z: -40, w: 10, d: 10, h: 24 },
        { x: -24, z: -42, w: 12, d: 8, h: 18 },
        { x: 0, z: -42, w: 16, d: 8, h: 28 },
        { x: 24, z: -42, w: 12, d: 8, h: 20 },
        { x: 42, z: -40, w: 10, d: 10, h: 26 },
        { x: -42, z: 40, w: 10, d: 10, h: 22 },
        { x: 0, z: 42, w: 18, d: 8, h: 16 },
        { x: 42, z: 40, w: 10, d: 10, h: 25 },
        { x: -42, z: 0, w: 8, d: 22, h: 19 },
        { x: 42, z: 0, w: 8, d: 22, h: 21 }
    ];

    positions.forEach((b, i) => {
        const geo = new THREE.BoxGeometry(b.w, b.h, b.d);
        const mat = new THREE.MeshStandardMaterial({
            color: colors[i % colors.length],
            roughness: 0.4,
            metalness: 0.3
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(b.x, b.h / 2, b.z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        worldGroup.add(mesh);

        // Glowing Windows Strip
        const winMat = new THREE.MeshBasicMaterial({ color: isNight ? 0xfef08a : 0xbae6fd });
        const winGeo = new THREE.BoxGeometry(b.w + 0.1, b.h * 0.7, b.d + 0.1);
        const winMesh = new THREE.Mesh(winGeo, winMat);
        winMesh.position.set(b.x, b.h / 2, b.z);
        worldGroup.add(winMesh);

        staticColliders.push({ x: b.x, z: b.z, halfW: b.w / 2, halfL: b.d / 2, isCone: false });
    });

    // Trees around perimeter
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d4037 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32 });
    const treeCoords = [
        {x:-24, z:24}, {x:24, z:24}, {x:-24, z:-24}, {x:24, z:-24}
    ];
    treeCoords.forEach(t => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 2.5, 8), trunkMat);
        trunk.position.set(t.x, 1.25, t.z);
        const crown = new THREE.Mesh(new THREE.SphereGeometry(1.8, 10, 10), leafMat);
        crown.position.set(t.x, 3.5, t.z);
        worldGroup.add(trunk, crown);
        staticColliders.push({ x: t.x, z: t.z, halfW: 0.6, halfL: 0.6, isCone: false });
    });
}

function buildTrainingFacility() {
    // Training Pylons & Flags
    const archMat = new THREE.MeshStandardMaterial({ color: 0xf97316 });
    const pillar1 = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 1), archMat);
    pillar1.position.set(-18, 2.5, -36);
    const pillar2 = pillar1.clone();
    pillar2.position.set(18, 2.5, -36);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(38, 1.2, 1.2), archMat);
    beam.position.set(0, 5.2, -36);
    worldGroup.add(pillar1, pillar2, beam);
}

function buildStreetLamps() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 });
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const lampCoords = [
        {x:-26, z:28}, {x:0, z:28}, {x:26, z:28},
        {x:-26, z:-28}, {x:0, z:-28}, {x:26, z:-28}
    ];
    lampCoords.forEach(lc => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 6, 8), poleMat);
        pole.position.set(lc.x, 3, lc.z);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), bulbMat);
        bulb.position.set(lc.x, 6, lc.z);
        const ptLight = new THREE.PointLight(0xfef08a, 1.2, 22);
        ptLight.position.set(lc.x, 5.6, lc.z);
        worldGroup.add(pole, bulb, ptLight);
        streetLampLights.push(ptLight);
    });
}

function buildTrafficLights() {
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const tlCoords = [{x: 27, z: 27}, {x: -27, z: -27}];
    tlCoords.forEach(tc => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 4.5, 8), boxMat);
        post.position.set(tc.x, 2.25, tc.z);
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.3, 0.5), boxMat);
        head.position.set(tc.x, 4.2, tc.z);
        const redLight = new THREE.Mesh(new THREE.SphereGeometry(0.14), new THREE.MeshBasicMaterial({color: 0xff1744}));
        redLight.position.set(tc.x, 4.5, tc.z + 0.25);
        const greenLight = new THREE.Mesh(new THREE.SphereGeometry(0.14), new THREE.MeshBasicMaterial({color: 0x00e676}));
        greenLight.position.set(tc.x, 3.9, tc.z + 0.25);
        worldGroup.add(post, head, redLight, greenLight);
    });
}

// AI Traffic Loop along Perimeter Avenue
function spawnAITraffic() {
    const waypoints = [
        { x: -32, z: -32 },
        { x:  32, z: -32 },
        { x:  32, z:  32 },
        { x: -32, z:  32 }
    ];
    const colors = ["#e11d48", "#2563eb", "#eab308", "#10b981"];

    for (let i = 0; i < 4; i++) {
        const spec = CAR_MODELS[i % 3];
        const built = buildCarMesh(spec, { color: colors[i], rim: 0 }, true);
        const wp = waypoints[i];
        built.mesh.position.set(wp.x, 0, wp.z);
        trafficGroup.add(built.mesh);

        trafficCars.push({
            mesh: built.mesh,
            wheels: built.wheels,
            wpIndex: (i + 1) % waypoints.length,
            waypoints,
            speed: 7.5,
            halfW: spec.width / 2,
            halfL: spec.length / 2
        });
    }
}

function spawnPedestrians() {
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xfde68a });
    const spots = [
        { x: -37, z: -15, dir: 1 },
        { x: 37, z: 15, dir: -1 }
    ];
    spots.forEach(s => {
        const ped = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1.2, 8), bodyMat);
        body.position.y = 0.6;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), headMat);
        head.position.y = 1.45;
        ped.add(body, head);
        ped.position.set(s.x, 0, s.z);
        trafficGroup.add(ped);
        pedestrians.push({ mesh: ped, startZ: s.z, dir: s.dir, offset: 0 });
    });
}

// ---------------------- 7. MISSION LOADER & PARKING ZONE ----------------------
function startMission(missionId) {
    sound.init();
    sound.resume();

    const mission = MISSIONS.find(m => m.id === missionId) || MISSIONS[0];
    activeMission = mission;
    saveData.currentMissionId = mission.id;
    saveData.selectedMap = mission.map;
    saveGame();

    // Rebuild map if needed
    buildEnvironment(mission.map);
    const mapObj = MAPS_DATA.find(m => m.id === mission.map);
    applyTimeOfDay(mission.map === "night" ? "night" : saveData.settings.timeMode);

    // Clear previous mission props
    clearGroup(missionGroup);
    // Keep only map staticColliders, reset mission ones
    staticColliders = staticColliders.filter(c => !c.isMissionObj);

    // Spawn Player Car at Mission Start
    spawnPlayerCar(saveData.selectedCar);
    carPhysics.x = mission.start.x;
    carPhysics.y = 0;
    carPhysics.z = mission.start.z;
    carPhysics.rot = mission.start.rot;
    carPhysics.speed = 0;
    carPhysics.steerAngle = 0;
    carPhysics.gear = "D";
    updateGearUI();

    // Optional Ramp for Mission 11
    if (mission.ramp) {
        const rampGeo = new THREE.BoxGeometry(5.5, 1.5, 18);
        const rampMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
        const rampMesh = new THREE.Mesh(rampGeo, rampMat);
        rampMesh.position.set(0, 0.75, -2);
        rampMesh.receiveShadow = true;
        missionGroup.add(rampMesh);

        const slopeGeo = new THREE.BoxGeometry(5.5, 0.4, 8);
        const slopeMesh = new THREE.Mesh(slopeGeo, rampMat);
        slopeMesh.position.set(0, 0.72, 10.5);
        slopeMesh.rotation.x = 0.19;
        missionGroup.add(slopeMesh);
    }

    // Spawn Mission Obstacles (Parked Cars, Cones, Barriers)
    mission.obstacles.forEach(obs => {
        if (obs.type === "car") {
            const spec = CAR_MODELS[(obs.x + obs.z) % 2 === 0 ? 0 : 2];
            const built = buildCarMesh(spec, { color: "#64748b", rim: 0 }, true);
            built.mesh.position.set(obs.x, 0, obs.z);
            built.mesh.rotation.y = obs.rot || 0;
            missionGroup.add(built.mesh);
            staticColliders.push({
                x: obs.x, z: obs.z,
                halfW: spec.width / 2, halfL: spec.length / 2,
                isMissionObj: true, isCone: false
            });
        } else if (obs.type === "cone") {
            const coneGeo = new THREE.ConeGeometry(0.28, 0.75, 10);
            const coneMat = new THREE.MeshStandardMaterial({ color: 0xff6d00 });
            const cone = new THREE.Mesh(coneGeo, coneMat);
            cone.position.set(obs.x, 0.375, obs.z);
            cone.castShadow = true;
            missionGroup.add(cone);
            staticColliders.push({
                x: obs.x, z: obs.z,
                halfW: 0.25, halfL: 0.25,
                isMissionObj: true, isCone: true, mesh: cone
            });
        } else if (obs.type === "barrier") {
            const bGeo = new THREE.BoxGeometry(3.6, 1.0, 0.6);
            const bMat = new THREE.MeshStandardMaterial({ color: 0xef4444 });
            const barrier = new THREE.Mesh(bGeo, bMat);
            barrier.position.set(obs.x, 0.5, obs.z);
            barrier.rotation.y = obs.rot || 0;
            barrier.castShadow = true;
            missionGroup.add(barrier);
            const isRotated = Math.abs(Math.sin(obs.rot || 0)) > 0.5;
            staticColliders.push({
                x: obs.x, z: obs.z,
                halfW: isRotated ? 0.35 : 1.8,
                halfL: isRotated ? 1.8 : 0.35,
                isMissionObj: true, isCone: false
            });
        }
    });

    // Create Destination Parking Zone
    const zoneW = 3.1;
    const zoneL = 5.6;
    const zoneY = (mission.target.y || 0) + 0.06;

    const zoneGeo = new THREE.PlaneGeometry(zoneW, zoneL);
    zoneGeo.rotateX(-Math.PI / 2);
    const zoneMat = new THREE.MeshBasicMaterial({
        color: 0x00e676,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide
    });
    parkingZoneMesh = new THREE.Mesh(zoneGeo, zoneMat);
    parkingZoneMesh.position.set(mission.target.x, zoneY, mission.target.z);
    parkingZoneMesh.rotation.y = mission.target.rot;
    missionGroup.add(parkingZoneMesh);

    // Glowing Border Frame + Direction Arrow inside Parking Bay
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(zoneW, 0.15, zoneL));
    parkingZoneRing = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x00ff88 }));
    parkingZoneRing.position.set(mission.target.x, zoneY + 0.08, mission.target.z);
    parkingZoneRing.rotation.y = mission.target.rot;
    missionGroup.add(parkingZoneRing);

    // Direction Arrow indicator (+Z points forward)
    const arrowShape = new THREE.ConeGeometry(0.55, 1.1, 3);
    arrowShape.rotateX(Math.PI / 2);
    const arrowMesh = new THREE.Mesh(arrowShape, new THREE.MeshBasicMaterial({ color: 0xffffff }));
    arrowMesh.position.set(mission.target.x, zoneY + 0.12, mission.target.z);
    arrowMesh.rotation.y = mission.target.rot;
    missionGroup.add(arrowMesh);

    // Reset HUD & Runtime Counters
    missionTimer = mission.time;
    collisionCount = 0;
    collisionCooldown = 0;
    parkHoldTimer = 0;

    const lang = saveData.settings.lang;
    document.getElementById("hud-mission-title").textContent = lang === "uz" ? mission.titleUz : mission.title;
    document.getElementById("hud-mission-desc").textContent = lang === "uz" ? mission.descUz : mission.desc;
    document.getElementById("hud-hits").textContent = "0";
    document.getElementById("hud-money").textContent = saveData.money;
    document.getElementById("parking-progress-wrap").style.display = "none";

    switchScreen("game-hud");
    updateTouchControlsVisibility();
    gameState = "PLAYING";
}

// ---------------------- 8. REALISTIC VEHICLE PHYSICS & COLLISIONS ----------------------
function updatePhysics(dt) {
    if (gameState !== "PLAYING" || !activeMission) return;

    const spec = CAR_MODELS.find(c => c.id === saveData.selectedCar) || CAR_MODELS[0];
    const custom = saveData.carCustom[spec.id] || { engine: 1, brakes: 1, handling: 1, suspension: 1 };

    // Upgraded Stats
    const maxSpeed = spec.baseSpeed + (custom.engine - 1) * 2.2;
    const maxRevSpeed = maxSpeed * 0.45;
    const accelForce = spec.baseAccel + (custom.engine - 1) * 1.8;
    const brakeForce = spec.baseBraking + (custom.brakes - 1) * 3.0;
    const steerSensitivity = spec.baseHandling + (custom.handling - 1) * 0.18;

    // Read Inputs (Keyboard + Mobile Touch)
    const throttleInput = (keys["KeyW"] || keys["ArrowUp"] || touchInput.gas) ? 1 : 0;
    const brakeInput = (keys["KeyS"] || keys["ArrowDown"] || touchInput.brake) ? 1 : 0;
    const handbrake = (keys["Space"] || touchInput.handbrake);

    let steerInput = 0;
    if (keys["KeyA"] || keys["ArrowLeft"]) steerInput += 1;
    if (keys["KeyD"] || keys["ArrowRight"]) steerInput -= 1;
    if (Math.abs(touchInput.steer) > 0.02) steerInput = -touchInput.steer;

    // Automatic / Manual Gear Logic
    if (carPhysics.gear === "P") {
        carPhysics.speed *= 0.85;
    } else {
        // Intuitive desktop S/Down auto-reverse when stopped, plus explicit R gear support
        if (throttleInput > 0) {
            if (carPhysics.gear === "R") {
                carPhysics.speed -= accelForce * dt;
            } else {
                carPhysics.speed += accelForce * dt;
            }
        }

        if (brakeInput > 0) {
            if (carPhysics.gear === "R") {
                // In Reverse gear, brake pedal slows down reverse movement
                if (carPhysics.speed < -0.2) {
                    carPhysics.speed += brakeForce * dt;
                } else {
                    carPhysics.speed = 0;
                }
            } else {
                // In Drive gear, S/Down brakes if moving forward, else reverses smoothly
                if (carPhysics.speed > 0.4) {
                    carPhysics.speed -= brakeForce * dt;
                } else {
                    carPhysics.speed -= (accelForce * 0.75) * dt;
                }
            }
        }
    }

    if (handbrake) {
        const hbDecel = brakeForce * 1.6 * dt;
        if (Math.abs(carPhysics.speed) <= hbDecel) carPhysics.speed = 0;
        else carPhysics.speed -= Math.sign(carPhysics.speed) * hbDecel;
    }

    // Natural Rolling Resistance & Aerodynamic Drag
    if (throttleInput === 0 && brakeInput === 0 && !handbrake) {
        const drag = (2.6 + Math.abs(carPhysics.speed) * 0.08) * dt;
        if (Math.abs(carPhysics.speed) <= drag) carPhysics.speed = 0;
        else carPhysics.speed -= Math.sign(carPhysics.speed) * drag;
    }

    // Clamp Speed
    carPhysics.speed = Math.max(-maxRevSpeed, Math.min(maxSpeed, carPhysics.speed));

    // Speed-Dependent Steering
    const maxSteerAngle = 0.56; // ~32 degrees
    const speedFactor = 1 - Math.min(0.45, Math.abs(carPhysics.speed) / (maxSpeed * 1.4));
    const targetSteer = steerInput * maxSteerAngle * speedFactor;
    carPhysics.steerAngle += (targetSteer - carPhysics.steerAngle) * Math.min(1, dt * 10);

    // Bicycle Kinematic Steering Model
    const wheelbase = spec.length * 0.62;
    if (Math.abs(carPhysics.speed) > 0.05) {
        const angularVel = (carPhysics.speed / wheelbase) * Math.tan(carPhysics.steerAngle);
        carPhysics.rot += angularVel * dt;
    }

    // Forward Vector (+Z is local forward)
    const sinR = Math.sin(carPhysics.rot);
    const cosR = Math.cos(carPhysics.rot);
    const nextX = carPhysics.x + sinR * carPhysics.speed * dt;
    const nextZ = carPhysics.z + cosR * carPhysics.speed * dt;

    // Ramp Elevation Support (Mission 11)
    let targetY = 0;
    if (activeMission.ramp && Math.abs(nextX) < 2.6 && nextZ < 14 && nextZ > -11) {
        if (nextZ > 6) {
            targetY = ((14 - nextZ) / 8) * 1.5;
        } else {
            targetY = 1.5;
        }
    }
    carPhysics.y += (targetY - carPhysics.y) * Math.min(1, dt * 12);

    // Collision Check before committing position
    const hit = checkCollisions(nextX, nextZ, spec);
    if (!hit) {
        carPhysics.x = nextX;
        carPhysics.z = nextZ;
    } else {
        // Bounce back slightly & apply penalty
        carPhysics.speed = -carPhysics.speed * 0.35;
        handleCollisionPenalty();
    }

    // Suspension Pitch & Roll Simulation
    const targetPitch = (brakeInput ? 0.025 : (throttleInput ? -0.02 : 0)) * (Math.abs(carPhysics.speed) > 1 ? 1 : 0);
    const targetRoll = -carPhysics.steerAngle * (carPhysics.speed / maxSpeed) * 0.09;
    carPhysics.suspensionPitch += (targetPitch - carPhysics.suspensionPitch) * Math.min(1, dt * 8);
    carPhysics.suspensionRoll += (targetRoll - carPhysics.suspensionRoll) * Math.min(1, dt * 8);

    // Sync 3D Mesh
    const suspLift = ((custom.suspension || 1) - 1) * 0.035;
    playerCarMesh.position.set(carPhysics.x, carPhysics.y + suspLift, carPhysics.z);
    playerCarMesh.rotation.set(carPhysics.suspensionPitch, carPhysics.rot, carPhysics.suspensionRoll);

    // Rotate Wheels & Steer Front Pivots
    playerFrontPivots.forEach(p => p.rotation.y = carPhysics.steerAngle);
    const wheelSpin = (carPhysics.speed * dt) / 0.38;
    playerWheels.forEach(w => w.rotation.x += wheelSpin);

    // Brake Lights Glow
    if (brakeLightMat) {
        const brakingNow = brakeInput > 0 || handbrake || carPhysics.gear === "P";
        brakeLightMat.color.setHex(brakingNow ? 0xff1744 : 0x550000);
    }

    // Engine Audio
    sound.updateEngine(carPhysics.speed / maxSpeed, true);

    // Update HUD Speed & Gear Display
    const kmh = Math.round(Math.abs(carPhysics.speed) * 3.8);
    document.getElementById("hud-speed").textContent = kmh;

    if (collisionCooldown > 0) collisionCooldown -= dt;

    // Check Parking Zone Alignment & Completion
    evaluateParkingPrecision(dt);

    // Mission Countdown Timer
    missionTimer -= dt;
    if (missionTimer <= 0) {
        missionTimer = 0;
        failMission("time_up");
    }
    const mins = Math.floor(missionTimer / 60);
    const secs = Math.floor(missionTimer % 60);
    document.getElementById("hud-timer").textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function checkCollisions(nx, nz, spec) {
    const playerR = Math.min(spec.width, spec.length) * 0.46;

    // Check Static & Mission Colliders
    for (let i = 0; i < staticColliders.length; i++) {
        const c = staticColliders[i];
        const dx = Math.abs(nx - c.x);
        const dz = Math.abs(nz - c.z);
        if (dx < (c.halfW + playerR * 0.85) && dz < (c.halfL + playerR * 0.95)) {
            if (c.isCone && c.mesh) {
                c.mesh.rotation.x = Math.PI / 2.2;
            }
            return true;
        }
    }

    // Check AI Traffic Cars
    for (let i = 0; i < trafficCars.length; i++) {
        const tc = trafficCars[i];
        const dx = Math.abs(nx - tc.mesh.position.x);
        const dz = Math.abs(nz - tc.mesh.position.z);
        if (dx < (tc.halfW + playerR * 0.85) && dz < (tc.halfL + playerR * 0.95)) {
            return true;
        }
    }

    return false;
}

function handleCollisionPenalty() {
    if (collisionCooldown > 0) return;
    collisionCooldown = 1.0;
    collisionCount++;
    sound.playCollision();

    document.getElementById("hud-hits").textContent = collisionCount;
    showToast(I18N[saveData.settings.lang].collision_warn);

    if (collisionCount >= 3) {
        failMission("too_many_hits");
    }
}

function showToast(msg) {
    const toast = document.getElementById("hud-toast");
    toast.textContent = "⚠️ " + msg;
    toast.classList.remove("hidden");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.add("hidden"), 2000);
}

// ---------------------- 9. PARKING DETECTION & SENSOR SYSTEM ----------------------
function normalizeAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
}

function evaluateParkingPrecision(dt) {
    const t = activeMission.target;
    const dx = carPhysics.x - t.x;
    const dz = carPhysics.z - t.z;
    const dist = Math.hypot(dx, dz);

    // Update Parking Sensor LEDs
    updateSensorHUD(dist);

    // Angle check (must match target orientation within ~16 degrees)
    const angleDiff = Math.abs(normalizeAngle(carPhysics.rot - t.rot));
    const inBox = Math.abs(dx) < 0.72 && Math.abs(dz) < 0.95 && angleDiff < 0.28;
    const isStopped = Math.abs(carPhysics.speed) < 0.25;

    const progressWrap = document.getElementById("parking-progress-wrap");
    const progressBar = document.getElementById("parking-progress-bar");

    if (inBox) {
        parkingZoneMesh.material.color.setHex(0x00e5ff);
        parkingZoneMesh.material.opacity = 0.55;

        if (isStopped) {
            progressWrap.style.display = "block";
            parkHoldTimer += dt;
            const pct = Math.min(100, (parkHoldTimer / 1.4) * 100);
            progressBar.style.width = pct + "%";

            if (parkHoldTimer >= 1.4) {
                completeMission();
            }
        } else {
            parkHoldTimer = Math.max(0, parkHoldTimer - dt * 1.5);
            progressBar.style.width = ((parkHoldTimer / 1.4) * 100) + "%";
        }
    } else {
        parkingZoneMesh.material.color.setHex(0x00e676);
        parkingZoneMesh.material.opacity = 0.35;
        parkHoldTimer = 0;
        progressWrap.style.display = "none";
    }
}

function updateSensorHUD(dist) {
    document.getElementById("sensor-dist").textContent = dist < 15 ? dist.toFixed(1) + " m" : "-- m";
    const leds = [
        document.getElementById("led-1"),
        document.getElementById("led-2"),
        document.getElementById("led-3"),
        document.getElementById("led-4"),
        document.getElementById("led-5")
    ];
    leds.forEach(l => l.className = "led");
    if (dist < 12) leds[0].classList.add("green");
    if (dist < 8) leds[1].classList.add("green");
    if (dist < 5) leds[2].classList.add("yellow");
    if (dist < 2.8) leds[3].classList.add("yellow");
    if (dist < 1.3) leds[4].classList.add("red");
}

function completeMission() {
    gameState = "RESULT";
    sound.updateEngine(0, false);
    sound.playSuccess();

    const stars = collisionCount === 0 ? 3 : (collisionCount === 1 ? 2 : 1);
    const timeBonus = Math.round(missionTimer * 3);
    const cleanBonus = collisionCount === 0 ? 150 : 0;
    const totalCash = activeMission.reward + timeBonus + cleanBonus;
    const xpGain = 100 + stars * 40;

    // Update Save Progress
    saveData.money += totalCash;
    saveData.xp += xpGain;
    while (saveData.xp >= saveData.level * 300) {
        saveData.xp -= saveData.level * 300;
        saveData.level++;
    }
    if (!saveData.completedMissions.includes(activeMission.id)) {
        saveData.completedMissions.push(activeMission.id);
    }
    const prevStars = saveData.missionStars[activeMission.id] || 0;
    saveData.missionStars[activeMission.id] = Math.max(prevStars, stars);
    saveGame();

    // Populate Result Modal
    const lang = saveData.settings.lang;
    document.getElementById("result-title").textContent = I18N[lang].mission_complete;
    document.getElementById("result-stars").textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
    document.getElementById("result-details").innerHTML = `
        <p>Base Reward: <span>+$${activeMission.reward}</span></p>
        <p>Time & Clean Bonus: <span>+$${timeBonus + cleanBonus}</span></p>
        <p>Total Earned: <span>+$${totalCash}</span></p>
        <p>XP Gained: <span>+${xpGain} XP</span></p>
    `;

    const nextBtn = document.getElementById("btn-next-mission");
    nextBtn.style.display = activeMission.id < MISSIONS.length ? "block" : "none";
    document.getElementById("result-modal").classList.remove("hidden");
}

function failMission(reasonKey) {
    gameState = "RESULT";
    sound.updateEngine(0, false);
    const lang = saveData.settings.lang;
    document.getElementById("result-title").textContent = I18N[lang].mission_failed;
    document.getElementById("result-stars").textContent = "💥";
    document.getElementById("result-details").innerHTML = `<p style="color:#ff5252; text-align:center; width:100%;">${I18N[lang][reasonKey]}</p>`;
    document.getElementById("btn-next-mission").style.display = "none";
    document.getElementById("result-modal").classList.remove("hidden");
}

// ---------------------- 10. AI TRAFFIC & CAMERA SYSTEM ----------------------
function updateTraffic(dt) {
    trafficCars.forEach(tc => {
        const target = tc.waypoints[tc.wpIndex];
        const dx = target.x - tc.mesh.position.x;
        const dz = target.z - tc.mesh.position.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 1.5) {
            tc.wpIndex = (tc.wpIndex + 1) % tc.waypoints.length;
        } else {
            // Check distance to player car to brake politely
            const distToPlayer = Math.hypot(carPhysics.x - tc.mesh.position.x, carPhysics.z - tc.mesh.position.z);
            const curSpeed = distToPlayer < 7.5 ? 0 : tc.speed;

            const angle = Math.atan2(dx, dz);
            tc.mesh.rotation.y = angle;
            tc.mesh.position.x += Math.sin(angle) * curSpeed * dt;
            tc.mesh.position.z += Math.cos(angle) * curSpeed * dt;
            tc.wheels.forEach(w => w.rotation.x += (curSpeed * dt) / 0.38);
        }
    });

    pedestrians.forEach(p => {
        p.offset += p.dir * 1.4 * dt;
        if (Math.abs(p.offset) > 14) p.dir *= -1;
        p.mesh.position.z = p.startZ + p.offset;
    });
}

function updateCamera(dt) {
    if (!playerCarMesh) return;

    if (gameState === "MENU") {
        const t = performance.now() * 0.00035;
        camera.position.set(Math.cos(t) * 14, 5.5, Math.sin(t) * 14);
        camera.lookAt(0, 1.2, 0);
        return;
    }

    if (gameState === "GARAGE") {
        const t = performance.now() * 0.0006;
        camera.position.set(carPhysics.x + Math.cos(t) * 5.8, 2.5, carPhysics.z + Math.sin(t) * 5.8);
        camera.lookAt(carPhysics.x, 0.9, carPhysics.z);
        return;
    }

    const mode = CAMERA_MODES[cameraModeIdx];
    const sinR = Math.sin(carPhysics.rot);
    const cosR = Math.cos(carPhysics.rot);
    const lerpSpeed = Math.min(1, dt * 8);

    if (mode === "Chase") {
        const desiredPos = new THREE.Vector3(
            carPhysics.x - sinR * 7.5,
            carPhysics.y + 3.6,
            carPhysics.z - cosR * 7.5
        );
        camera.position.lerp(desiredPos, lerpSpeed);
        camera.lookAt(carPhysics.x + sinR * 4, carPhysics.y + 1.1, carPhysics.z + cosR * 4);
    } else if (mode === "Cockpit") {
        camera.position.set(
            carPhysics.x - sinR * 0.15,
            carPhysics.y + 1.25,
            carPhysics.z - cosR * 0.15
        );
        camera.lookAt(carPhysics.x + sinR * 12, carPhysics.y + 1.15, carPhysics.z + cosR * 12);
    } else if (mode === "Hood") {
        camera.position.set(
            carPhysics.x + sinR * 0.9,
            carPhysics.y + 1.15,
            carPhysics.z + cosR * 0.9
        );
        camera.lookAt(carPhysics.x + sinR * 15, carPhysics.y + 0.95, carPhysics.z + cosR * 15);
    } else if (mode === "Reverse") {
        camera.position.set(
            carPhysics.x + sinR * 6.5,
            carPhysics.y + 3.2,
            carPhysics.z + cosR * 6.5
        );
        camera.lookAt(carPhysics.x - sinR * 4, carPhysics.y + 0.9, carPhysics.z - cosR * 4);
    } else if (mode === "Top-Down") {
        const desiredPos = new THREE.Vector3(carPhysics.x, carPhysics.y + 16, carPhysics.z - 2);
        camera.position.lerp(desiredPos, lerpSpeed);
        camera.lookAt(carPhysics.x, carPhysics.y, carPhysics.z);
    }
}

// ---------------------- 11. UI CONTROLLERS & EVENT BINDINGS ----------------------
function switchScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
}

function applyTranslations() {
    const lang = saveData.settings.lang;
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });
}

function refreshMainMenuUI() {
    document.getElementById("menu-level").textContent = saveData.level;
    const xpPct = Math.min(100, (saveData.xp / (saveData.level * 300)) * 100);
    document.getElementById("menu-xp-fill").style.width = xpPct + "%";
    document.getElementById("menu-money").textContent = saveData.money;

    const activeSpec = CAR_MODELS.find(c => c.id === saveData.selectedCar) || CAR_MODELS[0];
    document.getElementById("menu-car-name").textContent = activeSpec.name;

    const ranks = ["Rookie Driver", "Street Parker", "Precision Pro", "Master Valet", "Parking Legend"];
    document.getElementById("menu-rank").textContent = ranks[Math.min(ranks.length - 1, Math.floor((saveData.level - 1) / 2))];
}

// Garage UI Logic
function openGarage() {
    garageCarIndex = CAR_MODELS.findIndex(c => c.id === saveData.selectedCar);
    if (garageCarIndex < 0) garageCarIndex = 0;
    carPhysics.x = 0; carPhysics.y = 0; carPhysics.z = 0; carPhysics.rot = Math.PI * 0.25;
    gameState = "GARAGE";
    switchScreen("garage-screen");
    renderGarageCar();
}

function renderGarageCar() {
    const spec = CAR_MODELS[garageCarIndex];
    const custom = saveData.carCustom[spec.id];
    const isUnlocked = saveData.unlockedCars.includes(spec.id);
    const isSelected = saveData.selectedCar === spec.id;
    const lang = saveData.settings.lang;

    spawnPlayerCar(spec.id);
    playerCarMesh.position.set(0, 0, 0);
    playerCarMesh.rotation.set(0, Math.PI * 0.25, 0);

    document.getElementById("garage-money").textContent = saveData.money;
    document.getElementById("garage-car-name").textContent = spec.name;
    document.getElementById("garage-car-class").textContent = spec.class;

    // Stat bars including upgrades
    const spdPct = Math.min(100, ((spec.baseSpeed + (custom.engine - 1) * 2.2) / 45) * 100);
    const accPct = Math.min(100, ((spec.baseAccel + (custom.engine - 1) * 1.8) / 30) * 100);
    const hndPct = Math.min(100, ((spec.baseHandling + (custom.handling - 1) * 0.18) / 4.0) * 100);
    const brkPct = Math.min(100, ((spec.baseBraking + (custom.brakes - 1) * 3.0) / 50) * 100);

    document.getElementById("stat-speed").style.width = spdPct + "%";
    document.getElementById("stat-accel").style.width = accPct + "%";
    document.getElementById("stat-handling").style.width = hndPct + "%";
    document.getElementById("stat-braking").style.width = brkPct + "%";

    const actionBtn = document.getElementById("btn-select-buy-car");
    if (isSelected) {
        actionBtn.textContent = I18N[lang].selected_btn;
        actionBtn.disabled = true;
    } else if (isUnlocked) {
        actionBtn.textContent = I18N[lang].select_btn;
        actionBtn.disabled = false;
    } else {
        actionBtn.textContent = I18N[lang].buy_btn + spec.price;
        actionBtn.disabled = saveData.money < spec.price;
    }

    // Swatches
    const swatchContainer = document.getElementById("color-swatches");
    swatchContainer.innerHTML = "";
    PAINT_COLORS.forEach(hex => {
        const div = document.createElement("div");
        div.className = "swatch" + (custom.color === hex ? " active" : "");
        div.style.backgroundColor = hex;
        div.onclick = () => {
            if (!isUnlocked) return;
            sound.playClick();
            custom.color = hex;
            saveGame();
            renderGarageCar();
        };
        swatchContainer.appendChild(div);
    });

    // Rims
    document.querySelectorAll(".rim-btn").forEach(btn => {
        const rIdx = parseInt(btn.getAttribute("data-rim"));
        btn.classList.toggle("active", custom.rim === rIdx);
        btn.onclick = () => {
            if (!isUnlocked) return;
            const cost = rIdx * 300;
            if (custom.rim !== rIdx && saveData.money >= cost) {
                sound.playClick();
                saveData.money -= cost;
                custom.rim = rIdx;
                saveGame();
                renderGarageCar();
            }
        };
    });

    // Upgrades
    ["engine", "brakes", "handling", "suspension"].forEach(stat => {
        const lvl = custom[stat] || 1;
        document.getElementById(`lvl-${stat}`).textContent = `Lv. ${lvl}/5`;
        const btn = document.querySelector(`.btn-upgrade[data-stat="${stat}"]`);
        const cost = lvl * 350;
        if (lvl >= 5) {
            btn.textContent = "MAX";
            btn.disabled = true;
        } else {
            btn.textContent = "$" + cost;
            btn.disabled = !isUnlocked || saveData.money < cost;
        }
    });
}

// Missions Grid UI
function openMissions() {
    switchScreen("missions-screen");
    const grid = document.getElementById("missions-grid");
    grid.innerHTML = "";
    const lang = saveData.settings.lang;

    const totalStars = Object.values(saveData.missionStars).reduce((a, b) => a + b, 0);
    document.getElementById("total-stars").textContent = totalStars;

    const highestUnlocked = Math.max(1, ...saveData.completedMissions.map(id => id + 1));

    MISSIONS.forEach(m => {
        const locked = m.id > highestUnlocked;
        const stars = saveData.missionStars[m.id] || 0;
        const card = document.createElement("div");
        card.className = "mission-card" + (locked ? " locked" : "");
        card.innerHTML = `
            <div class="mission-card-top">
                <span class="mission-num">#${m.id}</span>
                <span>${locked ? "🔒" : "⭐".repeat(stars) + "☆".repeat(3 - stars)}</span>
            </div>
            <h4>${lang === "uz" ? m.titleUz : m.title}</h4>
            <p>${lang === "uz" ? m.descUz : m.desc}</p>
            <div style="font-size:0.78rem; color:var(--success); font-weight:700;">+$${m.reward} • ${m.map.toUpperCase()}</div>
        `;
        if (!locked) {
            card.onclick = () => {
                sound.playClick();
                startMission(m.id);
            };
        }
        grid.appendChild(card);
    });
}

// Maps UI
function openMaps() {
    switchScreen("maps-screen");
    document.getElementById("maps-money").textContent = saveData.money;
    const container = document.getElementById("maps-container");
    container.innerHTML = "";
    const lang = saveData.settings.lang;
    const highestUnlocked = Math.max(1, ...saveData.completedMissions.map(id => id + 1));

    MAPS_DATA.forEach(map => {
        const locked = highestUnlocked < map.unlockMission;
        const card = document.createElement("div");
        card.className = "map-card";
        card.innerHTML = `
            <div class="map-preview" style="background: rgba(0,229,255,0.1);">${map.icon}</div>
            <h3>${lang === "uz" ? map.nameUz : map.name}</h3>
            <p style="font-size:0.85rem; color:var(--text-muted);">${lang === "uz" ? map.descUz : map.desc}</p>
            <button class="btn-primary" ${locked ? "disabled" : ""}>
                ${locked ? `🔒 Unlock at Mission #${map.unlockMission}` : `▶ DRIVE HERE`}
            </button>
        `;
        if (!locked) {
            card.querySelector("button").onclick = () => {
                sound.playClick();
                startMission(map.unlockMission);
            };
        }
        container.appendChild(card);
    });
}

function updateGearUI() {
    document.querySelectorAll(".gear-btn").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-gear") === carPhysics.gear);
    });
}

function updateTouchControlsVisibility() {
    const mode = saveData.settings.touchMode;
    const el = document.getElementById("touch-controls");
    if (mode === "on") {
        el.style.display = "flex";
    } else if (mode === "off") {
        el.style.display = "none";
    } else {
        const isTouch = ("ontouchstart" in window) || navigator.maxTouchPoints > 0 || window.innerWidth <= 900;
        el.style.display = isTouch ? "flex" : "none";
    }
}

// Bind All Buttons & Controls
function bindEvents() {
    // Navigation Back Buttons
    document.querySelectorAll(".btn-back").forEach(btn => {
        btn.onclick = () => {
            sound.playClick();
            const target = btn.getAttribute("data-target");
            if (target === "main-menu") {
                gameState = "MENU";
                spawnPlayerCar(saveData.selectedCar);
                playerCarMesh.position.set(0, 0, 0);
                playerCarMesh.rotation.set(0, 0, 0);
                refreshMainMenuUI();
            }
            switchScreen(target);
        };
    });

    // Main Menu Buttons
    document.getElementById("btn-play").onclick = () => {
        sound.playClick();
        startMission(saveData.currentMissionId || 1);
    };

    document.getElementById("btn-garage").onclick = () => {
        sound.playClick();
        openGarage();
    };

    document.getElementById("btn-missions").onclick = () => {
        sound.playClick();
        openMissions();
    };

    document.getElementById("btn-maps").onclick = () => {
        sound.playClick();
        openMaps();
    };

    document.getElementById("btn-settings").onclick = () => {
        sound.playClick();
        document.getElementById("setting-lang").value = saveData.settings.lang;
        document.getElementById("setting-graphics").value = saveData.settings.graphics;
        document.getElementById("setting-time").value = saveData.settings.timeMode;
        document.getElementById("setting-sfx").value = saveData.settings.sfxVol;
        document.getElementById("setting-music").value = saveData.settings.musicVol;
        document.getElementById("setting-touch").value = saveData.settings.touchMode;
        switchScreen("settings-screen");
    };

    document.getElementById("btn-lang-toggle").onclick = () => {
        sound.playClick();
        saveData.settings.lang = saveData.settings.lang === "en" ? "uz" : "en";
        saveGame();
        applyTranslations();
    };

    // Daily Challenge Modal
    document.getElementById("btn-daily").onclick = () => {
        sound.playClick();
        const today = new Date().toDateString();
        const claimed = saveData.lastDailyDate === today;
        document.getElementById("modal-title").textContent = "🎁 Daily Driver Bonus";
        document.getElementById("modal-body").innerHTML = `
            <p style="margin-bottom:14px;">Claim your daily login & practice reward to upgrade your garage!</p>
            <button id="claim-daily-btn" class="btn-primary" style="width:100%;" ${claimed ? "disabled" : ""}>
                ${claimed ? "✅ Claimed Today" : "💰 Claim +$750"}
            </button>
        `;
        document.getElementById("modal-overlay").classList.remove("hidden");
        const claimBtn = document.getElementById("claim-daily-btn");
        if (!claimed) {
            claimBtn.onclick = () => {
                sound.playSuccess();
                saveData.money += 750;
                saveData.lastDailyDate = today;
                saveGame();
                refreshMainMenuUI();
                claimBtn.textContent = "✅ Claimed Today";
                claimBtn.disabled = true;
            };
        }
    };

    // Achievements Modal
    document.getElementById("btn-achievements").onclick = () => {
        sound.playClick();
        document.getElementById("modal-title").textContent = "🏆 Achievements";
        const body = document.getElementById("modal-body");
        body.innerHTML = "";
        ACHIEVEMENTS.forEach(ach => {
            const unlocked = ach.check(saveData);
            const claimed = saveData.claimedAchievements.includes(ach.id);
            const row = document.createElement("div");
            row.className = "upgrade-card";
            row.style.marginBottom = "10px";
            row.innerHTML = `
                <div>
                    <strong>${ach.title}</strong>
                    <span style="color:var(--text-muted);">${ach.desc}</span>
                </div>
                <button class="btn-upgrade" ${(!unlocked || claimed) ? "disabled" : ""}>
                    ${claimed ? "Done" : (unlocked ? `+$${ach.reward}` : "Locked")}
                </button>
            `;
            if (unlocked && !claimed) {
                row.querySelector("button").onclick = () => {
                    sound.playSuccess();
                    saveData.money += ach.reward;
                    saveData.claimedAchievements.push(ach.id);
                    saveGame();
                    refreshMainMenuUI();
                    document.getElementById("btn-achievements").click();
                };
            }
            body.appendChild(row);
        });
        document.getElementById("modal-overlay").classList.remove("hidden");
    };

    document.getElementById("btn-close-modal").onclick = () => {
        sound.playClick();
        document.getElementById("modal-overlay").classList.add("hidden");
    };

    // Garage Controls
    document.getElementById("prev-car").onclick = () => {
        sound.playClick();
        garageCarIndex = (garageCarIndex - 1 + CAR_MODELS.length) % CAR_MODELS.length;
        renderGarageCar();
    };

    document.getElementById("next-car").onclick = () => {
        sound.playClick();
        garageCarIndex = (garageCarIndex + 1) % CAR_MODELS.length;
        renderGarageCar();
    };

    document.getElementById("btn-select-buy-car").onclick = () => {
        sound.playClick();
        const spec = CAR_MODELS[garageCarIndex];
        if (saveData.unlockedCars.includes(spec.id)) {
            saveData.selectedCar = spec.id;
            saveGame();
            renderGarageCar();
        } else if (saveData.money >= spec.price) {
            saveData.money -= spec.price;
            saveData.unlockedCars.push(spec.id);
            saveData.selectedCar = spec.id;
            sound.playSuccess();
            saveGame();
            renderGarageCar();
        }
    };

    document.querySelectorAll(".btn-upgrade").forEach(btn => {
        btn.onclick = () => {
            const stat = btn.getAttribute("data-stat");
            const spec = CAR_MODELS[garageCarIndex];
            const custom = saveData.carCustom[spec.id];
            const lvl = custom[stat] || 1;
            const cost = lvl * 350;
            if (lvl < 5 && saveData.money >= cost) {
                sound.playClick();
                saveData.money -= cost;
                custom[stat] = lvl + 1;
                saveGame();
                renderGarageCar();
            }
        };
    });

    // Settings Listeners
    document.getElementById("setting-lang").onchange = (e) => {
        saveData.settings.lang = e.target.value;
        saveGame();
        applyTranslations();
    };
    document.getElementById("setting-graphics").onchange = (e) => {
        saveData.settings.graphics = e.target.value;
        saveGame();
        applyGraphicsSettings();
    };
    document.getElementById("setting-time").onchange = (e) => {
        saveData.settings.timeMode = e.target.value;
        saveGame();
        applyTimeOfDay(e.target.value);
    };
    document.getElementById("setting-sfx").oninput = (e) => {
        saveData.settings.sfxVol = parseFloat(e.target.value);
        saveGame();
    };
    document.getElementById("setting-music").oninput = (e) => {
        saveData.settings.musicVol = parseFloat(e.target.value);
        saveGame();
    };
    document.getElementById("setting-touch").onchange = (e) => {
        saveData.settings.touchMode = e.target.value;
        saveGame();
        updateTouchControlsVisibility();
    };
    document.getElementById("btn-reset-save").onclick = () => {
        localStorage.removeItem("ucps3d_save_v1");
        saveData = JSON.parse(JSON.stringify(DEFAULT_SAVE));
        saveGame();
        applyTranslations();
        refreshMainMenuUI();
        switchScreen("main-menu");
    };

    // In-Game HUD Controls
    document.getElementById("btn-pause").onclick = () => {
        if (gameState !== "PLAYING") return;
        sound.playClick();
        gameState = "PAUSED";
        sound.updateEngine(0, false);
        document.getElementById("pause-menu").classList.remove("hidden");
    };

    document.getElementById("btn-resume").onclick = () => {
        sound.playClick();
        document.getElementById("pause-menu").classList.add("hidden");
        gameState = "PLAYING";
    };

    document.getElementById("btn-restart-mission").onclick = () => {
        sound.playClick();
        document.getElementById("pause-menu").classList.add("hidden");
        startMission(activeMission.id);
    };

    document.getElementById("btn-quit-menu").onclick = () => {
        sound.playClick();
        document.getElementById("pause-menu").classList.add("hidden");
        gameState = "MENU";
        sound.updateEngine(0, false);
        refreshMainMenuUI();
        switchScreen("main-menu");
    };

    document.getElementById("btn-camera").onclick = () => {
        sound.playClick();
        cameraModeIdx = (cameraModeIdx + 1) % CAMERA_MODES.length;
        document.getElementById("cam-label").textContent = CAMERA_MODES[cameraModeIdx];
    };

    document.getElementById("btn-reset-car").onclick = () => {
        if (!activeMission || gameState !== "PLAYING") return;
        sound.playClick();
        carPhysics.x = activeMission.start.x;
        carPhysics.y = 0;
        carPhysics.z = activeMission.start.z;
        carPhysics.rot = activeMission.start.rot;
        carPhysics.speed = 0;
    };

    document.getElementById("btn-headlights").onclick = () => {
        sound.playClick();
        headlightsManual = true;
        carPhysics.headlightsOn = !carPhysics.headlightsOn;
        updateHeadlightMeshes();
    };

    // Gear Buttons
    document.querySelectorAll(".gear-btn").forEach(btn => {
        btn.onclick = () => {
            sound.playClick();
            carPhysics.gear = btn.getAttribute("data-gear");
            updateGearUI();
        };
    });

    // Result Modal Buttons
    document.getElementById("btn-next-mission").onclick = () => {
        sound.playClick();
        document.getElementById("result-modal").classList.add("hidden");
        startMission(Math.min(MISSIONS.length, activeMission.id + 1));
    };

    document.getElementById("btn-retry-mission").onclick = () => {
        sound.playClick();
        document.getElementById("result-modal").classList.add("hidden");
        startMission(activeMission.id);
    };

    document.getElementById("btn-result-menu").onclick = () => {
        sound.playClick();
        document.getElementById("result-modal").classList.add("hidden");
        gameState = "MENU";
        refreshMainMenuUI();
        switchScreen("main-menu");
    };

    // Keyboard Events
    window.addEventListener("keydown", (e) => {
        keys[e.code] = true;
        if (e.code === "KeyC" && gameState === "PLAYING") {
            cameraModeIdx = (cameraModeIdx + 1) % CAMERA_MODES.length;
            document.getElementById("cam-label").textContent = CAMERA_MODES[cameraModeIdx];
        }
    });

    window.addEventListener("keyup", (e) => {
        keys[e.code] = false;
    });

    // Touch Pedals & Steering Wheel
    bindTouchControls();
}

function bindTouchControls() {
    const gasBtn = document.getElementById("touch-gas");
    const brakeBtn = document.getElementById("touch-brake");
    const hbBtn = document.getElementById("touch-handbrake");
    const wheel = document.getElementById("steering-wheel");

    const bindHold = (el, prop) => {
        const start = (e) => { e.preventDefault(); sound.init(); touchInput[prop] = true; el.classList.add("pressed"); };
        const end = (e) => { e.preventDefault(); touchInput[prop] = false; el.classList.remove("pressed"); };
        el.addEventListener("touchstart", start, { passive: false });
        el.addEventListener("touchend", end);
        el.addEventListener("touchcancel", end);
        el.addEventListener("mousedown", start);
        el.addEventListener("mouseup", end);
        el.addEventListener("mouseleave", end);
    };

    bindHold(gasBtn, "gas");
    bindHold(brakeBtn, "brake");
    bindHold(hbBtn, "handbrake");

    // Interactive Steering Wheel Drag
    let wheelActive = false;
    const updateWheel = (clientX, clientY) => {
        const rect = wheel.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const angle = Math.atan2(clientY - cy, clientX - cx);
        // Map horizontal offset cleanly
        const normX = Math.max(-1, Math.min(1, (clientX - cx) / (rect.width * 0.55)));
        touchInput.steer = normX;
        wheel.style.transform = `rotate(${normX * 110}deg)`;
    };

    const resetWheel = () => {
        wheelActive = false;
        touchInput.steer = 0;
        wheel.style.transform = "rotate(0deg)";
    };

    wheel.addEventListener("touchstart", (e) => {
        e.preventDefault();
        sound.init();
        wheelActive = true;
        const t = e.touches[0];
        updateWheel(t.clientX, t.clientY);
    }, { passive: false });

    wheel.addEventListener("touchmove", (e) => {
        if (!wheelActive) return;
        e.preventDefault();
        const t = e.touches[0];
        updateWheel(t.clientX, t.clientY);
    }, { passive: false });

    wheel.addEventListener("touchend", resetWheel);
    wheel.addEventListener("touchcancel", resetWheel);

    wheel.addEventListener("mousedown", (e) => {
        wheelActive = true;
        updateWheel(e.clientX, e.clientY);
    });
    window.addEventListener("mousemove", (e) => {
        if (wheelActive) updateWheel(e.clientX, e.clientY);
    });
    window.addEventListener("mouseup", () => {
        if (wheelActive) resetWheel();
    });
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateTouchControlsVisibility();
}

// ---------------------- 12. MAIN ANIMATION LOOP & BOOTSTRAP ----------------------
let lastTime = performance.now();

function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (gameState === "PLAYING") {
        updatePhysics(dt);
        updateTraffic(dt);
    }

    updateCamera(dt);
    renderer.render(scene, camera);
}

window.addEventListener("DOMContentLoaded", () => {
    const progressEl = document.getElementById("load-progress");
    progressEl.style.width = "40%";

    initThree();
    bindEvents();
    applyTranslations();
    refreshMainMenuUI();

    progressEl.style.width = "100%";
    setTimeout(() => {
        switchScreen("main-menu");
        requestAnimationFrame(animate);
    }, 450);
});
