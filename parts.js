// ============================================================================
// PARTS DATA  --  This is the ONLY file you edit to change the parts list.
// Built from "Build a Computer!.xlsx". Prices given as ranges in the sheet
// were converted to a single midpoint number so the budget math works.
//   order   = the step in which the part is installed (lower installs first).
//   teaches = the per-category explainer (matched to the correct component;
//             the spreadsheet had the CPU/motherboard blurbs swapped).
//   link    = the store/product page from the sheet (tracking params trimmed).
// The 3D look of each category is defined in main.js (BUILDERS), keyed by `id`.
// ============================================================================

export const BUDGET = 1800;

export const CATEGORIES = [
  {
    id: "case",
    label: "Case",
    order: 0,
    teaches:
      "Your computer's case holds all the parts together. Pick one that looks cool but also has good airflow to keep everything cool inside.",
    options: [
      { id: "case-1", name: "NZXT H510 Compact ATX Mid-Tower", price: 70, desc: "Clean, good cable management, tempered glass side.", link: "https://www.amazon.com/NZXT-H510-Management-Water-Cooling-Construction/dp/B07SGWLD2C" },
      { id: "case-2", name: "NZXT H510 Elite (dual glass / RGB)", price: 170, desc: "Premium aesthetic + RGB + dual glass panels.", link: "https://www.amazon.com/NZXT-H510-Elite-Dual-Tempered-Water-Cooling/dp/B07T7L875Z" },
      { id: "case-3", name: "Segotep Memphis-S Ninja Edition", price: 140, desc: "Meow aesthetic.", link: "https://www.amazon.com/Memphis-S-Tempered-Radiator-Lightning-Included/dp/B0F5NQY7Y1" },
      { id: "case-4", name: "MONTECH KING 95 PRO Dual-Chamber", price: 150, desc: "Compact, budget choice, good airflow and modular panels.", link: "https://www.newegg.com/montech-atx-mid-tower-spcc-tempered-glass-computer-cases-black-king-95-pro/p/N82E16811970005" },
      { id: "case-5", name: "Vetroo M06 Micro-ATX/Mini-ITX", price: 65, desc: "Pastel 'cute' design, compact.", link: "https://www.amazon.com/Vetroo-M06-Micro-ATX-Mini-ITX-Adjustable/dp/B0FFRX9GB3" },
      { id: "case-6", name: "Fractal Design Pop Mini Air RGB Blue", price: 110, desc: "Quiet, well-laid-out, nice for aesthetic builds.", link: "https://www.newegg.com/p/N82E16811352088" },
      { id: "case-7", name: "ASUS ROG Strix Helios GX601 White RGB", price: 265, desc: "Bold accent colors, sporty look.", link: "https://www.amazon.com/ASUS-GX601-Mid-Tower-Computer-Motherboards/dp/B0896Y1K7B" },
      { id: "case-8", name: "HYTE Y70 Touch Dual Chamber (LCD)", price: 390, desc: "Giant glass cube design, showpiece aesthetic with built-in touchscreen.", link: "https://www.amazon.com/HYTE-Infinite-Aesthetic-Integrated-Touchscreen/dp/B0DKJKG9V5" },
    ],
  },
  {
    id: "psu",
    label: "Power Supply",
    order: 1,
    teaches:
      "The PSU gives electricity to all your parts. Don't go too cheap — pick one that's strong enough for your GPU and reliable for safety.",
    options: [
      { id: "psu-1", name: "Corsair RM850e 850W", price: 120, desc: "Fully modular, gold efficiency.", link: "https://www.corsair.com/us/en/p/psu/CP-9020296-NA/rme-series-rm850e-fully-modular-low-noise-atx-power-supply-cp-9020296-na" },
      { id: "psu-2", name: "Corsair RM1000x 1000W", price: 165, desc: "More headroom; good for expansion.", link: "https://www.bestbuy.com/product/corsair-rmx-series-rm1000x-cybenetics-gold-fully-modular-atx-power-supply-black/J39QHTJWGF/sku/6587607" },
      { id: "psu-3", name: "Thermaltake Smart 700W", price: 75, desc: "Budget solid option.", link: "https://www.walmart.com/ip/Thermaltake-Smart-700W-Power-Supply/819956454" },
    ],
  },
  {
    id: "motherboard",
    label: "Motherboard",
    order: 2,
    teaches:
      "The motherboard connects all your parts so they can 'talk' to each other. Make sure it matches your CPU brand (Intel or AMD) and has the ports you'll need.",
    options: [
      { id: "mobo-1", name: "MSI B550 MPG Gaming Plus", price: 120, desc: "On-board RGB headers, solid midrange AMD board with good VRM.", link: "https://www.tradeinn.com/techinn/en/msi-am4-b550-gaming-plus-motherboard/137822705/p" },
      { id: "mobo-2", name: "ASUS ROG Strix B850-A Gaming WiFi", price: 230, desc: "Modern ATX board for newer AMD chips; strong features and styling.", link: "https://shop.asus.com/us/90mb1j50-m0aay0-rog-strix-b850-a-gaming-wifi.html" },
      { id: "mobo-3", name: "ASUS TUF Gaming Z790-PLUS WiFi", price: 250, desc: "Intel board, supports DDR5/DDR4, includes RGB lighting accents.", link: "https://shop.asus.com/us/90mb1d80-mvaay0-tuf-gaming-z790-plus-wifi.html" },
      { id: "mobo-4", name: "ASUS ROG Strix B550-F Gaming WiFi II", price: 150, desc: "Excellent AMD board, good features, includes RGB headers.", link: "https://shop.asus.com/us/90mb19v0-mvaay0-rog-strix-b550-f-gaming-wifi-ii.html" },
      { id: "mobo-5", name: "ASUS ROG Strix B650-A Gaming WiFi", price: 200, desc: "For newer AMD (AM5); includes Aura Sync RGB support.", link: "https://www.newegg.com/asus-rog-strix-b650-a-gaming-wifi-atx-motherboards-amd-amd-b650-am5/p/N82E16813119606" },
      { id: "mobo-6", name: "ASRock B550M Pro4 (Micro-ATX)", price: 90, desc: "Budget micro-ATX option; basic but dependable.", link: "https://www.newegg.com/asrock-b550m-pro4-micro-atx-amd-b550-am4/p/N82E16813157939" },
    ],
  },
  {
    id: "cpu",
    label: "CPU (Processor)",
    order: 3,
    teaches:
      "The CPU is like your computer's brain — it runs the programs and makes decisions. Faster CPUs help with multitasking and games, but cost more.",
    options: [
      { id: "cpu-1", name: "AMD Ryzen 5 7600X", price: 195, desc: "Balanced mid-tier choice, good for gaming & everyday tasks.", link: "https://www.bestbuy.com/product/amd-ryzen-5-7600x-6-core-12-thread-4-7ghz-5-3-ghz-max-boost-socket-am5-unlocked-desktop-processor-silver/JXKQHH52CT/sku/6519479" },
      { id: "cpu-2", name: "AMD Ryzen 5 5500", price: 75, desc: "Budget friendly. Everyday basic activities.", link: "https://www.amazon.com/AMD-5500-12-Thread-Unlocked-Processor/dp/B09VCJ171S" },
      { id: "cpu-3", name: "Intel Core i7-14700K", price: 320, desc: "Higher performance, good for heavier workloads.", link: "https://www.newegg.com/intel-core-i7-14th-gen-core-i7-14700k-raptor-lake-lga-1700-desktop-cpu-processor/p/N82E16819118466" },
      { id: "cpu-4", name: "AMD Ryzen 7 7800X3D", price: 320, desc: "Powerful CPU. Good balance for gaming, art, video.", link: "https://www.amazon.com/AMD-Ryzen-7800X3D-16-Thread-Processor/dp/B0BTZB7F88" },
      { id: "cpu-5", name: "AMD Ryzen 9 9950X3D", price: 650, desc: "The ultimate 16-core desktop CPU.", link: "https://www.amazon.com/AMD-Ryzen-9950X3D-16-Core-Processor/dp/B0DVZSG8D5" },
    ],
  },
  {
    id: "cooler",
    label: "Cooling",
    order: 4,
    teaches:
      "Coolers keep your CPU from overheating. Bigger coolers or liquid ones are quieter and better for powerful computers.",
    options: [
      { id: "cool-1", name: "Budget Air Cooler (Generic)", price: 22, desc: "Cheap fan cooler; may not get the job done for intensive PCs.", link: "https://www.amazon.com/gp/aw/d/B07V5LJ5L2" },
      { id: "cool-2", name: "Corsair Nautilus 240 RS ARGB", price: 99, desc: "Dual-fan liquid cooler with RGB.", link: "https://www.corsair.com/us/en/p/cpu-coolers/CW-9060092-WW/nautilus-240-rs-argb-liquid-cpu-cooler-cw-9060092-ww" },
      { id: "cool-3", name: "NZXT Kraken Plus 240 RGB", price: 129, desc: "Well-known AIO liquid cooler, looks clean.", link: "https://www.newegg.com/nzxt-rl-kr240-w1-kraken-275-intel-socket-lga-1700-1200-115x-amd-socket-am5-am4-strx4-tr4-white/p/N82E16835146121" },
      { id: "cool-4", name: "Corsair iCUE Link Titan 360 RX LCD", price: 194, desc: "Liquid cooling for advanced applications and gaming.", link: "https://www.amazon.com/CORSAIR-iCUE-Titan-Liquid-Cooler/dp/B0DF7CZ9D8" },
      { id: "cool-5", name: "Cooler Master Hyper 212 Black", price: 45, desc: "Good value air cooler.", link: "https://www.amazon.com/dp/B07H25DYM3" },
    ],
  },
  {
    id: "ram",
    label: "Memory (RAM)",
    order: 5,
    teaches:
      "RAM is your computer's short-term memory — it helps you do more things at once. More RAM means smoother multitasking, but 16 GB is plenty for most.",
    options: [
      { id: "ram-1", name: "Corsair Vengeance RGB 32GB DDR5-6000", price: 139, desc: "RGB styling + high speed; good for gaming and future-proofing.", link: "https://www.corsair.com/us/en/p/memory/CMH32GX5M2E6000C36W/vengeance-rgb-32gb-2x16gb-ddr5-dram-6000mts-cl36-memory-kit-white-cmh32gx5m2e6000c36w" },
      { id: "ram-2", name: "G.Skill Flare X5 16GB DDR5-6000", price: 65, desc: "Low profile, optimized for AMD EXPO systems.", link: "https://www.microcenter.com/product/688810/Flare_X5_16GB_(1_x_16GB)_DDR5-6000_PC5-48000_CL36_Single_Channel_Desktop_Memory_Module_F5-6000J3636F16GX1-FX5_-_Black" },
      { id: "ram-3", name: "PNY XLR8 Gaming 32GB DDR5-5600", price: 80, desc: "Solid capacity and decent speed for general/gaming use.", link: "https://www.staples.com/pny-xlr8-gaming-32gb-2-x-16gb-ddr5-udimm-288-pin-desktop-memory-kit-md32gk2d5600036xr/product_24631012" },
      { id: "ram-4", name: "Crucial Pro 32GB DDR5 (2x16)", price: 130, desc: "High capacity DDR5 kit, good for multitasking.", link: "https://www.bestbuy.com/product/crucial-pro-oc-gaming-32gb-2x16gb-ddr5-6400mhz-c38-udimm-intel-xmp-3-0-amd-expo-desktop-memory-black/JX8PSKCS3S/sku/6604864" },
    ],
  },
  {
    id: "storage",
    label: "Storage",
    order: 6,
    teaches:
      "Storage is where you keep your files, games, and photos. An SSD is faster than a hard drive, but a hard drive gives more space for less money.",
    options: [
      { id: "stor-1", name: "Samsung 990 PRO 2TB (NVMe SSD)", price: 190, desc: "Top-tier PCIe 4.0 SSD, very fast.", link: "https://www.samsung.com/us/computing/memory-storage/solid-state-drives/990-pro-pcie--4-0-nvme--ssd-1tb-mz-v9p1t0b-am/" },
      { id: "stor-2", name: "GameStop 1TB NVMe SSD (heatsink)", price: 100, desc: "More accessible brand, with heatsink.", link: "https://www.gamestop.com/pc-gaming/pc-components/hard-drives-ssds/external-hard-drive/products/gamestop-nvme-ssd-card-1tb-with-heatsink-for-playstation-5/394131.html" },
      { id: "stor-3", name: "Seagate Barracuda 2TB HDD", price: 55, desc: "Large mass storage, budget option (spinning hard drive).", link: "https://www.amazon.com/dp/B07H289S79" },
      { id: "stor-4", name: "WD Black 4TB HDD", price: 100, desc: "High-capacity, slower but good for files / media.", link: "https://www.amazon.com/dp/B00FJRS6FU" },
      { id: "stor-5", name: "Samsung T7 Portable SSD 1TB", price: 90, desc: "Portable USB-C drive, useful for transfers / backups.", link: "https://www.amazon.com/dp/B0874XN4D8" },
      { id: "stor-6", name: "SanDisk Extreme Portable SSD 1TB", price: 100, desc: "Rugged and fast for on-the-go work.", link: "https://www.amazon.com/dp/B08GTYFC37" },
    ],
  },
  {
    id: "gpu",
    label: "Graphics Card (GPU)",
    order: 7,
    teaches:
      "The GPU draws the images and videos you see on screen. Gamers and artists should pick a stronger GPU for smoother, faster graphics.",
    options: [
      { id: "gpu-1", name: "MSI GeForce RTX 3050 Gaming X", price: 195, desc: "Entry-level ray tracing; good for 1080p gaming.", link: "https://us-store.msi.com/Graphics-Cards/NVIDIA-GPU/GeForce-RTX-3050-GAMING-X-6G" },
      { id: "gpu-2", name: "XFX Radeon RX 7600 8GB", price: 250, desc: "Solid value AMD option for mid-tier gaming.", link: "https://www.bestbuy.com/product/xfx-speedster-swft210-amd-radeon-rx-7600-core-8gb-gddr6-pci-express-4-0-graphics-card-black/J39HPQ82PV/sku/6597530" },
      { id: "gpu-3", name: "Gigabyte GeForce RTX 5060 Ti Gaming OC", price: 395, desc: "Strong performance bump, 8GB GDDR6.", link: "https://www.newegg.com/gigabyte-gv-n506tgaming-oc-8gd-geforce-rtx-5060-ti-8gb-graphics-card-triple-fans/p/N82E16814932793" },
      { id: "gpu-4", name: "PNY GeForce RTX 5060 OC", price: 300, desc: "Balanced choice; good for mixed builds.", link: "https://www.bhphotovideo.com/c/product/1892221-REG/pny_vcg50608dfxpb1_o_nvidia_geforce_rtx_5060.html" },
      { id: "gpu-5", name: "PNY GeForce RTX 5070 OC", price: 543, desc: "Great 1440p performance, mid-to-high build option.", link: "https://www.bestbuy.com/product/pny-geforce-rtx-5070-12gb-oc-gddr7-pci-express-5-0-graphics-card-with-triple-fan-black/JXF2C4642R/sku/6620352" },
      { id: "gpu-6", name: "Gigabyte GeForce RTX 5070 Gaming OC", price: 610, desc: "Premium cooling and features for serious builds.", link: "https://www.newegg.com/gigabyte-gv-n5070gaming-oc-12gd-geforce-rtx-5070-12gb-graphics-card-triple-fans/p/N82E16814932774" },
      { id: "gpu-7", name: "Gigabyte Radeon RX 9060 XT Gaming OC", price: 270, desc: "AMD option with good price-to-performance.", link: "https://www.newegg.com/gigabyte-gv-r9060xtgaming-oc-8gd-radeon-rx-9060-xt-8gb-graphics-card-triple-fans/p/N82E16814932807" },
      { id: "gpu-8", name: "ASUS TUF Gaming GeForce RTX 5080", price: 1600, desc: "High-end pick for pushing performance boundaries.", link: "https://www.lenovo.com/us/en/p/accessories-and-software/graphics-cards/graphics_cards/78810503" },
    ],
  },
  {
    id: "monitor",
    label: "Monitor",
    order: 8,
    teaches:
      "Your monitor is your screen — what you'll actually see your work or games on. Smaller ones save money; bigger or curved ones look amazing.",
    options: [
      { id: "mon-1", name: "Amazon Basics 27\" Monitor", price: 109, desc: "Basic no-frills monitor.", link: "https://www.amazon.com/Amazon-Basics-Monitor-Compatible-Speakers/dp/B0CP7RZRMD" },
      { id: "mon-2", name: "ASUS TUF Gaming VG249Q3A 23.8\"", price: 110, desc: "IPS panel, 180 Hz — good mix of color & speed.", link: "https://shop.asus.com/us/90lm09b0-b011b0-tuf-gaming-vg249q3a.html" },
      { id: "mon-3", name: "Samsung Odyssey G3 24\"", price: 190, desc: "Gaming features + FreeSync — solid mid-tier pick.", link: "https://www.samsung.com/us/computing/monitors/gaming/24-odyssey-g3-g30d-fhd-180hz-1ms-gaming-monitor-with-ergonomic-stand-ls24dg302enxza/" },
      { id: "mon-4", name: "Acer KG251Q 280 Hz 25.4\"", price: 130, desc: "Very high refresh — great for e-sports / fast action.", link: "https://www.microcenter.com/product/686860/" },
      { id: "mon-5", name: "Samsung 32\" Flat Monitor", price: 150, desc: "Very high quality large monitor.", link: "https://www.amazon.com/SAMSUNG-Business-Borderless-DisplayPort-LS32B304NWNXGO/dp/B0D6CKL4HV" },
      { id: "mon-6", name: "Pixio Pink 24\" Monitor", price: 160, desc: "Fun aesthetic, decent performance.", link: "https://www.amazon.com/Pixio-Refresh-Resolution-Response-Adaptive/dp/B0CW4M59CS" },
      { id: "mon-7", name: "LG 27GQ40W-B 27\"", price: 170, desc: "Larger 27\" screen — good balance of size and performance.", link: "https://www.walmart.com/ip/LG-27-UltraGear-FHD-1ms-165Hz-Gaming-Monitor-with-AMD-FreeSync-Premium-Black-Stabilizer-1920-x-1080-27GQ40W-B/733995108" },
      { id: "mon-8", name: "Samsung 34\" Odyssey G5 Ultra-Wide Curved", price: 260, desc: "Ultra-wide, curved gaming monitor.", link: "https://www.amazon.com/SAMSUNG-34-Inch-Ultra-Wide-FreeSync-LC34G55TWWNXZA/dp/B08MVBYWGQ" },
    ],
  },
  {
    id: "keyboard",
    label: "Keyboard",
    order: 9,
    teaches:
      "The keyboard lets you type and control your PC. Simple ones are fine, but mechanical or RGB keyboards are fun if you like color and feedback.",
    options: [
      { id: "kb-1", name: "Logitech K120", price: 12, desc: "Basic wired keyboard, durable & reliable.", link: "https://www.logitech.com/en-us/shop/p/k120-usb-standard-computer.920-002478" },
      { id: "kb-2", name: "MOFII Computer Keyboard (Wired)", price: 27, desc: "Fun design, wired.", link: "https://www.amazon.com/gp/aw/d/B0CDWTHCTD" },
      { id: "kb-3", name: "Logitech Pebble Keys 2 K380s", price: 40, desc: "Wireless, compact, multi-device pairing.", link: "" },
      { id: "kb-4", name: "YUNZII C68 Wireless Mechanical", price: 72, desc: "Meow.", link: "https://www.amazon.com/YUNZII-C68-Wireless-Mechanical-Ergonomic/dp/B0CJ8Z2FY5" },
      { id: "kb-5", name: "Razer Ornata V3 Gaming Keyboard", price: 58, desc: "Sleek RGB gaming keyboard.", link: "https://www.amazon.com/Razer-Ornata-Gaming-Keyboard-Spill-Resistant/dp/B09X6FKCBD" },
      { id: "kb-6", name: "Womier Retro 75% Gaming Keyboard", price: 71, desc: "Wireless, retro aesthetic.", link: "https://www.amazon.com/dp/B0C9THQ36P" },
      { id: "kb-7", name: "Apple Magic Keyboard", price: 99, desc: "Sleek & wireless; good for lighter typing tasks.", link: "https://www.apple.com/us/xc/product/MXCL3LL/A" },
      { id: "kb-8", name: "Keychron V1 Max 75% RGB", price: 114, desc: "Customizable wired/wireless mechanical keyboard.", link: "https://www.amazon.com/gp/aw/d/B0CR14G15Q" },
    ],
  },
  {
    id: "mouse",
    label: "Mouse",
    order: 10,
    teaches:
      "Your mouse controls movement on the screen. Pick one that feels comfortable — wired is cheaper, wireless gives more freedom.",
    options: [
      { id: "ms-1", name: "8Bitdo N30 2.4GHz Wireless Mouse", price: 25, desc: "Blast from the past (in styling).", link: "https://www.amazon.com/8Bitdo-Wireless-Mouse-Windows-macOS/dp/B07ZH874DQ" },
      { id: "ms-2", name: "Logitech G305 LIGHTSPEED", price: 50, desc: "Lightweight wireless gaming mouse, solid all-around pick.", link: "https://www.logitechg.com/en-us/shop/p/g305-lightspeed-wireless-gaming-mouse.910-005280" },
      { id: "ms-3", name: "SteelSeries Aerox 3 Wireless", price: 78, desc: "Ultra-light 'holey' shell, RGB, good for competitive play.", link: "https://steelseries.com/gaming-mice/aerox-3-2022" },
      { id: "ms-4", name: "Akko Cat Theme Wireless Mouse (Pink)", price: 19, desc: "Meow.", link: "https://www.amazon.com/Akko-Wireless-Receiver-Cordless-Compatible/dp/B0CPJ7MG8J" },
      { id: "ms-5", name: "Razer Basilisk V3", price: 45, desc: "Ergonomic shape, RGB lighting, many programmable buttons.", link: "https://www.razer.com/gaming-mice/razer-basilisk-v3/RZ01-04000100-R3U1" },
      { id: "ms-6", name: "Logitech G502 X Plus Wireless", price: 180, desc: "High-end wireless performance, RGB, premium features.", link: "https://www.logitechg.com/en-us/shop/p/g502-x-plus-wireless-lightforce.910-006169" },
      { id: "ms-7", name: "LOFREE Touch PBT Wireless Mouse", price: 70, desc: "Retro styling with cool features.", link: "https://www.amazon.com/gp/aw/d/B0CT9VX5ZM" },
      { id: "ms-8", name: "Logitech G203 LIGHTSYNC", price: 30, desc: "Budget RGB wired mouse, simple but reliable.", link: "https://www.logitechg.com/en-us/shop/p/g203-lightsync-rgb-gaming-mouse.910-005790" },
    ],
  },
  {
    id: "accessory",
    label: "Accessories",
    order: 11,
    teaches:
      "Accessories add personality and comfort. Headsets help you talk online, drawing tablets are great for artists, and chairs keep you comfy.",
    options: [
      { id: "acc-1", name: "Secretlab TITAN Evo (Chair)", price: 664, desc: "Top-tier gaming/office chair; ergonomic & premium build.", link: "https://secretlab.co/products/titan-evo-2022-series" },
      { id: "acc-2", name: "Insignia Essential PC Gaming Chair", price: 90, desc: "More budget-friendly option for comfort.", link: "https://www.bestbuy.com/product/insignia-essential-pc-gaming-chair-black/J2FPJKSSXK/sku/6513560" },
      { id: "acc-3", name: "Gamer Gear Gaming Office Chair", price: 108, desc: "Footrest, breathable back, mid-range price.", link: "https://www.walmart.com/ip/Gamer-Gear-Gaming-Office-Chair-with-Extendable-Leg-Rest-Black-Fabric-Upholstery/588046255" },
      { id: "acc-4", name: "Razer Iskur V2 (Chair)", price: 400, desc: "Stylish & feature-rich; good for students who want flair.", link: "https://www.razer.com/gaming-chairs/razer-iskur-v2/RZ38-04900300-R3U1" },
      { id: "acc-5", name: "Wacom Intuos Pro Drawing Tablet (M)", price: 330, desc: "Pro pen tablet with pressure sensitivity — for serious digital art.", link: "https://estore.wacom.com/en-us/wacom-intuos-pro-medium-m-ptk670k0a.html" },
      { id: "acc-6", name: "Huion Kamvas Pro 16 Display Tablet", price: 279, desc: "Draw directly on the screen — immersive for many users.", link: "https://store.huion.com/products/kamvas-pro-16" },
      { id: "acc-7", name: "YOWU Cat Ear Headphones CE", price: 100, desc: "Meow.", link: "https://www.amazon.com/YOWU-Headphone-CE-Customizable-Girls-Blue/dp/B0D7Q5TW76" },
      { id: "acc-8", name: "Razer BlackShark V2 X (Headset)", price: 130, desc: "Lightweight esports headset; good mic clarity and value.", link: "https://www.walmart.com/ip/Razer-BlackShark-V2-X-Wired-Esports-Multi-platform-Headset-3-5mm-White/417525169" },
      { id: "acc-9", name: "SteelSeries Arctis Nova 1 (Headset)", price: 45, desc: "Balanced sound profile, good comfort, solid mid-tier pick.", link: "https://www.bestbuy.com/product/steelseries-arctis-nova-1-wired-gaming-headset-for-pc-ps5-and-ps4-black/J3R8HS2H66/sku/6515789" },
    ],
  },
];
