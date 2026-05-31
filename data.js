// ChipTok dataset — des dizaines de microcontrôleurs & boards.
// Chaque board : name, maker, cat, color (pour le dessin SVG + glow), specs, facts[]
// Les facts sont piochés aléatoirement, les likes générés au hasard.

const BOARDS = [
  // ---------------- ESP32 family ----------------
  {
    name: "ESP32 (WROOM-32)", maker: "Espressif", cat: "Wi-Fi + BT", color: "#d62828",
    img: "ESP32_Dev_Board.jpg",
    specs: { CPU: "Xtensa LX6 dual-core", Horloge: "240 MHz", RAM: "520 KB SRAM", Flash: "4 MB", Radio: "Wi-Fi b/g/n + BT 4.2" },
    facts: [
      "Deux cœurs cadencés à 240 MHz pour ~5 €. La claque de 2016.",
      "Possède un co-processeur ULP qui tourne même quand le CPU dort.",
      "34 GPIO, adversaire historique de l'Arduino Uno qui en a 14.",
      "Capteur à effet Hall et capteur tactile capacitif intégrés."
    ]
  },
  {
    name: "ESP32-S2", maker: "Espressif", cat: "Wi-Fi + USB", color: "#e85d04",
    specs: { CPU: "Xtensa LX7 single-core", Horloge: "240 MHz", RAM: "320 KB", Radio: "Wi-Fi only", USB: "USB OTG natif" },
    facts: [
      "Single-core mais avec de l'USB OTG natif : il se fait passer pour un clavier.",
      "Pas de Bluetooth, mais 43 GPIO et un secure boot.",
      "Sa crypto matérielle gère AES, SHA, RSA en hardware."
    ]
  },
  {
    name: "ESP32-S3", maker: "Espressif", cat: "AI / Wi-Fi", color: "#f48c06",
    img: "ESP32-S3_on_paper.jpg",
    specs: { CPU: "Xtensa LX7 dual-core", Horloge: "240 MHz", RAM: "512 KB", Radio: "Wi-Fi + BLE 5", IA: "instructions vectorielles" },
    facts: [
      "Des instructions vectorielles pour faire tourner des petits modèles d'IA / TinyML.",
      "Le chouchou des projets caméra + reconnaissance d'image.",
      "Jusqu'à 45 GPIO et USB OTG. Le couteau suisse moderne."
    ]
  },
  {
    name: "ESP32-C3", maker: "Espressif", cat: "RISC-V", color: "#9d4edd",
    specs: { CPU: "RISC-V 32-bit single-core", Horloge: "160 MHz", RAM: "400 KB", Radio: "Wi-Fi + BLE 5", Prix: "~2 €" },
    facts: [
      "Le premier ESP en RISC-V open-source : Espressif a lâché Xtensa.",
      "Remplace l'ESP8266 dans le cœur des gens : moins cher, BLE en plus.",
      "RISC-V mono-cœur, parfait pour la domotique discrète."
    ]
  },
  {
    name: "ESP32-C6", maker: "Espressif", cat: "Wi-Fi 6 / Thread", color: "#7209b7",
    specs: { CPU: "RISC-V dual-core", Horloge: "160 MHz", RAM: "512 KB", Radio: "Wi-Fi 6 + BLE 5 + Zigbee/Thread" },
    facts: [
      "Wi-Fi 6 ET Zigbee/Thread : la puce taillée pour Matter.",
      "Un cœur haute perf + un cœur basse conso qui cohabitent.",
      "Le pont rêvé entre ton vieux Zigbee et le nouveau standard Matter."
    ]
  },
  {
    name: "ESP32-C5", maker: "Espressif", cat: "Wi-Fi 6 dual-band", color: "#5a189a",
    specs: { CPU: "RISC-V dual-core", Horloge: "240 MHz", Radio: "Wi-Fi 6 2.4 + 5 GHz", Extra: "Thread/Zigbee" },
    facts: [
      "Le premier ESP bi-bande : enfin du 5 GHz chez Espressif.",
      "Wi-Fi 6 sur deux bandes pour fuir le 2.4 GHz saturé."
    ]
  },
  {
    name: "ESP32-H2", maker: "Espressif", cat: "Thread / Zigbee", color: "#3a0ca3",
    specs: { CPU: "RISC-V single-core", Horloge: "96 MHz", RAM: "320 KB", Radio: "BLE 5 + 802.15.4 (pas de Wi-Fi)" },
    facts: [
      "Pas de Wi-Fi du tout : il ne parle que Thread, Zigbee et BLE.",
      "Conçu uniquement pour les réseaux maillés basse conso Matter."
    ]
  },
  {
    name: "ESP32-P4", maker: "Espressif", cat: "HMI / Vidéo", color: "#4361ee",
    img: "Espressif_ESP32-P4.jpg",
    specs: { CPU: "RISC-V dual-core HP", Horloge: "400 MHz", Extra: "MIPI-CSI/DSI, H264", Radio: "aucune (besoin co-proc)" },
    facts: [
      "400 MHz et interfaces caméra + écran MIPI : la bête pour les IHM.",
      "Pas de radio intégrée — c'est un monstre de calcul, pas de connectivité.",
      "Encodeur H.264 matériel : il filme et compresse en direct."
    ]
  },
  {
    name: "ESP8266 (ESP-12E)", maker: "Espressif", cat: "Wi-Fi légende", color: "#06d6a0",
    img: "ESP8266-HD.jpg",
    specs: { CPU: "Xtensa L106 single-core", Horloge: "80–160 MHz", RAM: "~80 KB", Flash: "4 MB", Radio: "Wi-Fi b/g/n" },
    facts: [
      "La puce à 2 € qui a démocratisé le Wi-Fi pour les makers en 2014.",
      "Au début, la doc était entièrement en chinois. Les hackers ont reverse-engineeré le reste.",
      "Un seul cœur, peu de GPIO, mais des millions d'objets connectés en tournent."
    ]
  },
  {
    name: "ESP32-CAM", maker: "AI-Thinker", cat: "Caméra Wi-Fi", color: "#ef476f",
    img: "ESP32-CAM.jpg",
    specs: { CPU: "ESP32 dual-core", Caméra: "OV2640 2 MP", RAM: "+4 MB PSRAM", Extra: "slot microSD" },
    facts: [
      "Une caméra Wi-Fi complète pour ~6 €. Le streaming vidéo du pauvre.",
      "Pas de port USB : il faut un adaptateur FTDI pour le flasher. Rite de passage.",
      "Le flash LED ultra-puissant sert aussi de lampe torche improvisée."
    ]
  },
  {
    name: "LilyGO T-Display", maker: "LilyGO", cat: "ESP32 + écran", color: "#ffb703",
    specs: { CPU: "ESP32 dual-core", Écran: "IPS 1.14\" 240×135", Radio: "Wi-Fi + BT", USB: "USB-C" },
    facts: [
      "Un ESP32 avec un petit écran couleur IPS soudé dessus, prêt à l'emploi.",
      "Format porte-clés : parfait pour un mini dashboard de poche."
    ]
  },
  {
    name: "LilyGO T-Display-S3", maker: "LilyGO", cat: "ESP32-S3 + écran", color: "#fb8500",
    specs: { CPU: "ESP32-S3", Écran: "LCD 1.9\" 320×170", RAM: "8 MB PSRAM", USB: "USB-C OTG" },
    facts: [
      "Écran plus grand, plus de RAM : la version musclée de la T-Display.",
      "Assez de PSRAM pour des interfaces LVGL fluides."
    ]
  },
  {
    name: "M5Stack Core2", maker: "M5Stack", cat: "ESP32 modulaire", color: "#ff6b6b",
    specs: { CPU: "ESP32 dual-core", Écran: "tactile 2\" 320×240", Extra: "batterie, RTC, micro, IMU" },
    facts: [
      "Un boîtier fini, tactile, avec batterie : on dirait presque un produit du commerce.",
      "Écosystème modulaire empilable : tu cliques des modules comme des Lego.",
      "Idéal pour prototyper une vraie interface sans souder quoi que ce soit."
    ]
  },
  {
    name: "M5StickC Plus2", maker: "M5Stack", cat: "ESP32 mini", color: "#f9844a",
    specs: { CPU: "ESP32-PICO", Écran: "1.14\" 135×240", Extra: "IMU, micro, batterie, RTC" },
    facts: [
      "Un ordinateur complet plus petit qu'un briquet.",
      "Très populaire pour les gadgets portables et les badges de conf."
    ]
  },
  {
    name: "Seeed XIAO ESP32-C3", maker: "Seeed Studio", cat: "Nano board", color: "#43aa8b",
    specs: { CPU: "RISC-V 160 MHz", Taille: "21×17.5 mm", Radio: "Wi-Fi + BLE5", USB: "USB-C" },
    facts: [
      "Plus petit qu'une pièce de monnaie, avec antenne externe.",
      "La gamme XIAO : tout le confort moderne en format timbre-poste."
    ]
  },
  {
    name: "Wemos D1 Mini", maker: "Wemos", cat: "ESP8266 nano", color: "#90be6d",
    img: "WeMos_D1_Mini_front.jpg",
    specs: { CPU: "ESP8266 80 MHz", RAM: "~80 KB", Flash: "4 MB", Format: "11 broches, micro-USB" },
    facts: [
      "Le format mini de l'ESP8266 : la base de milliers de projets domotique.",
      "Compatible avec une tonne de 'shields' empilables maison."
    ]
  },
  {
    name: "ESP32-WROVER", maker: "Espressif", cat: "ESP32 + PSRAM", color: "#577590",
    specs: { CPU: "ESP32 dual-core", RAM: "520 KB + 8 MB PSRAM", Flash: "jusqu'à 16 MB" },
    facts: [
      "La version 'mémoire en plus' du WROOM : 8 Mo de PSRAM pour les écrans et la vidéo.",
      "Indispensable dès que tu manipules des framebuffers ou des images."
    ]
  },

  // ---------------- Arduino family ----------------
  {
    name: "Arduino Uno R3", maker: "Arduino", cat: "Le classique", color: "#00979d",
    img: "Arduino_Uno_-_R3.jpg",
    specs: { CPU: "ATmega328P 8-bit", Horloge: "16 MHz", RAM: "2 KB SRAM", Flash: "32 KB", GPIO: "14 digital / 6 analog" },
    facts: [
      "2 Ko de RAM. Oui, kilo-octets. Et il a quand même formé une génération.",
      "La carte la plus clonée de l'histoire de l'électronique.",
      "Le bouton reset et la LED 13 ont fait clignoter des millions de premiers projets."
    ]
  },
  {
    name: "Arduino Uno R4 WiFi", maker: "Arduino", cat: "Renesas + ESP32", color: "#00b4a6",
    specs: { CPU: "Renesas RA4M1 (Cortex-M4) 48 MHz", RAM: "32 KB", "Co-proc": "ESP32-S3 pour le Wi-Fi", Extra: "matrice LED 12×8" },
    facts: [
      "Le Uno passe enfin en 32-bit après 13 ans de règne du 8-bit.",
      "Une matrice de 96 LED intégrée pour afficher des animations.",
      "Deux puces sur une carte : Renesas pour le calcul, ESP32 pour le Wi-Fi."
    ]
  },
  {
    name: "Arduino Nano", maker: "Arduino", cat: "Mini classique", color: "#0096c7",
    img: "Arduino_Nano.jpg",
    specs: { CPU: "ATmega328P", Horloge: "16 MHz", RAM: "2 KB", Format: "breadboard-friendly" },
    facts: [
      "Le Uno compacté pour planter direct dans une breadboard.",
      "Les clones à 2 € l'ont rendu omniprésent."
    ]
  },
  {
    name: "Arduino Mega 2560", maker: "Arduino", cat: "Le gros", color: "#0077b6",
    specs: { CPU: "ATmega2560", Horloge: "16 MHz", RAM: "8 KB", Flash: "256 KB", GPIO: "54 digital !" },
    facts: [
      "54 broches numériques : le roi des projets qui débordent de capteurs.",
      "La carte préférée des imprimantes 3D RepRap à l'ancienne."
    ]
  },
  {
    name: "Arduino Leonardo", maker: "Arduino", cat: "USB HID", color: "#0a9396",
    specs: { CPU: "ATmega32U4", Horloge: "16 MHz", USB: "HID natif (clavier/souris)" },
    facts: [
      "Son USB natif lui permet de se faire passer pour un clavier ou une souris.",
      "La base de pas mal de 'rubber ducky' faits maison."
    ]
  },

  // ---------------- Raspberry Pi family ----------------
  {
    name: "Raspberry Pi Pico", maker: "Raspberry Pi", cat: "RP2040", color: "#c1121f",
    img: "Raspberry_Pi_Pico_top.jpg",
    specs: { CPU: "RP2040 Cortex-M0+ dual-core", Horloge: "133 MHz", RAM: "264 KB", Extra: "8× state machines PIO" },
    facts: [
      "La première puce conçue par la fondation Raspberry Pi elle-même.",
      "Ses 'PIO' sont des mini-processeurs programmables pour générer n'importe quel protocole.",
      "Microcontrôleur, pas un mini-PC : pas d'OS, juste du bare-metal ou MicroPython."
    ]
  },
  {
    name: "Raspberry Pi Pico W", maker: "Raspberry Pi", cat: "RP2040 + Wi-Fi", color: "#e01e37",
    specs: { CPU: "RP2040 dual-core", Horloge: "133 MHz", Radio: "Wi-Fi (Infineon CYW43439) + BLE" },
    facts: [
      "Le Pico avec du Wi-Fi pour 1 € de plus. Imbattable.",
      "La puce radio est cachée sous un blindage métallique soudé."
    ]
  },
  {
    name: "Raspberry Pi Pico 2", maker: "Raspberry Pi", cat: "RP2350", color: "#ff4d6d",
    specs: { CPU: "RP2350 (2× Cortex-M33 ou 2× RISC-V)", Horloge: "150 MHz", RAM: "520 KB", Extra: "TrustZone, FPU" },
    facts: [
      "Tu choisis : démarrer sur les cœurs ARM OU les cœurs RISC-V de la même puce.",
      "Sécurité TrustZone et virgule flottante matérielle en plus.",
      "Deux architectures CPU dans un seul silicium, c'est rare et fun."
    ]
  },
  {
    name: "Raspberry Pi 5", maker: "Raspberry Pi", cat: "SBC (mini-PC)", color: "#bc4749",
    img: "Raspberry_Pi_5.jpg",
    specs: { CPU: "Cortex-A76 quad-core", Horloge: "2.4 GHz", RAM: "jusqu'à 16 GB", GPU: "VideoCore VII", Extra: "PCIe, 2× 4K" },
    facts: [
      "Ce n'est pas un microcontrôleur mais un vrai PC Linux gros comme une carte de crédit.",
      "Il a sa propre puce I/O maison, le RP1, qui gère tous les ports.",
      "Assez puissant pour servir de NAS, de retro-console ou de petit serveur."
    ]
  },
  {
    name: "Raspberry Pi 3 Model B", maker: "Raspberry Pi", cat: "SBC (mini-PC)", color: "#9d0208",
    img: "Raspberry Pi 3 Model B.jpg",
    specs: { CPU: "Cortex-A53 quad-core", Horloge: "1.2 GHz", RAM: "1 GB", Radio: "Wi-Fi + BT 4.1", Sortie: "HDMI, 4× USB" },
    facts: [
      "Le premier Pi 64-bit avec Wi-Fi et Bluetooth intégrés (2016).",
      "Celui qui a fait basculer des millions de gens vers le mini-serveur maison.",
      "Quatre cœurs ARM pour ~35 € : le rapport démesure/prix de l'époque."
    ]
  },
  {
    name: "Raspberry Pi 3 Model B+", maker: "Raspberry Pi", cat: "SBC (mini-PC)", color: "#bd1f1f",
    specs: { CPU: "Cortex-A53 quad-core", Horloge: "1.4 GHz", RAM: "1 GB", Radio: "Wi-Fi bi-bande + BT 4.2", Réseau: "Gigabit (via USB 2.0)" },
    facts: [
      "Wi-Fi bi-bande 2.4/5 GHz et un header PoE pour l'alimenter par Ethernet.",
      "Le Gigabit passe par l'USB 2.0, donc plafonné à ~300 Mbps. Détail de nerd.",
      "La révision la plus aboutie de la génération Pi 3."
    ]
  },
  {
    name: "Raspberry Pi 3 Model A+", maker: "Raspberry Pi", cat: "SBC compact", color: "#d84444",
    specs: { CPU: "Cortex-A53 quad-core", Horloge: "1.4 GHz", RAM: "512 MB", Radio: "Wi-Fi bi-bande + BT", Format: "réduit, 1× USB" },
    facts: [
      "Toute la puissance du 3B+ dans un format compact à petit prix.",
      "Un seul port USB et pas d'Ethernet : pensé pour les projets embarqués légers."
    ]
  },
  {
    name: "Raspberry Pi 4 Model B", maker: "Raspberry Pi", cat: "SBC (mini-PC)", color: "#c1121f",
    img: "Raspberry_Pi_4_Model_B_-_Top.jpg",
    specs: { CPU: "Cortex-A72 quad-core", Horloge: "1.5–1.8 GHz", RAM: "1 à 8 GB", Vidéo: "2× micro-HDMI 4K", Extra: "USB 3.0, vrai Gigabit, USB-C" },
    facts: [
      "Le grand saut : USB 3.0, vrai Gigabit Ethernet et jusqu'à 8 Go de RAM.",
      "Deux sorties 4K : assez pour un vrai poste de travail Linux à 2 écrans.",
      "Au lancement, son port USB-C refusait certains câbles trop 'intelligents'. Bug culte."
    ]
  },
  {
    name: "Raspberry Pi 400", maker: "Raspberry Pi", cat: "PC clavier", color: "#e5383b",
    img: "RPi_400_FRONT_WHITE.jpg",
    specs: { CPU: "Cortex-A72 quad-core", Horloge: "1.8 GHz", RAM: "4 GB", Format: "intégré dans un clavier", Sortie: "2× micro-HDMI 4K" },
    facts: [
      "Un Raspberry Pi 4 entier caché à l'intérieur d'un clavier, façon ordinateurs des années 80.",
      "Tu branches écran + souris et tu as un PC complet. Hommage au ZX Spectrum.",
      "Cadencé un peu plus haut que le Pi 4 grâce à un meilleur refroidissement passif."
    ]
  },
  {
    name: "Raspberry Pi Zero 2 W", maker: "Raspberry Pi", cat: "SBC nano", color: "#a4161a",
    specs: { CPU: "Cortex-A53 quad-core", Horloge: "1 GHz", RAM: "512 MB", Radio: "Wi-Fi + BT" },
    facts: [
      "Un ordinateur Linux complet à 15 €, de la taille d'un chewing-gum.",
      "Quatre cœurs empilés en mode 'sandwich' pour tenir dans ce format."
    ]
  },

  // ---------------- The flipper & hacking gear ----------------
  {
    name: "Flipper Zero", maker: "Flipper Devices", cat: "Multi-outil hacker", color: "#ff7a00",
    img: "Flipper_Zero.jpg",
    specs: { CPU: "STM32 Cortex-M4 64 MHz", "Co-proc": "Cortex-M0 pour BLE", Radio: "Sub-GHz, NFC, RFID, IR", Écran: "LCD monochrome" },
    facts: [
      "Le couteau suisse du hacker : RFID, NFC, infrarouge, radio sub-GHz, GPIO.",
      "Son mascotte est un dauphin cyberpunk qui te juge quand tu ne l'utilises pas.",
      "Tellement flippant pour les médias qu'Amazon et le Canada ont voulu l'interdire.",
      "Tamagotchi pour adultes : plus tu hackes, plus le dauphin est content."
    ]
  },
  {
    name: "Flipper Zero WiFi Dev Board", maker: "Flipper Devices", cat: "Module ESP32-S2", color: "#ff9500",
    specs: { CPU: "ESP32-S2", Radio: "Wi-Fi", Rôle: "extension du Flipper" },
    facts: [
      "Un ESP32-S2 qui se branche sur le Flipper pour lui ajouter le Wi-Fi.",
      "Sert surtout à faire tourner Marauder pour l'audit de réseaux Wi-Fi."
    ]
  },

  // ---------------- STM32 / Teensy / others ----------------
  {
    name: "STM32 Blue Pill", maker: "STMicro", cat: "ARM Cortex-M3", color: "#03045e",
    img: "Blue_Pill.jpg",
    specs: { CPU: "STM32F103 Cortex-M3", Horloge: "72 MHz", RAM: "20 KB", Flash: "64–128 KB", Prix: "~2 €" },
    facts: [
      "Beaucoup plus puissant qu'un Arduino Uno, pour le même prix dérisoire.",
      "Surnommée 'Blue Pill' à cause de sa petite PCB bleue.",
      "Souvent vendue avec une puce clonée — d'où des galères de flashage légendaires."
    ]
  },
  {
    name: "STM32 Black Pill", maker: "STMicro", cat: "ARM Cortex-M4", color: "#023e8a",
    specs: { CPU: "STM32F411 Cortex-M4", Horloge: "100 MHz", RAM: "128 KB", Extra: "FPU, USB-C" },
    facts: [
      "La 'pilule noire' : plus rapide, plus de RAM et une FPU pour les flottants.",
      "USB-C et bouton bonus : la version améliorée de la Blue Pill."
    ]
  },
  {
    name: "Teensy 4.1", maker: "PJRC", cat: "Le sprinteur", color: "#fca311",
    img: "Teensy_4.1.jpg",
    specs: { CPU: "Cortex-M7 600 MHz", RAM: "1 MB", Flash: "8 MB", Extra: "Ethernet, microSD, USB host" },
    facts: [
      "600 MHz : sans doute le microcontrôleur compatible Arduino le plus rapide.",
      "La référence absolue pour l'audio temps réel et les synthés DIY.",
      "Assez puissant pour émuler des vieilles consoles."
    ]
  },
  {
    name: "BBC micro:bit v2", maker: "Micro:bit Fdn.", cat: "Éducation", color: "#06aed5",
    img: "BBC_micro_bit_v2.jpg",
    specs: { CPU: "nRF52833 Cortex-M4", Horloge: "64 MHz", Radio: "BLE", Extra: "matrice 5×5 LED, micro, accéléro" },
    facts: [
      "Distribué gratuitement à des millions d'écoliers britanniques.",
      "Sa matrice de 25 LED affiche cœurs, émojis et messages qui défilent.",
      "Capteurs intégrés partout : on code des jeux dès la première heure."
    ]
  },
  {
    name: "Adafruit Trinket M0", maker: "Adafruit", cat: "Pico board", color: "#ff006e",
    specs: { CPU: "SAMD21 Cortex-M0+", Horloge: "48 MHz", Format: "27×15 mm", Extra: "CircuitPython, LED RGB" },
    facts: [
      "Minuscule, mais tu codes dessus en Python comme sur une clé USB.",
      "Glisse-dépose ton code .py : pas besoin de compiler."
    ]
  },
  {
    name: "ATtiny85", maker: "Microchip", cat: "Micro-micro", color: "#7b2cbf",
    specs: { CPU: "AVR 8-bit", Horloge: "8–20 MHz", RAM: "512 octets", Flash: "8 KB", Broches: "8 pattes" },
    facts: [
      "512 OCTETS de RAM. Et on arrive à y faire des trucs fous.",
      "Huit pattes seulement : le minimalisme absolu en microcontrôleur.",
      "Parfait pour cacher un projet dans un dé à coudre."
    ]
  },
  {
    name: "Digispark (ATtiny85)", maker: "Digistump", cat: "USB nano", color: "#9d4edd",
    specs: { CPU: "ATtiny85", USB: "émulé en soft", Prix: "~1 €", Flash: "~6 KB utiles" },
    facts: [
      "Un USB entièrement émulé en logiciel : un exploit sur 8 pattes.",
      "Star des 'BadUSB' bon marché qui tapent des commandes toutes seules."
    ]
  },
  {
    name: "nRF52840 Dongle", maker: "Nordic", cat: "BLE / Sniffer", color: "#118ab2",
    specs: { CPU: "Cortex-M4F 64 MHz", RAM: "256 KB", Radio: "BLE 5, Thread, Zigbee, 802.15.4" },
    facts: [
      "Une clé USB qui peut sniffer le Bluetooth Low Energy autour de toi.",
      "La radio préférée des objets BLE basse conso et de la recherche sécu."
    ]
  },
  {
    name: "Pico-based PicoCalc", maker: "Clockwork", cat: "Mini ordinateur", color: "#e36414",
    specs: { CPU: "RP2040 (module Pico)", Écran: "LCD 4\"", Extra: "clavier QWERTY physique" },
    facts: [
      "Un mini-ordinateur de poche avec vrai clavier, propulsé par un Pico.",
      "On y tape du BASIC ou du MicroPython comme dans les années 80."
    ]
  },
  {
    name: "ESP32-S3-BOX", maker: "Espressif", cat: "Assistant vocal", color: "#2d6a4f",
    specs: { CPU: "ESP32-S3", Écran: "tactile 2.4\"", Extra: "double micro, HP, IA vocale offline" },
    facts: [
      "Un assistant vocal qui comprend des commandes hors-ligne, sans cloud.",
      "Démo officielle d'Espressif pour montrer le TinyML embarqué."
    ]
  },
  {
    name: "Onion Omega2+", maker: "Onion", cat: "Linux Wi-Fi", color: "#bc6c25",
    specs: { CPU: "MediaTek MT7688 MIPS 580 MHz", RAM: "128 MB", Stockage: "32 MB", OS: "Linux (OpenWrt)" },
    facts: [
      "Un vrai Linux qui tient sur une carte plus petite qu'un Arduino Nano.",
      "Wi-Fi intégré et OpenWrt : c'est un mini routeur hackable."
    ]
  },
  {
    name: "Particle Photon 2", maker: "Particle", cat: "IoT cloud", color: "#1d3557",
    specs: { CPU: "RTL8721 Cortex-M33 200 MHz", RAM: "3 MB", Radio: "Wi-Fi + BLE", Extra: "cloud OTA intégré" },
    facts: [
      "Pensé pour l'IoT pro : mises à jour OTA et cloud livrés clés en main.",
      "Tu pousses du firmware à distance depuis un dashboard web."
    ]
  },
  {
    name: "Pinecil (BL706)", maker: "Pine64", cat: "Fer à souder !", color: "#06d6a0",
    specs: { CPU: "Bouffalo BL706 RISC-V", Radio: "BLE", Rôle: "fer à souder USB-C intelligent" },
    facts: [
      "Un fer à souder… piloté par un microcontrôleur RISC-V avec du Bluetooth.",
      "Firmware open-source IronOS : oui, ton fer à souder a des releases GitHub."
    ]
  },
  {
    name: "CH32V003", maker: "WCH", cat: "RISC-V à 10 cents", color: "#ffba08",
    specs: { CPU: "RISC-V (QingKe) 48 MHz", RAM: "2 KB", Flash: "16 KB", Prix: "~0,10 $" },
    facts: [
      "Un vrai microcontrôleur 32-bit RISC-V pour DIX centimes. Absurde.",
      "Il a déclenché une vague de projets 'combien je peux faire pour 10 cents'."
    ]
  },
  {
    name: "Teensy 2.0", maker: "PJRC", cat: "Clavier hacker", color: "#fb5607",
    img: "Teensy_2.0_microcontroller.jpg",
    specs: { CPU: "ATmega32U4 16 MHz", USB: "HID natif", Usage: "claviers custom" },
    facts: [
      "La base de nombreux claviers mécaniques DIY et de payloads USB.",
      "Petit, costaud, USB natif : un classique des makers clavier."
    ]
  },
  {
    name: "ESP32-S3 T-Deck", maker: "LilyGO", cat: "Communicateur", color: "#8338ec",
    specs: { CPU: "ESP32-S3", Écran: "IPS 2.8\"", Extra: "clavier BlackBerry, trackball, LoRa option" },
    facts: [
      "Un mini communicateur avec clavier façon BlackBerry et trackball.",
      "Avec le module LoRa, il devient un messager hors-réseau (Meshtastic)."
    ]
  },
  {
    name: "Heltec LoRa 32", maker: "Heltec", cat: "ESP32 + LoRa", color: "#3a5a40",
    img: "TTGO_Lora32_Node.jpeg",
    specs: { CPU: "ESP32", Radio: "Wi-Fi + BT + LoRa SX1262", Écran: "OLED 0.96\"", Portée: "plusieurs km" },
    facts: [
      "LoRa : envoie des messages sur plusieurs kilomètres avec une pile.",
      "La carte phare des réseaux Meshtastic pour communiquer sans opérateur."
    ]
  },
  {
    name: "RP2040-Zero", maker: "Waveshare", cat: "RP2040 nano", color: "#ef233c",
    specs: { CPU: "RP2040 dual-core 133 MHz", Format: "23.5×18 mm", USB: "USB-C", Extra: "LED RGB" },
    facts: [
      "Toute la puissance du Pico dans un format minuscule en USB-C.",
      "Les pads sur le bord se soudent direct sur une autre PCB."
    ]
  },
  {
    name: "Arduino Portenta H7", maker: "Arduino", cat: "Industriel / IA", color: "#0081a7",
    specs: { CPU: "Cortex-M7 480 MHz + M4 240 MHz", RAM: "8 MB SDRAM", Extra: "Wi-Fi, BLE, vision, MicroPython" },
    facts: [
      "Deux cœurs ARM hétérogènes qui peuvent faire tourner deux programmes en parallèle.",
      "Pensé pour l'industrie et l'edge AI : il fait tourner TensorFlow Lite.",
      "Peut même afficher une interface via une sortie display dédiée."
    ]
  },
  {
    name: "Adafruit Feather RP2040", maker: "Adafruit", cat: "Feather / LiPo", color: "#ff5d8f",
    specs: { CPU: "RP2040 dual-core", Extra: "charge LiPo intégrée, STEMMA QT", USB: "USB-C" },
    facts: [
      "Format 'Feather' avec gestion de batterie LiPo intégrée.",
      "Le connecteur STEMMA QT te branche des capteurs sans souder."
    ]
  }
];
