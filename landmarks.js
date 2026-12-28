// Russian & Russian-Occupied Strategic Landmarks Dataset
const STRATEGIC_LANDMARKS = [
  // ================= RUSSIAN-OCCUPIED UKRAINE & CRIMEA =================
  // Crimea
  { name: "Belbek Air Base (Sevastopol)", lat: 44.6914, lon: 33.5739, type: "airfield", status: "Occupied Crimea" },
  { name: "Saky Air Base (Novofedorivka)", lat: 45.0922, lon: 33.5908, type: "airfield", status: "Occupied Crimea" },
  { name: "Dzhankoi Air Base", lat: 45.7008, lon: 34.4189, type: "airfield", status: "Occupied Crimea" },
  { name: "Gvardeyskoye Air Base", lat: 45.1161, lon: 33.9767, type: "airfield", status: "Occupied Crimea" },
  { name: "Kacha Naval Air Station", lat: 44.7797, lon: 33.5714, type: "naval", status: "Occupied Crimea" },
  { name: "Simferopol International Airport (Military Use)", lat: 45.0522, lon: 33.9753, type: "airfield", status: "Occupied Crimea" },

  // Occupied Zaporizhzhia
  { name: "Melitopol Air Base", lat: 46.8800, lon: 35.3050, type: "airfield", status: "Occupied Zaporizhzhia" },
  { name: "Berdyansk Airfield / Port Logistics Base", lat: 46.8142, lon: 36.7583, type: "naval", status: "Occupied Zaporizhzhia" },

  // Occupied Donbas (Donetsk & Luhansk)
  { name: "Donetsk International Airport (Ru Base Ops)", lat: 48.0736, lon: 37.7397, type: "military", status: "Occupied Donetsk" },
  { name: "Luhansk International Airport / Garrison", lat: 48.4164, lon: 39.3842, type: "military", status: "Occupied Luhansk" },

  // ================= WESTERN RUSSIA =================
  // Strategic Air Bases
  { name: "Engels-2 Strategic Airbase", lat: 51.4812, lon: 46.2132, type: "airfield", status: "Russian Federation" },
  { name: "Dyagilevo Strategic Air Base (Ryazan)", lat: 54.6464, lon: 39.5714, type: "airfield", status: "Russian Federation" },
  { name: "Seshcha Strategic Air Base (Bryansk)", lat: 53.7125, lon: 33.3442, type: "airfield", status: "Russian Federation" },
  { name: "Shatalovo Air Base (Smolensk)", lat: 54.3375, lon: 32.4744, type: "airfield", status: "Russian Federation" },
  { name: "Millerovo Air Base (Rostov)", lat: 48.9536, lon: 40.3014, type: "airfield", status: "Russian Federation" },
  { name: "Yeysk Naval Air Base (Krasnodar)", lat: 46.6800, lon: 38.2511, type: "naval", status: "Russian Federation" },
  { name: "Kursk Vostochny Air Base", lat: 51.7514, lon: 36.2956, type: "airfield", status: "Russian Federation" },
  { name: "Voronezh Malshevo Air Base (Baltimor)", lat: 51.6236, lon: 39.1528, type: "airfield", status: "Russian Federation" },
  { name: "Morozovsk Air Base (Rostov)", lat: 48.3128, lon: 41.7897, type: "airfield", status: "Russian Federation" },
  { name: "Krymsk Air Base", lat: 44.9628, lon: 37.9803, type: "airfield", status: "Russian Federation" },
  { name: "Armavir Air Base", lat: 44.9786, lon: 41.1114, type: "airfield", status: "Russian Federation" },
  { name: "Taganrog-Central Air Base", lat: 47.2008, lon: 38.8475, type: "airfield", status: "Russian Federation" },

  // Leadership, Intelligence & Security Facilities
  { name: "FSB Regional Directorate (Belgorod)", lat: 50.5975, lon: 36.5882, type: "leadership", status: "Russian Federation" },
  { name: "FSB Border Guard Center (Bryansk)", lat: 53.2435, lon: 34.3636, type: "leadership", status: "Russian Federation" },
  { name: "FSB Regional Directorate (Kursk)", lat: 51.7303, lon: 36.1925, type: "leadership", status: "Russian Federation" },
  { name: "FSB Directorate (Rostov-on-Don)", lat: 47.2225, lon: 39.7150, type: "leadership", status: "Russian Federation" },
  { name: "Rosgvardiya Southern District HQ (Rostov)", lat: 47.2357, lon: 39.7015, type: "leadership", status: "Russian Federation" },
  { name: "Rosgvardiya Center (Voronezh)", lat: 51.6617, lon: 39.2003, type: "leadership", status: "Russian Federation" },
  { name: "GRU 22nd Spetsnaz Brigade Base (Stepnoy)", lat: 47.3072, lon: 39.8731, type: "training", status: "Russian Federation" },
  { name: "GRU 10th Spetsnaz Brigade Base (Molkino)", lat: 44.6292, lon: 39.1350, type: "training", status: "Russian Federation" },

  // ================= MILITARY-INDUSTRIAL (ROCKETS, DRONES, EXPLOSIVES, ENGINES, SEMICONDUCTORS, AIRFRAMES) =================
  // Armor, Missiles & Rockets
  { name: "Votkinsk Machine Building Plant (Iskander/ICBM)", lat: 57.0506, lon: 54.0017, type: "industrial", status: "Missile Production" },
  { name: "Uralvagonzavod (Nizhny Tagil - Tank Production)", lat: 57.9069, lon: 60.0864, type: "industrial", status: "Armor Manufacturing" },
  { name: "Kurganmashzavod (Kurgan - BMP Production)", lat: 55.4514, lon: 65.3211, type: "industrial", status: "Armored Vehicles" },
  { name: "Almaz-Antey Avangard Plant (Moscow - SAM Missiles)", lat: 55.8344, lon: 37.5028, type: "hybrid", status: "Air Defense Assembly" },
  { name: "Tactical Missiles Corporation (KTRV - Korolev)", lat: 55.9189, lon: 37.8264, type: "industrial", status: "Rockets & Precision Missiles" },
  { name: "NPO Mashinostroyeniya (Reutov - Cruise/Hypersonic Missiles)", lat: 55.7647, lon: 37.8617, type: "industrial", status: "Missile & Rocket Production" },
  { name: "NPO Splav (Tula - MLRS Rockets)", lat: 54.1981, lon: 37.6561, type: "industrial", status: "Grad/Smerch/Tornado Rockets" },

  // Drones / UAVs
  { name: "Alabuga SEZ (Yelabuga - Shahed/Geran Drone Factory)", lat: 55.8236, lon: 52.0558, type: "industrial", status: "UAV / Drone Manufacturing" },
  { name: "ZALA Aero Group (Izhevsk - Lancet Drones)", lat: 56.8350, lon: 53.2044, type: "industrial", status: "Loitering Munitions / UAVs" },

  // Explosives & Propellants
  { name: "State Research Institute Kristall (Dzerzhinsk - Explosives)", lat: 56.2411, lon: 43.4356, type: "hybrid", status: "Explosives & Munitions" },
  { name: "Sverdlov Plant (Dzerzhinsk - High Explosives)", lat: 56.2464, lon: 43.4281, type: "industrial", status: "Explosives & Warheads" },
  { name: "Tambov Gunpowder Plant (Kotovsk)", lat: 52.5878, lon: 41.5036, type: "industrial", status: "Propellants & Powder" },
  { name: "Perm Powder Plant (Perm)", lat: 58.0189, lon: 55.9739, type: "industrial", status: "Rocket Propellants & Charges" },

  // Jet Engines
  { name: "UEC-Saturn (Rybinsk - Jet Engines)", lat: 58.0469, lon: 38.8036, type: "industrial", status: "Gas Turbine & Jet Engines" },
  { name: "UEC-Klimov (St. Petersburg - Aero/Helicopter Engines)", lat: 60.0369, lon: 30.2511, type: "industrial", status: "Jet & Turboshaft Engines" },
  { name: "UEC-UMPO (Ufa - Fighter Jet Engines)", lat: 54.7778, lon: 56.0853, type: "industrial", status: "Su-35/Su-57 Engine Production" },

  // Military-Use Semiconductors & Microelectronics
  { name: "Kremniy El (Bryansk - Military Microelectronics)", lat: 53.2683, lon: 34.3436, type: "industrial", status: "Military Semiconductors" },
  { name: "Mikron Group (Zelenograd - Semiconductors)", lat: 55.9936, lon: 37.2119, type: "industrial", status: "Integrated Circuits & Chips" },
  { name: "Angstrem (Zelenograd - Semiconductors)", lat: 55.9917, lon: 37.2186, type: "industrial", status: "Defense Microelectronics" },

  // Airframes & Aerospace Assembly
  { name: "Kazan Aviation Plant (Tupolev Bomber Production)", lat: 55.8561, lon: 49.1239, type: "industrial", status: "Aerospace Assembly" },
  { name: "Ulan-Ude Aviation Plant (Helicopter Production)", lat: 51.8386, lon: 107.7289, type: "industrial", status: "Helicopter Assembly" },
  { name: "Komsomolsk-on-Amur Aircraft Plant (KnAAZ)", lat: 50.5925, lon: 137.0817, type: "hybrid", status: "Su-57/Su-35 Airframes" },
  { name: "Irkutsk Aviation Plant (Su-30SM Airframes)", lat: 52.3458, lon: 104.2289, type: "industrial", status: "Fighter Airframe Assembly" },
  { name: "Novosibirsk Aviation Plant (Chkalov - Su-34 Airframes)", lat: 55.0706, lon: 82.9781, type: "industrial", status: "Su-34 Bomber Airframes" },
  { name: "Aviastar-SP (Ulyanovsk - Il-76 Transport Airframes)", lat: 54.3983, lon: 48.5903, type: "industrial", status: "Heavy Airlift Airframes" },
  { name: "Sokol Aircraft Plant (Nizhny Novgorod - MiG Airframes)", lat: 56.3578, lon: 43.8294, type: "industrial", status: "Fighter Airframe Assembly" },

  // Naval Shipyards
  { name: "Sevmash Shipyard (Severodvinsk - Nuclear Submarines)", lat: 64.5772, lon: 39.8281, type: "naval", status: "Naval Shipyard" },
  { name: "Admiralty Shipyards (St. Petersburg - Submarines)", lat: 59.9189, lon: 30.2811, type: "naval", status: "Naval Shipyard" },

  // ================= SIBERIA & CENTRAL RUSSIA =================
  { name: "Ukrainka Strategic Air Base (Amur Region)", lat: 51.1683, lon: 128.4467, type: "airfield", status: "Tu-95MS Bomber Base" },
  { name: "Belaya Air Base (Irkutsk)", lat: 52.9150, lon: 103.5750, type: "airfield", status: "Tu-22M3 Bomber Base" },
  { name: "Tolmachevo Airfield (Novosibirsk)", lat: 55.0125, lon: 82.6506, type: "airfield", status: "Siberian Air Hub" },
  { name: "Kansk Air Base (Krasnoyarsk)", lat: 56.1242, lon: 95.6603, type: "airfield", status: "Interceptor Base" },
  { name: "Dombarovsky Air Base (Orenburg)", lat: 51.0928, lon: 59.8517, type: "training", status: "ICBM Silo Base" },
  { name: "Uzhur ICBM Base (Krasnoyarsk)", lat: 55.2811, lon: 89.8256, type: "training", status: "RS-28 Sarmat Base" },

  // ================= RUSSIAN FAR EAST & PACIFIC =================
  { name: "Petropavlovsk-Kamchatsky Naval Base (Vilyuchinsk)", lat: 52.9231, lon: 158.4839, type: "naval", status: "Pacific Submarine Fleet HQ" },
  { name: "Yelizovo Air Base (Kamchatka)", lat: 53.1678, lon: 158.4539, type: "naval", status: "Pacific Naval Aviation" },
  { name: "Fokino Naval Base (Primorsky Krai)", lat: 42.9739, lon: 132.4042, type: "naval", status: "Pacific Fleet Surface Base" },
  { name: "Anadyr Ugolny Airport (Chukotka)", lat: 64.7350, lon: 177.7411, type: "airfield", status: "Arctic Strategic Base" },

  // ================= PETROLEUM-INDUSTRIAL LANDMARKS =================
  { name: "Omsk Oil Refinery (Gazprom Neft)", lat: 55.0811, lon: 73.2389, type: "petroleum", status: "Major Oil Refinery" },
  { name: "Kirishi Oil Refinery (Surgutneftegas)", lat: 59.4883, lon: 32.0625, type: "petroleum", status: "Northwest Refinery Hub" },
  { name: "Ryazan Oil Refining Company (Rosneft)", lat: 54.5514, lon: 39.8125, type: "petroleum", status: "Central Russia Refinery" },
  { name: "Nizhny Novgorod Refinery (Lukoil - Kstovo)", lat: 56.1261, lon: 44.1839, type: "petroleum", status: "Petrochemical Complex" },
  { name: "Volgograd Oil Refinery (Lukoil)", lat: 48.4981, lon: 44.6050, type: "petroleum", status: "Southern Fuel Refinery" },
  { name: "Tuapse Oil Refinery & Marine Terminal", lat: 44.0931, lon: 39.0833, type: "petroleum", status: "Black Sea Export Terminal" },
  { name: "Novorossiysk Oil Terminal (Sheskharis)", lat: 44.7214, lon: 37.8281, type: "petroleum", status: "Major Black Sea Terminal" },
  { name: "Ust-Luga Oil Terminal & Complex", lat: 59.6833, lon: 28.4000, type: "petroleum", status: "Baltic Sea Export Terminal" },
  { name: "Yaroslavl Oil Refinery (Slavneft)", lat: 57.5483, lon: 39.8167, type: "petroleum", status: "Strategic Fuel Production" },
  { name: "Ilsky Oil Refinery (Krasnodar)", lat: 44.8625, lon: 38.5639, type: "petroleum", status: "Regional Fuel Processing" },
  { name: "Feodosia Oil Depot (Crimea)", lat: 45.0411, lon: 35.3850, type: "petroleum", status: "Occupied Crimea Fuel Hub" },

  // ================= BIOLOGICAL & CHEMICAL RESEARCH =================
  { name: "VECTOR Institute (Koltsovo)", lat: 54.9380, lon: 83.2266, type: "biochemical", status: "Biodefense & Virology Lab" },
  { name: "48th Central Research Institute (Sergiyev Posad-6)", lat: 56.2575, lon: 38.1150, type: "biochemical", status: "Military Virology Center" },
  { name: "48th Central Research Institute (Yekaterinburg / Compound 19)", lat: 56.7795, lon: 60.5906, type: "biochemical", status: "Military Bacteriology Center" },
  { name: "33rd Central Research & Testing Institute (Shikhany)", lat: 52.1167, lon: 47.2000, type: "biochemical", status: "Chemical Weapons Research" },
  { name: "State Research Center for Applied Microbiology (Obolensk)", lat: 54.9827, lon: 37.2296, type: "biochemical", status: "Bio-Research Facility" },
  { name: "48th Central Research Institute (Kirov)", lat: 58.6035, lon: 49.6679, type: "biochemical", status: "Military Biological Defense" },

  // ================= PALACES & LEADERSHIP RESIDENCES =================
  { name: "Putin's Palace (Cape Idokopas)", lat: 44.4198, lon: 38.2052, type: "palace", status: "Presidential Estate (Gelendzhik)" },
  { name: "Valdai Presidential Residence", lat: 58.0111, lon: 33.3166, type: "palace", status: "Dolgiye Borody Lake Estate" },
  { name: "Novo-Ogaryovo", lat: 55.7335, lon: 37.1982, type: "palace", status: "Official Presidential Residence" },
  { name: "Bocharov Ruchey", lat: 43.6166, lon: 39.7027, type: "palace", status: "Presidential Summer Residence (Sochi)" },
  { name: "Milovka Estate (Dmitry Medvedev)", lat: 57.4652, lon: 41.4691, type: "palace", status: "Oligarch / Insider Estate (Ples)" },
  { name: "Rotenberg Mansions (Odintsovo)", lat: 55.7478, lon: 37.2243, type: "palace", status: "Oligarch / Insider Estate (Rublyovka)" },

  // Additional Drones / UAVs
  { name: "Kupol Electromechanical Plant (Izhevsk - Garpiya Drones / Tor SAM)", lat: 56.8669, lon: 53.2089, type: "industrial", status: "UAV & Air Defense Production" },
  { name: "Kronstadt UAV Plant (Dubna - Orion Drones)", lat: 56.7375, lon: 37.1611, type: "industrial", status: "UAV Assembly Line" },
  { name: "Special Technology Center (STC - St. Petersburg - Orlan UAVs)", lat: 59.9889, lon: 30.3519, type: "industrial", status: "Reconnaissance UAVs" },

  // Additional Missiles & Cruise Missiles
  { name: "Novator Design Bureau (Yekaterinburg - Kalibr/Iskander-K)", lat: 56.8906, lon: 60.5986, type: "industrial", status: "Cruise Missile Production" },
  { name: "MKB Raduga (Dubna - Kh-101/Kh-555 Missiles)", lat: 56.7278, lon: 37.1292, type: "industrial", status: "Air-Launched Cruise Missiles" },

  // Additional Explosives & Propellants
  { name: "Kazan Gunpowder Plant (Kazan)", lat: 55.8264, lon: 49.0519, type: "industrial", status: "Propellants & Gunpowder" },
  { name: "Biysk Oleum Plant (Biysk - Explosives)", lat: 52.5364, lon: 85.1583, type: "industrial", status: "Explosives & Solid Propellants" },
  { name: "Aleksin Chemical Plant (Tula - Propellants)", lat: 54.5139, lon: 37.0650, type: "industrial", status: "Smokeless Powder & Propellants" },

  // Military Optics, Radar & EW
  { name: "Zagorsk Optical-Mechanical Plant (Sergiyev Posad)", lat: 56.3114, lon: 38.1336, type: "hybrid", status: "Military Optics & Targeting" },
  { name: "Concern Sozvezdie (Voronezh - EW & Comms)", lat: 51.6789, lon: 39.2053, type: "hybrid", status: "Electronic Warfare & Comms" }

  
];
