import type {
  MapLandmark,
  RoleRotationGuide,
  RotationPhaseId,
  RotationRoleId,
} from "../types/rotation-map.types";

/** Ukuran kanvas resmi peta Sanctum Island (`public/images/land-of-dawn-map.webp`) */
export const MAP_CANVAS_WIDTH = 1000;
export const MAP_CANVAS_HEIGHT = 544;

export const ROTATION_PHASE_TABS: ReadonlyArray<{
  id: RotationPhaseId;
  label: string;
  timeRange: string;
  summary: string;
}> = [
  {
    id: "EARLY",
    label: "Early Game",
    timeRange: "00:00 – 05:00",
    summary:
      "Pembukaan farming buff, perebutan Lithowanderer (00:43), Level 4, gank Gold Lane, dan Turtle pertama (02:00).",
  },
  {
    id: "MID",
    label: "Mid Game",
    timeRange: "05:00 – 12:00",
    summary:
      "Kontrol Mid-Triangle, penghancuran Outer/Inner Turret, invasi hutan lawan, dan setup Lord pertama (08:00).",
  },
  {
    id: "LATE",
    label: "Late Game",
    timeRange: "12:00+",
    summary:
      "Visi sungai penuh, perebutan Enhanced/Evolved Lord, manajemen wave 3 lane, dan siege terkoordinasi ke Base lawan.",
  },
];

/**
 * Landmark penting yang dikalibrasi tepat di atas peta asli Land of Dawn — Sanctum Island
 * (kanvas 1000×544: Blue Base bawah-kiri, Red Base atas-kanan, Gold Lane atas-kiri,
 * EXP Lane bawah-kanan, Pit Lord sungai atas-kiri, Pit Turtle sungai bawah-kanan).
 */
export const LAND_OF_DAWN_LANDMARKS: readonly MapLandmark[] = [
  {
    id: "blue-base",
    label: "Base Tim Biru (Tim Kita)",
    shortLabel: "BASE",
    category: "BASE",
    team: "BLUE",
    point: { x: 182, y: 412 },
    spawnNote: "Titik awal 00:00",
    description:
      "Nexus/Base tim kita di sudut kiri-bawah. Menjadi titik awal rotasi menit 00:00 dan pertahanan terakhir saat late game.",
  },
  {
    id: "red-base",
    label: "Base Tim Merah (Lawan)",
    shortLabel: "ENEMY",
    category: "BASE",
    team: "RED",
    point: { x: 732, y: 66 },
    spawnNote: "Target akhir",
    description:
      "Base tim lawan di sudut kanan-atas yang menjadi target penghancuran setelah merobohkan Inhibitor Turret bersama Lord.",
  },
  {
    id: "lord-pit",
    label: "Pit Lord (Sungai Atas-Kiri)",
    shortLabel: "LORD",
    category: "OBJECTIVE",
    team: "NEUTRAL",
    point: { x: 398, y: 122 },
    spawnNote: "Spawn 08:00 · Evolved 18:00",
    description:
      "Objektif penentu Mid–Late Game di sisi sungai dekat Gold Lane. Mengamankan Lord memaksa pertahanan lawan terpecah saat mendorong jalur terlemah.",
  },
  {
    id: "turtle-pit",
    label: "Pit Turtle (Sungai Bawah-Kanan)",
    shortLabel: "TURTLE",
    category: "OBJECTIVE",
    team: "NEUTRAL",
    point: { x: 688, y: 286 },
    spawnNote: "Spawn 02:00",
    description:
      "Objektif utama Early–Mid Game di sisi sungai dekat EXP Lane. Memberikan Gold, EXP seluruh tim, dan shield bagi Jungler pengambilnya.",
  },
  {
    id: "lithowanderer",
    label: "Lithowanderer (Cabbage Sungai)",
    shortLabel: "LITHO",
    category: "JUNGLE",
    team: "NEUTRAL",
    point: { x: 445, y: 138 },
    spawnNote: "Spawn 00:43",
    description:
      "Monster sungai awal yang memberi Walkie Grass (kecepatan gerak & regenerasi Mana di sungai) serta mempercepat Level 4 Jungler.",
  },
  {
    id: "blue-purple-buff",
    label: "Purple Buff Kita (Blue Buff)",
    shortLabel: "PURPLE",
    category: "BUFF",
    team: "BLUE",
    point: { x: 352, y: 200 },
    spawnNote: "Spawn 00:25",
    description:
      "Mengurangi cooldown skill dan biaya Mana/Energi secara signifikan. Krusial untuk Jungler Assassin/berbasis energi.",
  },
  {
    id: "blue-orange-buff",
    label: "Orange Buff Kita (Red Buff)",
    shortLabel: "ORANGE",
    category: "BUFF",
    team: "BLUE",
    point: { x: 508, y: 336 },
    spawnNote: "Spawn 00:25",
    description:
      "Memberikan True Damage tambahan dan efek slow pada serangan. Sangat kuat untuk duel awal dan gank side lane.",
  },
  {
    id: "red-orange-buff",
    label: "Orange Buff Lawan",
    shortLabel: "E-ORNG",
    category: "BUFF",
    team: "RED",
    point: { x: 534, y: 92 },
    spawnNote: "Target Invasi",
    description:
      "Buff merah lawan di sisi atas-tengah; sering jadi jalur flank menuju Lord atau target invasi saat tim unggul tempo.",
  },
  {
    id: "red-purple-buff",
    label: "Purple Buff Lawan",
    shortLabel: "E-PURP",
    category: "BUFF",
    team: "RED",
    point: { x: 702, y: 186 },
    spawnNote: "Target Invasi",
    description:
      "Area buff ungu lawan di sisi kanan; menjadi target utama invasi pasca-Turtle atau saat Mid Outer Turret lawan runtuh.",
  },
  {
    id: "gold-crab",
    label: "Gold Crab (Jalur Gold Atas-Kiri)",
    shortLabel: "CRAB $",
    category: "JUNGLE",
    team: "NEUTRAL",
    point: { x: 310, y: 114 },
    spawnNote: "Spawn 00:45",
    description:
      "Sumber gold ekstra di dekat Gold Lane. Wajib dipantau agar Gold Laner tidak terkena gank dari semak sungai saat mengambilnya.",
  },
  {
    id: "exp-crab",
    label: "EXP Crab (Jalur EXP Bawah-Kanan)",
    shortLabel: "CRAB Σ",
    category: "JUNGLE",
    team: "NEUTRAL",
    point: { x: 812, y: 304 },
    spawnNote: "Spawn 00:45",
    description:
      "Membantu EXP Laner mencapai Level 4 lebih cepat sebelum kontes Turtle pertama pada menit 02:00.",
  },
];

export const ROLE_ROTATION_GUIDES: readonly RoleRotationGuide[] = [
  // =========================================================================
  // 1. JUNGLER
  // =========================================================================
  {
    id: "JUNGLER",
    label: "Jungler",
    shortLabel: "Jungler",
    laneLabel: "Jungle · Objektif & Tempo",
    color: "#22D3EE",
    accentBg: "bg-[#22D3EE]/15 border-[#22D3EE]/50 text-[#22D3EE]",
    coreIdentity:
      "Pengendali tempo permainan, pemegang Retribution, dan penentu kontes Turtle serta Lord.",
    keyResponsibility:
      "Mencapai Level 4 secepat mungkin dengan rute buff efisien (mulai berlawanan arah target gank), menekan Gold Lane, lalu mengunci Turtle & Lord dengan Retribution disiplin.",
    phases: {
      EARLY: {
        phase: "EARLY",
        phaseTitle: "Rute Buff ke Level 4, Gank Gold & Turtle Pertama",
        timeRange: "00:00 – 05:00",
        macroGoal:
          "Mulai dari Orange Buff (bawah) menuju Purple Buff (atas-kiri) agar tepat Level 4 di dekat Gold Lane untuk gank 01:35 sebelum turun ke Pit Turtle (02:00).",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "00:25",
            title: "Mulai Orange Buff Kita (Rute Menuju Gold Lane)",
            zoneLabel: "Orange Buff Kita",
            point: { x: 508, y: 336 },
            objective: "Clear buff pertama cepat tanpa membuang Retribution sia-sia.",
            execution:
              "Mulai di Orange Buff (sisi bawah) lalu ambil camp kecil sekitarnya supaya jalur rotasi mengarah naik ke Purple Buff dan Gold Lane. Simpan Retribution bila tidak terancam invasi.",
            avoidMistake:
              "Memakai Retribution di awal saat tidak perlu sehingga kalah kontes Lithowanderer 00:43.",
            rankedModeNote: {
              SOLO: "Tarik buff ke semak dan jangan paksa duel jika Roam lawan menginvasi sendirian — tukar cepat ke sisi berlawanan.",
              DUO: "Minta partner Mid/Roam mengawal semak sungai agar kamu bisa clear buff tanpa gangguan.",
              TRIO: "Koordinasikan Mid-Triangle untuk memastikan posisi Jungler lawan sejak detik 00:20.",
              FIVE_MAN: "Tentukan rute split-map sejak layar loading: mulai berlawanan arah dengan lane target gank menit 01:30.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "00:52",
            title: "Ambil Purple Buff Kita (Capai Level 4)",
            zoneLabel: "Purple Buff Kita",
            point: { x: 352, y: 200 },
            controlPoint: { x: 438, y: 274 },
            objective: "Dapatkan pengurangan cooldown/energi & selesaikan camp kiri.",
            execution:
              "Habisi Purple Buff beserta camp kecil di sekitarnya agar Ultimate (Level 4) siap tepat ketika kamu berada dekat sungai atas dan Gold Lane.",
            avoidMistake:
              "Melewatkan camp kecil sehingga masih Level 3 saat melakukan gank pertama.",
            rankedModeNote: {
              SOLO: "Pantau minimap saat clear Purple Buff — jika Marksman lawan maju melewati tengah Gold Lane, langsung siap gank.",
              DUO: "Beritahu partner Gold/Roam agar memancing spell Flicker lawan sebelum kamu masuk.",
              TRIO: "Sinkronkan selesainya Purple Buff dengan rotasi Mid + Roam ke sungai atas.",
              FIVE_MAN: "Siapkan timer gank 3–4 pemain ke Gold Lane segera setelah Ultimate terbuka.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "01:12",
            title: "Kontes Lithowanderer di Sungai Atas",
            zoneLabel: "Lithowanderer (Sungai)",
            point: { x: 445, y: 138 },
            controlPoint: { x: 392, y: 162 },
            objective: "Amankan Walkie Grass untuk kecepatan gerak & kontrol visi sungai.",
            execution:
              "Kontes Lithowanderer bila Mid Laner kita unggul wave clear. Jika kalah jumlah di sungai, abaikan Litho dan langsung tekan Gold Lane atau camp aman.",
            avoidMistake:
              "Memaksakan duel 1v3 di sungai demi Litho hingga mati di menit ke-1.",
            rankedModeNote: {
              SOLO: "Lepas Litho jika Mid kita tidak datang; fokus langsung ke Gold Lane supaya tetap unggul tempo.",
              DUO: "Gunakan ping 'Gather' bersama partner Roam/Mid untuk mengamankan sungai dengan cepat.",
              TRIO: "Amankan keunggulan 3v3 di sungai dengan Mid yang sudah clear wave duluan.",
              FIVE_MAN: "Gunakan prioritas Mid + Roam untuk menjepit Jungler lawan yang nekat maju ke sungai.",
            },
          },
          {
            stepNumber: 4,
            timeWindow: "01:35",
            title: "Gank Gold Lane (Tekan Marksman Lawan)",
            zoneLabel: "Gold Lane (Atas-Kiri)",
            point: { x: 262, y: 64 },
            controlPoint: { x: 334, y: 94 },
            objective: "Eliminasi atau paksa Marksman lawan recall sebelum Turtle.",
            execution:
              "Masuk dari semak sungai atas setelah lawan maju membersihkan minion. Memaksa Flicker atau recall sudah cukup membuat Gold Laner kita menang lane.",
            avoidMistake:
              "Dive terlalu dalam ke bawah turret lawan hingga terkena trade kill sebelum Turtle.",
            rankedModeNote: {
              SOLO: "Hanya dive jika HP lawan di bawah 40% dan kamu punya skill kabur.",
              DUO: "Biarkan Roam/Gold membuka CC lebih dulu baru kamu masuk mengeksekusi.",
              TRIO: "Tutup jalur mundur lawan ke arah turret atas bersama Mid dan Roam.",
              FIVE_MAN: "Ambil 1–2 bar Gold Shield Turret bila kill berhasil, lalu langsung bergerak ke Pit Turtle.",
            },
          },
          {
            stepNumber: 5,
            timeWindow: "02:00",
            title: "Rotasi Turun & Kontes Pit Turtle Pertama",
            zoneLabel: "Pit Turtle (Sungai Bawah-Kanan)",
            point: { x: 688, y: 286 },
            controlPoint: { x: 520, y: 204 },
            objective: "Amankan Turtle pertama dengan Retribution disiplin.",
            execution:
              "Pastikan Retribution siap sebelum menyentuh Turtle. Tarik Turtle sedikit ke arah sisi tim kita (bawah-kiri pit) agar lebih sulit dicuri Jungler lawan.",
            avoidMistake:
              "Memulai Turtle sendirian tanpa visi semak lawan di kanan-atas pit sehingga mudah dicuri.",
            rankedModeNote: {
              SOLO: "Bila tim tidak berkumpul di Turtle, tukar objektif dengan mencuri buff atas lawan atau menekan Gold Turret.",
              DUO: "Minta partner Roam menjaga semak kanan-atas Pit Turtle untuk menahan Jungler musuh.",
              TRIO: "Pastikan Mid + Roam + EXP membentuk zona kontrol sebelum HP Turtle menyentuh 50%.",
              FIVE_MAN: "Terapkan zoning: EXP & Roam kunci akses masuk musuh, Jungler fokus eksekusi Retribution bersih.",
            },
          },
        ],
      },
      MID: {
        phase: "MID",
        phaseTitle: "Snowball Hutan Lawan & Setup Lord Pertama",
        timeRange: "05:00 – 12:00",
        macroGoal:
          "Buka Outer Mid Turret untuk memperluas visi, curi buff lawan saat unggul jumlah, lalu amankan Lord pertama di sungai atas-kiri (08:00).",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "05:30",
            title: "Bantu Runtuhkan Outer Mid Turret",
            zoneLabel: "Mid Lane Tengah",
            point: { x: 528, y: 212 },
            objective: "Runtuhkan Mid Turret agar seluruh akses hutan lawan terbuka lebar.",
            execution:
              "Begitu wave Mid didorong bersama Mid Laner dan Roam, bantu tekan Outer Mid Turret untuk membuka akses ke buff musuh.",
            avoidMistake:
              "Hanya farming camp sendiri padahal tim sedang unggul dan bisa membuka peta di Mid.",
            rankedModeNote: {
              SOLO: "Clear camp cepat lalu selalu muncul di Mid sebelum ikut teamfight kecil.",
              DUO: "Paksa pick-off terhadap Mage lawan di Mid bersama Roam lalu hancurkan turret.",
              TRIO: "Dorong Mid bersama-sama lalu langsung belok masuk ke hutan lawan yang terbuka.",
              FIVE_MAN: "Gunakan keunggulan Mid untuk mengunci kedua sisi sungai dan menumpuk keunggulan gold.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "06:30",
            title: "Invasi Purple Buff Lawan (Saat Unggul Jumlah)",
            zoneLabel: "Purple Buff Lawan",
            point: { x: 702, y: 186 },
            controlPoint: { x: 616, y: 194 },
            objective: "Cekik ekonomi & tempo Jungler lawan menjelang Lord.",
            execution:
              "Masuk ke buff lawan hanya saat minimap menunjukkan Jungler/Roam lawan berada di sisi lain atau baru tereliminasi.",
            avoidMistake:
              "Masuk hutan lawan sendirian tanpa visi dan memberi shutdown gold besar ke Core lawan.",
            rankedModeNote: {
              SOLO: "Hanya curi buff lawan jika minimal 3 lawan terlihat di sisi lain peta.",
              DUO: "Invasi selalu berdua bersama Roam agar punya jalur keluar aman.",
              TRIO: "Tiga pemain mengunci buff lawan lalu langsung mundur begitu camp selesai.",
              FIVE_MAN: "Catat timer respawn buff lawan (~75 detik) untuk invasi berulang yang terukur.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "07:30",
            title: "Tekan Jalur Atas (Dekat Lord) Sebelum 08:00",
            zoneLabel: "Jalur Atas (Dekat Lord)",
            point: { x: 358, y: 64 },
            controlPoint: { x: 530, y: 102 },
            objective: "Paksa lawan membersihkan minion atas sehingga kalah posisi ke Lord.",
            execution:
              "Bantu bersihkan wave atas agar minion kita menekan turret lawan tepat 20 detik sebelum Lord muncul.",
            avoidMistake:
              "Terjebak duel berkepanjangan di sisi bawah (EXP) sehingga terlambat ke Pit Lord atas.",
            rankedModeNote: {
              SOLO: "Pastikan kamu sudah berada di separuh atas peta sejak menit 07:40.",
              DUO: "Ambil pick-off cepat di sisi atas lalu langsung ping 'Attack Lord'.",
              TRIO: "Ciptakan keunggulan jumlah 3v2 di sisi atas sebelum bergeser ke Pit Lord.",
              FIVE_MAN: "Sinkronkan dorongan wave atas & Mid sebelum membuka Pit Lord.",
            },
          },
          {
            stepNumber: 4,
            timeWindow: "08:15",
            title: "Amankan Lord Pertama (08:00+)",
            zoneLabel: "Pit Lord (Sungai Atas-Kiri)",
            point: { x: 398, y: 122 },
            controlPoint: { x: 382, y: 92 },
            objective: "Kunci Lord pertama untuk merobohkan Inner Turret lawan.",
            execution:
              "Pukul Lord saat lawan kalah jumlah atau Jungler musuh tumbang. Hindari adu Retribution 50:50 — hentikan Lord dan bunuh Jungler lawan dulu bila mereka memaksa masuk.",
            avoidMistake:
              "Memaksa adu Retribution 50:50 saat seluruh 5 pemain lawan masih hidup lengkap.",
            rankedModeNote: {
              SOLO: "Mulai Lord hanya setelah minimal 1–2 musuh (terutama Jungler) mati atau terlihat jauh di bawah.",
              DUO: "Minta Roam memukul mundur Jungler lawan saat HP Lord di bawah 3.000.",
              TRIO: "Gunakan skema bait Lord: pancing lawan masuk semak sungai atas lalu eksekusi sebelum lanjut Lord.",
              FIVE_MAN: "Eksekusi disiplin 'Turn on Enemy' saat lawan mendekat, baru amankan Lord tanpa risiko.",
            },
          },
        ],
      },
      LATE: {
        phase: "LATE",
        phaseTitle: "Disiplin Nyawa, Evolved Lord & Penutupan Game",
        timeRange: "12:00+",
        macroGoal:
          "Jangan pernah mati sebelum Lord karena tanpa Retribution tim kehilangan kendali penuh atas Evolved Lord.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "13:00",
            title: "Ambil Buff Dengan Kawalan & Cek Visi Sungai",
            zoneLabel: "Purple Buff Kita",
            point: { x: 352, y: 200 },
            objective: "Pertahankan buff aktif dan Retribution siap 100%.",
            execution:
              "Ambil Purple Buff bersama Roam, jangan pernah face-check semak sendirian di menit 12+.",
            avoidMistake:
              "Terkena pick-off saat mengambil buff sendirian di menit 15 sehingga lawan mendapat Lord gratis.",
            rankedModeNote: {
              SOLO: "Tunggu terlihatnya Roam/Assassin lawan di minimap sebelum melangkah melewati sungai.",
              DUO: "Selalu bergerak beriringan dengan Roam saat mengambil buff atau membersihkan area sungai.",
              TRIO: "Kuasai semak antara Mid dan Pit Lord bersama Mid & Roam.",
              FIVE_MAN: "Lakukan clear visi penuh di kuadran atas 30 detik sebelum respawn Lord.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "14:00",
            title: "Eksekusi Enhanced / Evolved Lord",
            zoneLabel: "Pit Lord (Atas-Kiri)",
            point: { x: 398, y: 122 },
            controlPoint: { x: 374, y: 164 },
            objective: "Kunci Lord sebagai pembuka Inhibitor & Base lawan.",
            execution:
              "Hitung kombo burst + Retribution secara presisi. Setelah Lord didapat, rapikan wave agar 3 jalur menabrak Base bersamaan.",
            avoidMistake:
              "Mengejar kill sendirian ke base lawan setelah Lord mati sehingga tim tidak lengkap saat siege.",
            rankedModeNote: {
              SOLO: "Simpan skill burst tertinggi untuk digabung dengan Retribution di detik terakhir.",
              DUO: "Minta partner menghentikan CC lawan yang mengarah padamu di 2 detik terakhir Lord.",
              TRIO: "Gunakan kontrol semak kanan Pit Lord untuk mencegah steal dari Jungler lawan.",
              FIVE_MAN: "Koordinasikan hitungan mundur burst + Retribution secara serentak.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "15:00",
            title: "Kawal Lord Masuk ke Inhibitor & Base Lawan",
            zoneLabel: "Base Tim Merah",
            point: { x: 710, y: 82 },
            controlPoint: { x: 562, y: 92 },
            objective: "Akhiri pertandingan bersama gelombang Lord & minion.",
            execution:
              "Tunggu Lord menabrak Inhibitor Turret lebih dulu, fokuskan damage ke Core lawan atau langsung kunci Base begitu minion masuk.",
            avoidMistake:
              "Masuk lebih cepat sebelum Lord & minion menyentuh turret sehingga terkena wipe-out dan comeback.",
            rankedModeNote: {
              SOLO: "Prioritaskan hancurkan Base/Inhibitor, bukan mengejar Tank lawan ke fountain.",
              DUO: "Incar Marksman/Mage penahan minion lawan begitu Lord menabrak turret.",
              TRIO: "Dorong 2 jalur sekaligus (jalur Lord + Mid) agar pertahanan lawan pecah.",
              FIVE_MAN: "Lakukan 3-lane wave sync agar tiga gelombang minion tiba bersamaan dengan Lord.",
            },
          },
        ],
      },
    },
  },

  // =========================================================================
  // 2. ROAMER
  // =========================================================================
  {
    id: "ROAMER",
    label: "Roamer",
    shortLabel: "Roamer",
    laneLabel: "Roam · Visi & Inisiasi",
    color: "#F5B83D",
    accentBg: "bg-[#F5B83D]/15 border-[#F5B83D]/50 text-[#F5B83D]",
    coreIdentity:
      "Mata seluruh tim (open map), pelindung Core, dan pembuka teamfight di setiap titik panas peta.",
    keyResponsibility:
      "Membuka visi semak berbahaya, membantu Mid Laner menang wave pertama, mengawal Gold Lane dari gank awal, dan melakukan zoning semak lawan saat kontes Turtle & Lord.",
    phases: {
      EARLY: {
        phase: "EARLY",
        phaseTitle: "Bantu Mid, Cek Visi Sungai, Kawal Gold & Zoning Turtle",
        timeRange: "00:00 – 05:00",
        macroGoal:
          "Jangan 'babysit' diam di Gold Lane sejak 00:00 — bantu Mid menang wave pertama dulu, lacak rute Jungler lawan di sungai, lalu kawal Gold Lane dan zoning Pit Turtle.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "00:18",
            title: "Bantu Mid Laner Menang Wave Pertama",
            zoneLabel: "Mid Lane Tengah",
            point: { x: 528, y: 212 },
            objective: "Beri Mid Laner kita Level 2 lebih cepat untuk menguasai sungai.",
            execution:
              "Bantu serang minion Mid (tanpa mengambil last-hit) atau usir Mage/Roam lawan dari semak Mid agar Mid kita bebas berotasi duluan.",
            avoidMistake:
              "Langsung berjalan ke Gold Lane menit 00:00 dan membiarkan Mid + Jungler kalah kontrol sungai.",
            rankedModeNote: {
              SOLO: "Bantu Mid 1 wave pertama, lalu segera cek posisi buff lawan agar seluruh tim punya informasi.",
              DUO: "Jika duo dengan Jungler/Mid, langsung tekan sungai begitu wave Mid bersih.",
              TRIO: "Bentuk poros Mid-Triangle (Mid + Roam + Jungler) sejak detik ke-20.",
              FIVE_MAN: "Tentukan apakah Roam langsung ganggu buff lawan atau bantu fast-clear Mid untuk invasi.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "00:40",
            title: "Buka Visi Semak Sungai & Kontes Litho",
            zoneLabel: "Lithowanderer (Sungai)",
            point: { x: 445, y: 138 },
            controlPoint: { x: 486, y: 174 },
            objective: "Deteksi di buff mana Jungler lawan memulai farming.",
            execution:
              "Intip area sungai/buff lawan secara aman untuk melacak rute Jungler musuh, lalu lindungi Jungler kita di area Lithowanderer.",
            avoidMistake:
              "Masuk terlalu dalam ke hutan lawan di Level 1 sehingga kehilangan 70% HP sebelum menit ke-1.",
            rankedModeNote: {
              SOLO: "Berikan ping lokasi Jungler lawan di minimap begitu terlihat — ini menyelamatkan Gold/EXP Laner kita.",
              DUO: "Kawal Jungler mengamankan Litho dan zoning Roam lawan.",
              TRIO: "Pasang posisi di semak atas sungai untuk menjebak Mid/Jungler lawan.",
              FIVE_MAN: "Laporkan sisa Retribution & HP buff lawan secara real-time di voice.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "01:25",
            title: "Rotasi Kawal / Gank Gold Lane (Atas-Kiri)",
            zoneLabel: "Semak Sungai Gold Lane",
            point: { x: 320, y: 96 },
            controlPoint: { x: 382, y: 112 },
            objective: "Lindungi Marksman dari gank 01:30 atau buka inisiasi kill.",
            execution:
              "Masuk melalui semak sungai atas-kiri. Jika Jungler kita sedang naik ke Gold Lane, siapkan CC untuk mengunci Marksman musuh. Jika lawan yang gank, berdirilah di semak sungai sebagai tameng informasi.",
            avoidMistake:
              "Duduk pasif di belakang Marksman di bawah turret sendiri sehingga tidak memberi visi semak sungai.",
            rankedModeNote: {
              SOLO: "Berdiri di semak sungai antara Mid dan Gold Lane agar melihat gank musuh 3 detik lebih awal.",
              DUO: "Komunikasikan momen masuk bersama Gold/Jungler untuk memaksa Flicker atau kill.",
              TRIO: "Eksekusi gank 3-man bersama Mid & Jungler ke Gold Lane.",
              FIVE_MAN: "Tarik perhatian musuh di atas tepat sebelum tim bergeser turun ke Pit Turtle.",
            },
          },
          {
            stepNumber: 4,
            timeWindow: "01:55",
            title: "Zoning Semak Lawan Dekat Pit Turtle",
            zoneLabel: "Semak Atas Pit Turtle",
            point: { x: 736, y: 232 },
            controlPoint: { x: 545, y: 190 },
            objective: "Blokir jalan masuk Jungler lawan agar tidak bisa mencuri Turtle.",
            execution:
              "JANGAN ikut memukul Turtle jika kamu Tank/Setter — berdirilah di semak sisi lawan (kanan-atas pit) untuk membuka visi dan menahan Jungler musuh dengan CC.",
            avoidMistake:
              "Ikut memukul Turtle di dalam pit tanpa mengecek semak lawan sehingga seluruh tim terkena combo AoE musuh.",
            rankedModeNote: {
              SOLO: "Buka semak sisi musuh dan spam ping bila Jungler lawan mendekat untuk steal.",
              DUO: "Kunci Jungler lawan di luar pit saat HP Turtle menyentuh ambang Retribution.",
              TRIO: "Buat dinding visi bersama EXP Laner sehingga Pit Turtle 100% aman.",
              FIVE_MAN: "Lakukan counter-engage jika lawan memaksa masuk pit dengan formasi sempit.",
            },
          },
        ],
      },
      MID: {
        phase: "MID",
        phaseTitle: "Open Map Agresif, Pick-Off & Kontrol Visi Lord",
        timeRange: "05:00 – 12:00",
        macroGoal:
          "Selalu berada 1 langkah di depan Damage Dealer tim untuk membuka semak gelap dan menguasai area Pit Lord sebelum 08:00.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "06:00",
            title: "Kuasai Semak Sungai Mid",
            zoneLabel: "Poros Sungai Tengah",
            point: { x: 544, y: 226 },
            objective: "Hentikan kebebasan rotasi Mage & Roam lawan di jalur tengah.",
            execution:
              "Kuasai semak pinggir sungai dekat Mid. Begitu Mage lawan lewat sendirian untuk rotasi, langsung buka CC agar Mid/Jungler kita menyambarnya.",
            avoidMistake:
              "Membersihkan minion side lane sendirian sementara 4 rekan tim bersiap bertarung.",
            rankedModeNote: {
              SOLO: "Ikuti pemain dengan gold tertinggi di timmu dan buka semua semak di jalurnya.",
              DUO: "Buat jebakan semak (bush trap) di jalur rotasi lawan bersama Mid/Jungler.",
              TRIO: "Kontrol poros Mid-Triangle untuk memaksa Outer Mid Turret lawan runtuh.",
              FIVE_MAN: "Atur lini visi maju ke hutan lawan untuk melacak posisi seluruh 5 musuh.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "07:20",
            title: "Klaim Semak Kanan Pit Lord Sebelum 08:00",
            zoneLabel: "Semak Atas Pit Lord",
            point: { x: 468, y: 94 },
            controlPoint: { x: 505, y: 156 },
            objective: "Kuasai semak strategis di jalan datang musuh ke Pit Lord.",
            execution:
              "Tempati semak sisi kanan-atas Pit Lord 20 detik sebelum Lord spawn agar lawan terpaksa masuk secara buta (face-check).",
            avoidMistake:
              "Datang terlambat ke area Lord sehingga tim kita yang terpaksa masuk ke semak gelap.",
            rankedModeNote: {
              SOLO: "Ping 'Gather' di Pit Lord 25 detik sebelum spawn agar rekan tim ikut bergeser.",
              DUO: "Siapkan jebakan inisiasi bagi Roam/Mage lawan yang mengecek semak.",
              TRIO: "Kuasai segitiga semak Lord bersama Mid & Jungler.",
              FIVE_MAN: "Gunakan positioning zoning agar lawan tidak berani mendekati jangkauan Retribution.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "09:00",
            title: "Kawal Siege Inner Turret Mid Bersama Lord",
            zoneLabel: "Inner Turret Mid Lawan",
            point: { x: 636, y: 126 },
            controlPoint: { x: 556, y: 112 },
            objective: "Lindungi Marksman saat memukul Inner Turret lawan.",
            execution:
              "Berdiri di depan Marksman untuk memblokir skill jarak jauh dan siap peel jika Assassin/EXP lawan melakukan flank.",
            avoidMistake:
              "Mengejar musuh terlalu dalam ke belakang turret dan membiarkan Marksman mati diserang Assassin.",
            rankedModeNote: {
              SOLO: "Jika komposisi kita butuh peel, tetap dekat Marksman dan tahan diver lawan.",
              DUO: "Jaga jarak optimal agar selalu bisa menyelamatkan partner Core saat diincar.",
              TRIO: "Tahan area belakang turret sementara Mid & Gold merobohkan struktur.",
              FIVE_MAN: "Eksekusi dive hanya setelah spell pertahanan kunci lawan sudah keluar.",
            },
          },
        ],
      },
      LATE: {
        phase: "LATE",
        phaseTitle: "Visi Tanpa Mati Gratis & Teamfight Penentu",
        timeRange: "12:00+",
        macroGoal:
          "Satu inisiasi atau penyelamatan (peel) yang tepat di menit 15+ langsung menentukan kemenangan pertandingan.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "13:30",
            title: "Cek Semak Lord & Deteksi Flank Musuh",
            zoneLabel: "Semak Sekitar Pit Lord",
            point: { x: 456, y: 112 },
            objective: "Cegah ambush mendadak ke Core tim kita di dekat Lord.",
            execution:
              "Gunakan skill pengecek semak atau Conceal + Immortality untuk memastikan area Lord aman sebelum Marksman/Mage melangkah maju.",
            avoidMistake:
              "Membuka teamfight terlalu jauh di depan saat Marksman & Mage belum masuk jangkauan follow-up.",
            rankedModeNote: {
              SOLO: "Selalu cek jarak 4 rekan tim di minimap sebelum menekan tombol Ultimate inisiasi.",
              DUO: "Sinkronkan combo Ultimate dengan burst partnermu.",
              TRIO: "Gunakan Conceal untuk mencari sudut flank terhadap Marksman/Mage lawan.",
              FIVE_MAN: "Tentukan target prioritas (lock Core atau peel balik) sebelum masuk teamfight Lord.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "15:00",
            title: "Inisiasi / Peel Penutup di Depan Base Lawan",
            zoneLabel: "Area Inhibitor Lawan",
            point: { x: 692, y: 96 },
            controlPoint: { x: 576, y: 102 },
            objective: "Kunci penahan minion lawan agar Lord & tim menutup game.",
            execution:
              "Begitu Lord menabrak Inhibitor, tahan lini depan atau kunci Mage pembersih minion lawan agar wave kita sukses menghancurkan Base.",
            avoidMistake:
              "Ragu-ragu di luar jangkauan turret sehingga Lord mati sia-sia tanpa mengambil Inhibitor.",
            rankedModeNote: {
              SOLO: "Fokus lindungi Marksman yang sedang memukul Base di detik terakhir.",
              DUO: "Tukar nyawa/Immortality hanya jika itu memastikan Base lawan hancur.",
              TRIO: "Kunci 2 pemain belakang lawan begitu Lord menyentuh Inhibitor.",
              FIVE_MAN: "Eksekusi dive terkoordinasi tepat saat Lord melakukan charge ke turret.",
            },
          },
        ],
      },
    },
  },

  // =========================================================================
  // 3. MID LANER
  // =========================================================================
  {
    id: "MID_LANER",
    label: "Mid Laner",
    shortLabel: "Mid Laner",
    laneLabel: "Mid Lane · Wave Priority & Burst",
    color: "#A78BFA",
    accentBg: "bg-[#A78BFA]/15 border-[#A78BFA]/50 text-[#A78BFA]",
    coreIdentity:
      "Poros rotasi tercepat di Land of Dawn karena jarak Mid ke Gold Lane (atas-kiri), EXP Lane (bawah-kanan), Turtle, dan Lord sama dekatnya.",
    keyResponsibility:
      "Menangkan kecepatan clear minion Mid (Wave Priority), lalu selalu bergerak ke side lane atau objektif bersama Roam/Jungler sebelum kembali menangkap wave berikutnya.",
    phases: {
      EARLY: {
        phase: "EARLY",
        phaseTitle: "Fast Clear Mid → Sungai → Rotasi Gank & Turtle",
        timeRange: "00:00 – 05:00",
        macroGoal:
          "Clear wave Mid lebih cepat dari Mage lawan = kamu selalu tiba 3–5 detik lebih awal di Litho, Gold Lane, dan Pit Turtle.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "00:25",
            title: "Clear Cepat Wave Pertama Mid Lane",
            zoneLabel: "Mid Lane Tengah",
            point: { x: 528, y: 212 },
            objective: "Raih Level 2 dan kendali jalur tengah lebih dulu.",
            execution:
              "Habiskan 3 minion pertama secepat mungkin dengan bantuan Roam agar kamu langsung bebas bergerak ke sungai tanpa kehilangan EXP.",
            avoidMistake:
              "Sibuk adu poke dengan Mage lawan tapi lupa membersihkan minion sehingga terlambat ke Litho.",
            rankedModeNote: {
              SOLO: "Jangan tinggalkan minion Mid sebelum bersih — selalu clear dulu baru rotasi.",
              DUO: "Minta Roam membantu poke minion pertama supaya kamu langsung unggul tempo.",
              TRIO: "Setelah clear wave 1, langsung bergerak menuju sisi Litho bersama Roam.",
              FIVE_MAN: "Gunakan keunggulan wave 1 untuk mengunci posisi Jungler lawan di sungai.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "00:43",
            title: "Dukung Kontes Lithowanderer",
            zoneLabel: "Lithowanderer (Sungai)",
            point: { x: 445, y: 138 },
            controlPoint: { x: 484, y: 176 },
            objective: "Amankan keunggulan sungai dan lindungi Jungler.",
            execution:
              "Berikan damage & CC dari jarak aman di tepi sungai agar Jungler kita bebas mengambil Lithowanderer tanpa tekanan.",
            avoidMistake:
              "Masuk terlalu depan ke sungai tanpa Roam hingga terkena pick-off Level 2.",
            rankedModeNote: {
              SOLO: "Cukup beri tekanan skill jarak jauh; langsung mundur ke Mid begitu wave ke-2 tiba.",
              DUO: "Kombinasikan CC kamu dengan Roam/Jungler untuk menghukum lawan yang serakah.",
              TRIO: "Amankan sungai 3v3 dan dorong Mid lawan mundur ke turretnya.",
              FIVE_MAN: "Catat spell lawan yang terpakai di sungai untuk target gank berikutnya.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "01:30",
            title: "Rotasi Aman Gank Gold Lane (Atas-Kiri)",
            zoneLabel: "Jalur Aman Mid → Gold",
            point: { x: 286, y: 78 },
            controlPoint: { x: 318, y: 162 },
            objective: "Bantu Gold Laner menang lane sebelum menit ke-2.",
            execution:
              "Setelah clear wave Mid, lewati jalur hutan aman dekat Purple Buff sendiri (bukan sungai gelap!) bila Assassin lawan tidak terlihat, lalu bantu gank Gold Lane.",
            avoidMistake:
              "Berjalan lurus melewati sungai gelap tanpa Roam sehingga dicegat Assassin/Roam musuh.",
            rankedModeNote: {
              SOLO: "Selalu pilih jalur belakang hutan kita saat rotasi bila lawan hilang dari peta.",
              DUO: "Berjalanlah beriringan di belakang Roam menuju semak Gold Lane.",
              TRIO: "Eksekusi gank serentak bersama Jungler & Roam lalu langsung kembali ke Mid.",
              FIVE_MAN: "Atur waktu gank agar selesai sebelum wave Mid berikutnya menabrak turret kita.",
            },
          },
          {
            stepNumber: 4,
            timeWindow: "02:00",
            title: "Kontrol Zona & Poke di Pit Turtle (Bawah-Kanan)",
            zoneLabel: "Sisi Kiri Pit Turtle",
            point: { x: 636, y: 302 },
            controlPoint: { x: 486, y: 234 },
            objective: "Beri damage area & CC untuk mengusir lawan dari Pit Turtle.",
            execution:
              "Clear wave Mid tepat sebelum menit 01:55, lalu posisikan diri di sisi aman belakang Jungler dekat Pit Turtle untuk melepas kombo AoE ke jalan masuk lawan.",
            avoidMistake:
              "Menunggu di Mid saat Turtle sedang diperebutkan sehingga tim kalah jumlah 4v5.",
            rankedModeNote: {
              SOLO: "Hadir di sisi aman Pit Turtle; selalu jaga jarak dari EXP/Assassin flank lawan.",
              DUO: "Kombinasikan AoE Ultimate kamu dengan inisiasi Roam di mulut pit.",
              TRIO: "Kunci akses masuk Mage lawan di sungai agar mereka tidak bisa menyumbang damage.",
              FIVE_MAN: "Lakukan poke beruntun sebelum Turtle setengah HP untuk memaksa musuh mundur.",
            },
          },
        ],
      },
      MID: {
        phase: "MID",
        phaseTitle: "Jaga Mid Turret, Tekan EXP & Kontrol Lord",
        timeRange: "05:00 – 12:00",
        macroGoal:
          "Mid Outer Turret adalah struktur terpenting di peta — jaga milik kita tetap berdiri sambil menciptakan tekanan menuju Pit Lord (08:00).",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "05:45",
            title: "Pertahankan & Dorong Poros Mid Lane",
            zoneLabel: "Mid Lane",
            point: { x: 528, y: 212 },
            objective: "Pastikan Mid selalu terdorong sebelum membantu side lane.",
            execution:
              "Bersihkan minion Mid cepat agar lawan tidak bisa meruntuhkan Mid Turret kita saat tim berperang di atas atau bawah.",
            avoidMistake:
              "Meninggalkan Mid kosong terlalu lama sehingga Mid Outer Turret kita hancur gratis.",
            rankedModeNote: {
              SOLO: "Prioritaskan membersihkan Mid dulu setiap 30 detik sebelum mencari war.",
              DUO: "Tekan Mid bersama Roam untuk memancing musuh datang lalu pindah ke lane kosong.",
              TRIO: "Runtuhkan Mid Outer Turret lawan sebagai syarat membuka invasi hutan.",
              FIVE_MAN: "Tukar posisi dengan Gold Laner di Mid sekitar menit 07:00 bila Gold Turret sudah hancur.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "07:00",
            title: "Bantu Tekan Jalur EXP Bawah",
            zoneLabel: "EXP Lane Bawah-Kanan",
            point: { x: 792, y: 392 },
            controlPoint: { x: 644, y: 318 },
            objective: "Bantu EXP Laner meruntuhkan turret bawah & jebak rotasi lawan.",
            execution:
              "Begitu Mid terdorong, turun bantu EXP Laner mengambil Outer Turret bawah sebelum naik menyiapkan kontes Lord 08:00.",
            avoidMistake:
              "Terlalu jauh mengejar ke turret bawah tanpa spell Flicker/Purify.",
            rankedModeNote: {
              SOLO: "Ikut tekan bawah hanya bila Roam atau Jungler ada di dekatmu.",
              DUO: "Buat jebakan semak di perbatasan hutan kanan lawan.",
              TRIO: "Ambil Outer Turret bawah lalu langsung naik menyiapkan Lord 08:00.",
              FIVE_MAN: "Gunakan rotasi cepat Mid + Roam untuk menjaga keunggulan objektif di kedua sisi.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "08:15",
            title: "Kontrol Area & Poke di Belakang Pit Lord",
            zoneLabel: "Sisi Aman Pit Lord",
            point: { x: 372, y: 158 },
            controlPoint: { x: 522, y: 242 },
            objective: "Cek semak dengan skill jarak jauh & zoning akses masuk lawan.",
            execution:
              "Gunakan skill jarak jauh untuk mengecek semak tanpa harus mendekat (hindari face-check!), lalu kawal sisi belakang tim saat eksekusi Lord.",
            avoidMistake:
              "Berjalan paling depan menuju Pit Lord dan langsung ter-pick-off oleh Assassin/Roam lawan.",
            rankedModeNote: {
              SOLO: "Selalu posisikan diri di belakang Roam/EXP dan cek semak dengan skill jarak jauh.",
              DUO: "Simpan CC untuk menghentikan Assassin yang mengincar Marksman atau dirimu.",
              TRIO: "Tutup lorong sempit di dekat Pit Lord dengan skill AoE.",
              FIVE_MAN: "Siapkan burst cepat bila tim memanggil 'Turn on Enemy' saat lawan masuk pit.",
            },
          },
        ],
      },
      LATE: {
        phase: "LATE",
        phaseTitle: "High-Ground Defense & Burst Teamfight Lord",
        timeRange: "12:00+",
        macroGoal:
          "Di late game, Mid Laner adalah penentu clear wave tercepat (saat bertahan) dan sumber burst/CC penentu (saat menyerang).",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "13:30",
            title: "Posisi Aman di Poros Mid–Lord",
            zoneLabel: "Jalur Aman Mid–Lord",
            point: { x: 422, y: 184 },
            objective: "Siap memberi follow-up burst tanpa mati duluan.",
            execution:
              "Tetap dekat dengan Marksman dan Roam. Gunakan item Winter Crown atau posisi di balik tembok saat teamfight Lord pecah.",
            avoidMistake:
              "Keluar membersihkan side lane sendirian di menit 15+ sehingga terbunuh sebelum Lord.",
            rankedModeNote: {
              SOLO: "Jangan keluar sendirian ke lane jauh saat Lord aktif — biar EXP Laner yang mengatur side wave.",
              DUO: "Tetap sejajar dengan partner Roam/Gold agar mudah saling menyelamatkan.",
              TRIO: "Fokuskan kombo burst pada 1 target prioritas yang dibuka Roam.",
              FIVE_MAN: "Jaga jarak maksimal skill dan tutup jalur kabur Core lawan saat perang Lord.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "15:00",
            title: "Siege / High-Ground Control di Depan Base",
            zoneLabel: "Depan Base Lawan",
            point: { x: 674, y: 116 },
            controlPoint: { x: 548, y: 148 },
            objective: "Usir lawan dari jangkauan clear minion agar Lord menghancurkan Base.",
            execution:
              "Lempar skill AoE ke arah pertahanan lawan di balik Inhibitor agar mereka tidak berani maju membersihkan minion pengawal Lord.",
            avoidMistake:
              "Maju melewati garis Tank sendiri untuk mengejar kill di dekat fountain lawan.",
            rankedModeNote: {
              SOLO: "Jika sedang bertahan di Base sendiri, fokuskan seluruh skill untuk menghapus minion & Lord secepat mungkin.",
              DUO: "Zona area depan Inhibitor agar Marksman kita bebas menembak turret.",
              TRIO: "Kunci akses keluar lawan dari fountain saat minion sudah masuk Base.",
              FIVE_MAN: "Sinkronkan burst AoE dengan tabrakan Lord ke Inhibitor Turret.",
            },
          },
        ],
      },
    },
  },

  // =========================================================================
  // 4. EXP LANER
  // =========================================================================
  {
    id: "EXP_LANER",
    label: "EXP Laner",
    shortLabel: "EXP Laner",
    laneLabel: "EXP Lane · Level 4 & Zoning",
    color: "#FB923C",
    accentBg: "bg-[#FB923C]/15 border-[#FB923C]/50 text-[#FB923C]",
    coreIdentity:
      "Penguasa duel 1v1 awal, penentu ruang saat kontes Turtle (menit 02:00), dan pengatur tekanan side lane / flank backline lawan di Mid–Late Game.",
    keyResponsibility:
      "Mencapai Level 4 sebelum 02:00 di jalur EXP (bawah-kanan), membersihkan wave lebih cepat agar hadir duluan di Pit Turtle, lalu memecah formasi musuh saat perang Lord.",
    phases: {
      EARLY: {
        phase: "EARLY",
        phaseTitle: "Menang Lane, Level 4 Cepat & Penguasaan Turtle",
        timeRange: "00:00 – 05:00",
        macroGoal:
          "Kunci EXP Laner di Early Game: Tiba di Pit Turtle menit 02:00 dengan Level 4 LEBIH DULU daripada EXP Laner lawan.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "00:25",
            title: "Kuasai Wave Pertama EXP Lane (Bawah-Kanan)",
            zoneLabel: "EXP Lane (Bawah-Kanan)",
            point: { x: 848, y: 386 },
            objective: "Kuasai semak EXP Lane dan raih Level 2 lebih cepat.",
            execution:
              "Amankan minion gerobak EXP dengan teliti dan tekan EXP lawan saat skill utamanya sedang cooldown.",
            avoidMistake:
              "Adu pukul hingga sekarat di Level 1 sehingga terpaksa recall dan kehilangan 1 wave penuh.",
            rankedModeNote: {
              SOLO: "Fokus menang tukar HP secara disiplin — jangan all-in sebelum tahu posisi Jungler lawan.",
              DUO: "Beritahu partner Jungler jika EXP lawan tidak punya Flicker/Vengeance.",
              TRIO: "Tahan wave di dekat turret bila kalah matchup agar tetap aman mencapai Level 4.",
              FIVE_MAN: "Lakukan cut-lane (potong minion di belakang turret lawan) bila matchup unggul jauh.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "00:50",
            title: "Ambil EXP Crab & Kontrol Sisi Kanan",
            zoneLabel: "EXP Crab (Sisi Kanan)",
            point: { x: 812, y: 304 },
            controlPoint: { x: 836, y: 344 },
            objective: "Percepat Level 4 sebelum menit 01:50.",
            execution:
              "Ambil EXP Crab begitu wave terdorong ke turret lawan; intip semak sungai agar tidak terkena gank Mid/Jungler musuh.",
            avoidMistake:
              "Serakah mengambil Crab saat HP di bawah 40% tanpa melihat posisi Mid/Roam musuh.",
            rankedModeNote: {
              SOLO: "Ambil Crab hanya jika wave sudah bersih dan Jungler lawan terlihat di atas.",
              DUO: "Minta info posisi Jungler musuh sebelum maju ke area Crab.",
              TRIO: "Siapkan jalur tekan menuju sungai bawah bersama Roam.",
              FIVE_MAN: "Gunakan prioritas lane bawah untuk mengintip Purple Buff lawan.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "01:45",
            title: "Fast Clear Wave Ke-4 Lalu Geser ke Pit Turtle",
            zoneLabel: "Jalur EXP → Pit Turtle",
            point: { x: 746, y: 326 },
            controlPoint: { x: 790, y: 318 },
            objective: "Paksa EXP lawan memilih: kehilangan minion atau terlambat ke Turtle.",
            execution:
              "Bersihkan wave 01:40 secepat mungkin (atau cut wave) agar kamu langsung masuk ke area Pit Turtle menit 01:55 dengan Level 4 penuh.",
            avoidMistake:
              "Masih memukul turret bawah atau recall mepet menit 01:55 sehingga tim kalah jumlah di Turtle.",
            rankedModeNote: {
              SOLO: "Usahakan HP >70% dan Ultimate aktif pada menit 01:50 — jangan recall mepet 01:55.",
              DUO: "Bergerak bersama Roam/Jungler untuk langsung mengunci area Turtle.",
              TRIO: "Buat keunggulan jumlah 4v3 di Turtle sebelum EXP lawan selesai clear.",
              FIVE_MAN: "Terapkan zoning penuh ke arah hutan kanan musuh agar Jungler lawan tak bisa mendekat.",
            },
          },
          {
            stepNumber: 4,
            timeWindow: "02:05",
            title: "Zoning & Flank di Sisi Lawan Pit Turtle",
            zoneLabel: "Semak Lawan Pit Turtle",
            point: { x: 732, y: 232 },
            controlPoint: { x: 722, y: 274 },
            objective: "Tahan barisan depan & ganggu Mage/Jungler lawan.",
            execution:
              "Posisikan dirimu di antara Pit Turtle dan jalan datang lawan (sisi kanan-atas pit). Tahan damage agar Jungler kita aman mengeksekusi Retribution, lalu kembali menangkap wave EXP.",
            avoidMistake:
              "Terlalu lama tinggal di Mid setelah Turtle sehingga EXP Outer Turret kita hancur.",
            rankedModeNote: {
              SOLO: "Begitu Turtle diamankan, langsung pulang ke EXP Lane supaya tidak ketinggalan EXP/Gold.",
              DUO: "Bantu tekan Mid 1 wave bila EXP lawan mati di kontes Turtle.",
              TRIO: "Langsung curi Purple Buff lawan bersama Jungler bila kontes Turtle dimenangkan bersih.",
              FIVE_MAN: "Terapkan rotasi balik cepat atau tukar lane ke atas bila diperlukan tim.",
            },
          },
        ],
      },
      MID: {
        phase: "MID",
        phaseTitle: "Tekanan Side Lane Bawah & Flank Pit Lord",
        timeRange: "05:00 – 12:00",
        macroGoal:
          "Ciptakan tekanan minion di jalur bawah (berlawanan dengan Lord) agar lawan terpaksa terpecah, lalu datang lebih cepat dari sudut flank ke Pit Lord.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "06:15",
            title: "Dorong Wave EXP Bawah Melewati Sungai",
            zoneLabel: "EXP Lane Bawah-Kanan",
            point: { x: 878, y: 332 },
            objective: "Paksa 1 pemain lawan datang membersihkan minion bawah.",
            execution:
              "Dorong wave melewati bekas Outer Turret, lalu SEGERA menghilang ke hutan menuju Mid/Lord sebelum lawan mengepungmu.",
            avoidMistake:
              "Terus memukul Inner Turret sendirian saat 5 musuh menghilang dari minimap.",
            rankedModeNote: {
              SOLO: "Aturan aman split-push: jika 3+ musuh hilang dari minimap, langsung berhenti dorong dan mundur ke semak.",
              DUO: "Gunakan tekanan bawah untuk menarik musuh sementara partner mengamankan area Lord atas.",
              TRIO: "Setelah dorong bawah, langsung potong ke Mid untuk membuka pertarungan unggul jumlah.",
              FIVE_MAN: "Tarik 1–2 musuh ke bawah lalu langsung panggil tim start Lord atas.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "07:45",
            title: "Potong Jalur Hutan Menuju Sudut Flank Lord",
            zoneLabel: "Flank Sisi Atas-Kanan Pit Lord",
            point: { x: 524, y: 104 },
            controlPoint: { x: 678, y: 196 },
            objective: "Masuk dari samping/belakang ke arah Mage & Marksman lawan.",
            execution:
              "Alih-alih berjalan lurus di depan Tank musuh, ambil sudut hutan kanan-atas menuju lini belakang lawan tepat saat Roam kita membuka teamfight.",
            avoidMistake:
              "Masuk flank sendirian 5 detik terlalu cepat sebelum tim kita siap menyusul.",
            rankedModeNote: {
              SOLO: "Tunggu skill CC utama lawan keluar pada Tank/Roam kita, baru kamu loncat ke Marksman/Mage musuh.",
              DUO: "Koordinasikan waktu flank bersama Roam/Jungler agar backline musuh tak punya ruang lari.",
              TRIO: "Jepit musuh dari dua arah (depan oleh Mid/Roam, samping oleh EXP).",
              FIVE_MAN: "Tutup jalur mundur lawan ke arah Base saat perang Lord pecah.",
            },
          },
        ],
      },
      LATE: {
        phase: "LATE",
        phaseTitle: "Manajemen Wave Berlawanan & Penyerang Backline",
        timeRange: "12:00+",
        macroGoal:
          "Pastikan lane terjauh dari Lord (bawah-kanan) selalu terdorong sebelum teamfight dimulai, lalu kunci Marksman/Mage lawan di perang penentu.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "13:15",
            title: "Dorong Cepat Lane Terjauh dari Lord (Lane Bawah)",
            zoneLabel: "Jalur Bawah (Anti-Lord)",
            point: { x: 874, y: 316 },
            objective: "Beri tekanan peta sehingga lawan tidak bisa bebas 5v5 di Lord.",
            execution:
              "Bersihkan 1 wave di jalur bawah 30 detik sebelum Lord aktif, lalu segera bergabung kembali ke sisi atas.",
            avoidMistake:
              "Terlambat pulang dari split-push sehingga tim kita kalah perang 4v5 di Pit Lord.",
            rankedModeNote: {
              SOLO: "Cukup dorong 1 wave lalu langsung lari ke tim — jangan terlalu lama di sisi bawah.",
              DUO: "Beritahu tim agar jangan perang dulu selama 10 detik saat kamu mendorong wave bawah.",
              TRIO: "Manfaatkan 1 lawan yang pulang membersihkan bawah untuk memaksa start Lord.",
              FIVE_MAN: "Tukar posisi gelombang minion 3 lane secara rapi menjelang Evolved Lord.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "14:20",
            title: "Flank & Ganggu Backline Musuh Saat Siege",
            zoneLabel: "Sisi Kanan Base Lawan",
            point: { x: 748, y: 142 },
            controlPoint: { x: 794, y: 214 },
            objective: "Pecah formasi pertahanan lawan di depan Base.",
            execution:
              "Tahan damage turret/backline lawan dari sisi samping agar Marksman kita bebas menembak Inhibitor dan Base lawan tanpa gangguan.",
            avoidMistake:
              "Terpancing duel 1v1 dengan Tank lawan sementara Marksman lawan bebas menembak tim kita.",
            rankedModeNote: {
              SOLO: "Fokus ganggu Marksman/Mage lawan — memaksa mereka mundur saja sudah cukup memenangkan teamfight.",
              DUO: "Gunakan Flicker/Ultimate bersamaan dengan masuknya Jungler ke lini belakang musuh.",
              TRIO: "Buat ruang aman di depan Inhibitor agar tim menutup game dengan bersih.",
              FIVE_MAN: "Eksekusi dive terukur di sisi samping begitu Lord menabrak Inhibitor.",
            },
          },
        ],
      },
    },
  },

  // =========================================================================
  // 5. GOLD LANER
  // =========================================================================
  {
    id: "GOLD_LANER",
    label: "Gold Laner",
    shortLabel: "Gold Laner",
    laneLabel: "Gold Lane · Scaling & Turret",
    color: "#4ADE80",
    accentBg: "bg-[#4ADE80]/15 border-[#4ADE80]/50 text-[#4ADE80]",
    coreIdentity:
      "Sumber DPS (Damage Per Second) utama di Mid–Late Game dan penghancur Turret, Lord, serta Base tercepat di tim.",
    keyResponsibility:
      "Bertahan hidup di 5 menit pertama di jalur Gold (atas-kiri) tanpa mati oleh gank, mengumpulkan 2–3 item inti secepat mungkin, lalu berpindah ke Mid untuk mengamankan Lord & Base.",
    phases: {
      EARLY: {
        phase: "EARLY",
        phaseTitle: "Farming Aman, Anti-Gank 01:30 & Gold Shield Turret",
        timeRange: "00:00 – 05:00",
        macroGoal:
          "Setiap kematian di Early Game menunda power-spike Marksman 1–2 menit. Prioritaskan selamat + last-hit penuh daripada memaksa solo kill berisiko.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "00:25",
            title: "Fokus Last-Hit Minion Gerobak Emas (Atas-Kiri)",
            zoneLabel: "Gold Lane (Atas-Kiri)",
            point: { x: 262, y: 64 },
            objective: "Kumpulkan bonus Gold dari minion khusus Gold Lane.",
            execution:
              "Amankan last-hit setiap minion (terutama siege minion bergold besar). Kendalikan posisi wave dekat area aman bila matchup kalah jangkauan.",
            avoidMistake:
              "Mendorong wave terus-menerus ke depan turret lawan tanpa tahu posisi Jungler musuh.",
            rankedModeNote: {
              SOLO: "Selalu perhatikan minimap setiap 2–3 basic attack; jangan berharap selalu dijaga Roam.",
              DUO: "Jika duo dengan Roam, atur freeze lane untuk memaksa Marksman lawan maju terlalu jauh.",
              TRIO: "Tahan wave di tengah agar Mid + Jungler mudah datang melakukan gank.",
              FIVE_MAN: "Koordinasikan waktu push untuk mengambil Gold Shield Turret tepat saat lawan recall.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "01:25",
            title: "Waspada Zona Gank 01:30 (Tarik ke Outer Turret)",
            zoneLabel: "Outer Turret Gold Lane",
            point: { x: 218, y: 168 },
            controlPoint: { x: 230, y: 112 },
            objective: "Selamat dari gank Level 4 pertama Jungler + Mid lawan.",
            execution:
              "Antara menit 01:20–01:50 adalah waktu paling rawan gank Gold Lane. Bila Mid dan Jungler lawan menghilang dari minimap, mundurlah ke jangkauan aman Outer Turret!",
            avoidMistake:
              "Maju mengambil Gold Crab sendirian di menit 01:35 saat seluruh musuh menghilang dari peta.",
            rankedModeNote: {
              SOLO: "Lebih baik kehilangan 1 minion atau Crab daripada mati di menit 01:35 dan kehilangan 2 wave penuh.",
              DUO: "Minta Roam berdiri di semak sungai atas-kiri sebelum kamu maju mengambil Crab.",
              TRIO: "Umpan lawan yang nekat dive agar disambut counter-gank oleh Mid & Jungler kita.",
              FIVE_MAN: "Komunikasikan segera jika 3–4 lawan di atas supaya tim bebas mengambil Turtle & turret bawah.",
            },
          },
          {
            stepNumber: 3,
            timeWindow: "02:30",
            title: "Ambil Gold Crab & Curi Gold Shield Turret Lawan",
            zoneLabel: "Gold Crab & Outer Turret Lawan",
            point: { x: 332, y: 54 },
            controlPoint: { x: 288, y: 92 },
            objective: "Percepat item inti pertama sebelum menit 05:00.",
            execution:
              "Saat minimap menunjukkan Jungler & Roam lawan sibuk di bawah (Pit Turtle), itulah jendela emasmu menekan lane atas, mengambil Gold Crab, dan memukul Gold Shield Turret lawan.",
            avoidMistake:
              "Ikut berjalan jauh ke Pit Turtle bawah di menit 02:00 (kehilangan 2 wave Gold Lane yang jauh lebih bernilai bagi Marksman).",
            rankedModeNote: {
              SOLO: "Jangan tinggalkan Gold Lane sebelum menit ke-5 kecuali turret lawan sudah hancur.",
              DUO: "Tekan Gold Shield bersama Roam saat musuh berkumpul di sisi bawah.",
              TRIO: "Amankan Outer Gold Turret lebih cepat agar kamu bisa segera rotasi ke Mid.",
              FIVE_MAN: "Hitung sisa detik Gold Shield (hilang menit 05:00) untuk memaksimalkan bonus gold.",
            },
          },
        ],
      },
      MID: {
        phase: "MID",
        phaseTitle: "Rotasi ke Mid Lane & DPS Objektif Lord",
        timeRange: "05:00 – 12:00",
        macroGoal:
          "Setelah Outer Gold Turret hancur (atau sekitar menit 06:00–07:00), tukar jalur ke Mid agar lebih aman, lebih dekat ke Lord, dan cepat merobohkan Mid Turret.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "06:00",
            title: "Hancurkan Outer Gold Turret Lalu Geser ke Mid",
            zoneLabel: "Gold Lane → Mid Lane",
            point: { x: 514, y: 222 },
            controlPoint: { x: 382, y: 158 },
            objective: "Buka tempo peta & selamatkan diri dari gank panjang di lane atas.",
            execution:
              "Setelah mengambil turret atas, dorong wave sejenak lalu bergeser ke Mid Lane untuk membantu meruntuhkan Outer Mid Turret lawan bersama Roam.",
            avoidMistake:
              "Terus memaksa maju jauh di atas sendirian hingga ke dekat Inner Turret musuh lalu terus di-gank.",
            rankedModeNote: {
              SOLO: "Setelah dorong 1 wave atas, selalu bergerak ke Mid atau camp aman terdekat — jangan berlama-lama terlihat di atas.",
              DUO: "Bergeraklah bersama Roam untuk merobohkan Outer Mid lalu Outer Bawah secara berurutan.",
              TRIO: "Rotasi ke Mid membuat 3 pemain kita langsung menguasai jalur tengah & akses Lord.",
              FIVE_MAN: "Lakukan lane-swap resmi: Gold + Roam pegang Mid, sementara Mid/EXP mengurus wave sisi.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "08:15",
            title: "Berikan DPS Cepat di Sisi Aman Pit Lord",
            zoneLabel: "Sisi Aman Pit Lord",
            point: { x: 348, y: 148 },
            controlPoint: { x: 432, y: 196 },
            objective: "Menjadi mesin DPS tercepat untuk mempercepat eksekusi Lord.",
            execution:
              "Posisikan diri di sisi belakang paling aman (kiri-bawah Pit Lord) saat menembak Lord atau musuh. Pukul target terdekat yang aman tanpa masuk jangkauan CC lawan.",
            avoidMistake:
              "Berjalan melewati Tank sendiri demi mengejar Mage lawan yang sekarat lalu langsung mati di-burst.",
            rankedModeNote: {
              SOLO: "Aturan emas Marksman: pukul target terdekat yang aman. Jangan pernah maju sebelum Assassin lawan terlihat.",
              DUO: "Tetap dalam jangkauan perlindungan Roam selama perang Lord.",
              TRIO: "Fokuskan DPS ke Lord begitu 1 musuh tumbang agar objektif selesai dalam <8 detik.",
              FIVE_MAN: "Posisi maksimal di ujung jangkauan serang untuk menguras HP Lord tanpa terkena AoE lawan.",
            },
          },
        ],
      },
      LATE: {
        phase: "LATE",
        phaseTitle: "Positioning Sempurna & Penutup Base",
        timeRange: "12:00+",
        macroGoal:
          "Di menit 12+, Marksman yang tetap hidup 5 detik lebih lama hampir selalu memenangkan teamfight dan langsung mengakhiri game.",
        steps: [
          {
            stepNumber: 1,
            timeWindow: "13:30",
            title: "Tetap di Belakang Frontline & Simpan Spell Bertahan",
            zoneLabel: "Lini Belakang Mid–Lord",
            point: { x: 406, y: 204 },
            objective: "Siapkan Wind of Nature / Rose Gold / Flicker untuk menangkis Assassin.",
            execution:
              "Jangan muncul di peta sendirian. Tunggu 1–2 detik di awal teamfight sampai Assassin atau EXP flanker lawan menampakkan diri, baru keluarkan DPS penuh.",
            avoidMistake:
              "Menunjukkan diri paling depan untuk membersihkan minion di tengah saat belum ada visi musuh.",
            rankedModeNote: {
              SOLO: "Beli item counter defensif ke-5/6 (Wind of Nature vs Physical atau Rose Gold Meteor vs Magic) — hidup = menang.",
              DUO: "Beritahu partner Roam bila Flicker atau Wind of Nature sedang cooldown.",
              TRIO: "Biarkan Roam & Mid membuka teamfight dulu sebelum kamu melangkah maju menembak.",
              FIVE_MAN: "Gunakan formasi 'Protect the Carry' di sekitar Lord agar DPS tidak terputus.",
            },
          },
          {
            stepNumber: 2,
            timeWindow: "15:00",
            title: "Fokus Hancurkan Inhibitor & Base Lawan",
            zoneLabel: "Base Tim Merah",
            point: { x: 718, y: 74 },
            controlPoint: { x: 562, y: 122 },
            objective: "Konversi kemenangan teamfight/Lord menjadi hancurnya Base.",
            execution:
              "Begitu minion & Lord menyentuh turret, tekan tombol 'Push Turret' untuk mengunci struktur, bukan terpancing menembak Tank lawan.",
            avoidMistake:
              "Terdistraksi mengejar kill di sisi fountain lawan padahal 4 tembakan lagi Base sudah hancur.",
            rankedModeNote: {
              SOLO: "Aktifkan mode targeting 'Push Turret' agar basic attack terkunci tepat ke Base.",
              DUO: "Fokus habisi Inhibitor lalu langsung kunci Base sambil dilindungi Roam.",
              TRIO: "Runtuhkan minimal 2 Inhibitor jika belum cukup waktu untuk end agar tekanan Super Minion mengunci game.",
              FIVE_MAN: "Tutup game secara klinis tepat saat gelombang Lord menabrak Base.",
            },
          },
        ],
      },
    },
  },
];

export function getRoleRotationGuide(
  roleId: RotationRoleId,
): RoleRotationGuide {
  return (
    ROLE_ROTATION_GUIDES.find((r) => r.id === roleId) ??
    ROLE_ROTATION_GUIDES[0]!
  );
}
