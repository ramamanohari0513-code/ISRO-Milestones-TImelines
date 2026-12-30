/* ==========================================================================
   ISRO Milestones Timeline — Vanilla JavaScript Interaction Layer
   Zero dependencies · Pure static script for index, timeline, quiz, about
   Equal co-credit: CMR School, Kundapally | Powered by Oroindia.com
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Verified ISRO Milestone Archive (1962 – 2025, 20 Milestones)
     ------------------------------------------------------------------------ */
  var MISSIONS = [
    {
      id: "incospar-1962",
      year: 1962,
      date: "Feb 1962",
      title: "INCOSPAR Established",
      era: "Foundations",
      program: "Institutions",
      vehicle: "Institutional Charter",
      site: "Ahmedabad / New Delhi",
      orbit: "Policy & Research",
      mass: "—",
      outcome: "Formed",
      featured: false,
      schematic: "incospar",
      summary: "India formed the Indian National Committee for Space Research under Dr. Vikram Sarabhai to build an indigenous civilian space programme.",
      objective: "Organise atmospheric and space research across India with a focus on weather, communication, and education rather than military competition.",
      significance: "Laid the institutional foundation that became ISRO in 1969 and led to the creation of the Thumba Equatorial Rocket Launching Station."
    },
    {
      id: "nike-apache-1963",
      year: 1963,
      date: "21 Nov 1963",
      title: "First Sounding Rocket Launch",
      era: "Foundations",
      program: "Institutions",
      vehicle: "Nike-Apache",
      site: "TERLS, Thumba",
      orbit: "Sub-orbital (207 km)",
      mass: "30 kg sodium payload",
      outcome: "Success",
      featured: false,
      schematic: "sounding",
      summary: "India launched its first sounding rocket from Thumba near the geomagnetic equator to study upper-atmosphere winds.",
      objective: "Release a sodium-vapour trail in the upper atmosphere to observe wind velocities and equatorial electrojet behaviour.",
      significance: "Marked the operational birth of Indian rocketry, with rocket stages famously transported by bicycle and assembled inside St. Mary Magdalene Church."
    },
    {
      id: "isro-1969",
      year: 1969,
      date: "15 Aug 1969",
      title: "ISRO Founded",
      era: "Foundations",
      program: "Institutions",
      vehicle: "Department Charter",
      site: "Bengaluru HQ",
      orbit: "National Agency",
      mass: "—",
      outcome: "Established",
      featured: false,
      schematic: "agency",
      summary: "The Indian Space Research Organisation superseded INCOSPAR to harness space technology for national development.",
      objective: "Unify satellite design, launch vehicle engineering, and Earth applications under a single dedicated space agency.",
      significance: "Enabled rapid progression from sounding rockets to domestic satellites and independent orbital launch capabilities."
    },
    {
      id: "aryabhata-1975",
      year: 1975,
      date: "19 Apr 1975",
      title: "Aryabhata",
      era: "Foundations",
      program: "Satellites",
      vehicle: "Kosmos-3M (USSR)",
      site: "Kapustin Yar",
      orbit: "563 × 619 km LEO",
      mass: "360 kg",
      outcome: "First Indian Satellite",
      featured: true,
      schematic: "aryabhata",
      summary: "India's first domestically designed and built satellite entered Earth orbit, carrying X-ray astronomy, aeronomy, and solar physics payloads.",
      objective: "Prove end-to-end satellite fabrication, thermal control, telemetry tracking, and orbital command operations by Indian engineers.",
      significance: "Named after the 5th-century mathematician-astronomer, Aryabhata inaugurated India's orbital era and established mission-control discipline."
    },
    {
      id: "bhaskara-1979",
      year: 1979,
      date: "07 Jun 1979",
      title: "Bhaskara-I",
      era: "Foundations",
      program: "Satellites",
      vehicle: "Kosmos-3M (USSR)",
      site: "Kapustin Yar",
      orbit: "512 × 557 km LEO",
      mass: "442 kg",
      outcome: "Success",
      featured: false,
      schematic: "satellite",
      summary: "India's first experimental Earth observation satellite mapped hydrology, forestry, and ocean surfaces using TV cameras and microwave radiometers.",
      objective: "Validate remote-sensing imagery and passive microwave radiometry for tracking snow melt, forest cover, and sea-surface temperature.",
      significance: "Provided the crucial operational blueprint for the globally recognised Indian Remote Sensing (IRS) satellite series."
    },
    {
      id: "slv3-rohini-1980",
      year: 1980,
      date: "18 Jul 1980",
      title: "SLV-3 E2 & Rohini RS-1",
      era: "Orbital Reach",
      program: "Launch Vehicles",
      vehicle: "SLV-3 E2",
      site: "Sriharikota (SHAR)",
      orbit: "305 × 919 km LEO",
      mass: "35 kg payload",
      outcome: "First Indigenous Orbit",
      featured: true,
      schematic: "slv3",
      summary: "Under project director Dr. A. P. J. Abdul Kalam, India's four-stage solid rocket placed Rohini RS-1 into Earth orbit from Sriharikota.",
      objective: "Demonstrate indigenous solid propulsion, multi-stage separation, inertial guidance, and closed-loop orbital insertion.",
      significance: "Made India the sixth nation capable of launching its own satellite aboard its own domestically developed rocket."
    },
    {
      id: "insat1b-1983",
      year: 1983,
      date: "30 Aug 1983",
      title: "INSAT-1B",
      era: "Orbital Reach",
      program: "Satellites",
      vehicle: "Space Shuttle STS-8",
      site: "Kennedy Space Center",
      orbit: "Geostationary (74° E)",
      mass: "1,152 kg",
      outcome: "7+ Years Service",
      featured: false,
      schematic: "insat",
      summary: "Combined telecommunications, television broadcasting, and meteorological imaging from a single geostationary spacecraft.",
      objective: "Provide continuous cyclone imagery, long-distance telephony, and nationwide educational TV distribution across rural India.",
      significance: "Transformed Indian broadcasting and weather forecasting, setting the architecture for the multi-purpose INSAT fleet."
    },
    {
      id: "irs1a-1988",
      year: 1988,
      date: "17 Mar 1988",
      title: "IRS-1A",
      era: "Orbital Reach",
      program: "Satellites",
      vehicle: "Vostok-2M",
      site: "Baikonur Cosmodrome",
      orbit: "904 km Polar SSO",
      mass: "975 kg",
      outcome: "Success",
      featured: false,
      schematic: "irs",
      summary: "Launched India's first operational indigenous remote-sensing satellite for agriculture, groundwater, and urban planning.",
      objective: "Capture calibrated multi-spectral optical imagery over the Indian landmass on a predictable 22-day repeat cycle.",
      significance: "Positioned India among global leaders in civilian Earth observation for resource management and disaster mapping."
    },
    {
      id: "pslv-d2-1994",
      year: 1994,
      date: "15 Oct 1994",
      title: "PSLV-D2 Operational Success",
      era: "Orbital Reach",
      program: "Launch Vehicles",
      vehicle: "PSLV-D2",
      site: "Sriharikota (SHAR)",
      orbit: "825 km Polar SSO",
      mass: "804 kg (IRS-P2)",
      outcome: "Workhorse Proven",
      featured: true,
      schematic: "pslv",
      summary: "The Polar Satellite Launch Vehicle achieved its first fully successful orbital flight, deploying IRS-P2 with high precision.",
      objective: "Qualify the four-stage alternating solid–liquid propulsion architecture and Vikas liquid core stage for polar payloads.",
      significance: "Created ISRO's most dependable launcher, later carrying Chandrayaan-1, Mangalyaan, Aditya-L1, and hundreds of customer satellites."
    },
    {
      id: "gslv-d1-2001",
      year: 2001,
      date: "18 Apr 2001",
      title: "GSLV-D1 First Flight",
      era: "Orbital Reach",
      program: "Launch Vehicles",
      vehicle: "GSLV-D1",
      site: "Sriharikota (SHAR)",
      orbit: "Geosynchronous Transfer",
      mass: "1,540 kg (GSAT-1)",
      outcome: "Development Flight",
      featured: false,
      schematic: "gslv",
      summary: "Marked India's entry into heavy-lift geostationary transfer launches using a three-stage vehicle with a cryogenic upper stage.",
      objective: "Test high-thrust strap-on liquid boosters, large payload fairing separation, and cryogenic propulsion during ascent.",
      significance: "Initiated ISRO's heavy communication satellite launcher family, eventually reducing reliance on foreign launch services."
    },
    {
      id: "chandrayaan1-2008",
      year: 2008,
      date: "22 Oct 2008",
      title: "Chandrayaan-1",
      era: "Lunar & Mars",
      program: "Deep Space",
      vehicle: "PSLV-C11 (XL)",
      site: "SDSC SHAR",
      orbit: "100 km Lunar Polar",
      mass: "1,380 kg launch",
      outcome: "Water Confirmed",
      featured: true,
      schematic: "lunarorbiter",
      summary: "India's first lunar probe mapped the Moon in high resolution and delivered the Moon Impact Probe to the south polar region.",
      objective: "Conduct mineralogical, chemical, and topographic surveys of the entire lunar surface using 11 Indian and international instruments.",
      significance: "Co-discovered hydroxyl and water-ice signatures on the Moon, fundamentally reshaping global lunar exploration priorities."
    },
    {
      id: "mangalyaan-2013",
      year: 2013,
      date: "05 Nov 2013",
      title: "Mars Orbiter Mission",
      era: "Lunar & Mars",
      program: "Deep Space",
      vehicle: "PSLV-C25",
      site: "SDSC SHAR",
      orbit: "Martian Elliptical",
      mass: "1,337 kg launch",
      outcome: "Inserted 24 Sep 2014",
      featured: true,
      image: "src/assets/images/isro_mangalyaan_mars_1798527562434.jpg",
      imageAlt: "Gold-foiled Mars orbiter with parabolic antenna and solar array above Mars",
      summary: "Commonly known as Mangalyaan, MOM achieved Martian orbit insertion on India's first attempt with an exceptionally lean mission budget.",
      objective: "Demonstrate interplanetary navigation, deep-space communication, and autonomy while studying Mars' surface and thin atmosphere.",
      significance: "Made India the first Asian nation to reach Martian orbit and the first agency globally to succeed on its maiden interplanetary attempt."
    },
    {
      id: "gslv-d5-cryo-2014",
      year: 2014,
      date: "05 Jan 2014",
      title: "Indigenous Cryogenic Stage",
      era: "Orbital Reach",
      program: "Launch Vehicles",
      vehicle: "GSLV-D5 (CUS)",
      site: "SDSC SHAR",
      orbit: "GTO (GSAT-14)",
      mass: "1,982 kg payload",
      outcome: "Success",
      featured: false,
      schematic: "cryo",
      summary: "GSLV-D5 flew India's first successful indigenously engineered liquid-hydrogen and liquid-oxygen cryogenic upper stage.",
      objective: "Validate sub-zero propellant turbopumps, regenerative cooling, and precise upper-stage ignition under microgravity.",
      significance: "Mastered one of aerospace's hardest propulsion technologies, directly enabling the heavier LVM3 lunar launch vehicle."
    },
    {
      id: "navic-2016",
      year: 2016,
      date: "28 Apr 2016",
      title: "NavIC Constellation Complete",
      era: "Orbital Reach",
      program: "Satellites",
      vehicle: "PSLV-C33 (IRNSS-1G)",
      site: "SDSC SHAR",
      orbit: "GEO & GSO (7 Sats)",
      mass: "1,425 kg (1G)",
      outcome: "Operational",
      featured: false,
      schematic: "navic",
      summary: "Launching the seventh satellite IRNSS-1G completed India's independent regional positioning network covering 1,500 km beyond its borders.",
      objective: "Provide accurate civilian timing and navigation signals independently for maritime, aviation, transport, and disaster response.",
      significance: "Reduced strategic dependence on foreign satellite navigation systems with dual-frequency regional precision."
    },
    {
      id: "pslv-c37-2017",
      year: 2017,
      date: "15 Feb 2017",
      title: "PSLV-C37: 104 Satellites",
      era: "Lunar & Mars",
      program: "Launch Vehicles",
      vehicle: "PSLV-C37 (XL)",
      site: "SDSC SHAR",
      orbit: "505 km Polar SSO",
      mass: "1,378 kg total",
      outcome: "Single-Launch Record",
      featured: true,
      image: "src/assets/images/isro_hero_launch_1798527560318.jpg",
      imageAlt: "Orbital rocket plume rising through coastal fog at Sriharikota launchpad",
      summary: "Deployed Cartosat-2D, two Indian nanosatellites, and 101 international cubesats in carefully choreographed sequence during one flight.",
      objective: "Demonstrate collision-free high-density payload ejection timing using sequential attitude manoeuvres.",
      significance: "Set a world record at the time for the largest number of satellites launched aboard a single rocket mission."
    },
    {
      id: "chandrayaan2-2019",
      year: 2019,
      date: "22 Jul 2019",
      title: "Chandrayaan-2 Orbiter",
      era: "Lunar & Mars",
      program: "Deep Space",
      vehicle: "GSLV Mk III-M1",
      site: "SDSC SHAR",
      orbit: "100 km Lunar Polar",
      mass: "3,850 kg launch",
      outcome: "Orbiter Active",
      featured: false,
      schematic: "lunarorbiter",
      summary: "Although the Vikram lander lost contact during final descent, the Chandrayaan-2 orbiter delivered the sharpest lunar maps ever captured.",
      objective: "Deploy an advanced eight-instrument lunar orbiter and attempt a south-polar soft landing with rover operations.",
      significance: "Its high-resolution orbiter data directly enabled precise hazard-free landing-site selection for Chandrayaan-3."
    },
    {
      id: "chandrayaan3-2023",
      year: 2023,
      date: "23 Aug 2023",
      title: "Chandrayaan-3",
      era: "Lunar & Mars",
      program: "Deep Space",
      vehicle: "LVM3-M4",
      site: "SDSC SHAR",
      orbit: "Lunar South Pole (69.37° S)",
      mass: "3,900 kg launch",
      outcome: "Soft Landing Success",
      featured: true,
      image: "src/assets/images/isro_chandrayaan_lunar_1798527560877.jpg",
      imageAlt: "Gold thermal-foiled lunar lander resting on cratered south polar surface",
      summary: "The Vikram lander softly touched down near the lunar south pole at Shiv Shakti Point and deployed the six-wheeled Pragyan rover.",
      objective: "Demonstrate safe soft landing, autonomous hazard avoidance, surface roving, and in-situ elemental analysis near 69° S.",
      significance: "Made India the fourth nation to soft-land on the Moon and the first to land near the scientifically vital lunar south pole."
    },
    {
      id: "aditya-l1-2023",
      year: 2023,
      date: "02 Sep 2023",
      title: "Aditya-L1 Solar Observatory",
      era: "Lunar & Mars",
      program: "Deep Space",
      vehicle: "PSLV-C57 (XL)",
      site: "SDSC SHAR",
      orbit: "Sun–Earth L1 Halo",
      mass: "1,480 kg launch",
      outcome: "Stationed 06 Jan 2024",
      featured: true,
      image: "src/assets/images/isro_aditya_solar_1798527563024.jpg",
      imageAlt: "Metallic solar observatory spacecraft silhouetted softly against a golden solar corona",
      summary: "India's first dedicated solar observatory entered a halo orbit 1.5 million kilometres from Earth for continuous Sun observation.",
      objective: "Monitor the solar photosphere, chromosphere, corona, and coronal mass ejections without eclipses or atmospheric blockage.",
      significance: "Provides crucial space-weather early warning data protecting power grids, aviation, and orbital satellite fleets."
    },
    {
      id: "rlv-xposat-2024",
      year: 2024,
      date: "01 Jan & 23 Jun 2024",
      title: "XPoSat & Pushpak RLV-LEX",
      era: "Next Horizon",
      program: "Docking & RLV",
      vehicle: "PSLV-C58 / Chinook Drop",
      site: "SDSC SHAR / Chitradurga",
      orbit: "650 km LEO / Runway",
      mass: "469 kg (XPoSat)",
      outcome: "Success",
      featured: false,
      schematic: "rlv",
      summary: "Opened 2024 with India's dedicated X-ray polarimetry satellite and completed three autonomous runway landings of the winged Pushpak vehicle.",
      objective: "Measure polarisation of extreme cosmic X-ray sources while maturing reusable winged descent and cross-range landing guidance.",
      significance: "Advanced both high-energy astrophysics and low-cost reusable orbital transport architecture in the same calendar year."
    },
    {
      id: "spadex-2025",
      year: 2025,
      date: "16 Jan 2025",
      title: "SpaDeX Orbital Docking",
      era: "Next Horizon",
      program: "Docking & RLV",
      vehicle: "PSLV-C60",
      site: "SDSC SHAR",
      orbit: "475 km Circular LEO",
      mass: "2 × 220 kg spacecraft",
      outcome: "Docking & Power Transfer",
      featured: true,
      image: "src/assets/images/isro_spadex_docking_1798527561456.jpg",
      imageAlt: "Two angular white-and-gold satellites aligned nose-to-nose during docking above Earth",
      summary: "Following launch on 30 December 2024, SDX01 Chaser and SDX02 Target performed autonomous rendezvous, docking, electrical transfer, and undocking.",
      objective: "Validate precision laser rangefinding, docking mechanisms, and inter-satellite electrical control needed for complex orbital assemblies.",
      significance: "Made India the fourth nation after the USA, Russia, and China to achieve autonomous orbital docking — vital for future stations and sample return."
    }
  ];

  /* ------------------------------------------------------------------------
     2. Crisp Inline SVG Schematics (for milestones without hero photography)
     ------------------------------------------------------------------------ */
  function buildSchematicSVG(kind, year) {
    var grid =
      '<defs><pattern id="sg-' + year + '" width="24" height="24" patternUnits="userSpaceOnUse">' +
      '<path d="M24 0L0 0 0 24" fill="none" stroke="#1b293d" stroke-width="1"/></pattern></defs>' +
      '<rect width="360" height="225" fill="#0b131f"/>' +
      '<rect width="360" height="225" fill="url(#sg-' + year + ')"/>';

    var graphic = "";
    switch (kind) {
      case "incospar":
        graphic =
          '<circle cx="180" cy="112" r="64" fill="none" stroke="#324661" stroke-width="1.5" stroke-dasharray="4 4"/>' +
          '<circle cx="180" cy="112" r="40" fill="#132236" stroke="#5a9ad4" stroke-width="1.8"/>' +
          '<line x1="90" y1="112" x2="270" y2="112" stroke="#5a9ad4" stroke-width="1"/>' +
          '<line x1="180" y1="36" x2="180" y2="188" stroke="#5a9ad4" stroke-width="1"/>' +
          '<circle cx="222" cy="70" r="5" fill="#eb7a35"/>';
        break;
      case "sounding":
        graphic =
          '<line x1="56" y1="182" x2="304" y2="182" stroke="#324661" stroke-width="1.5"/>' +
          '<path d="M126 182 Q165 44 268 78" fill="none" stroke="#eb7a35" stroke-width="2" stroke-dasharray="5 5"/>' +
          '<g transform="translate(152 108) rotate(-52)">' +
          '<rect x="-6" y="-28" width="12" height="52" fill="#edf2f7" rx="1"/>' +
          '<polygon points="0,-42 -6,-28 6,-28" fill="#eb7a35"/>' +
          '<polygon points="-6,14 -14,26 -6,24" fill="#5a9ad4"/>' +
          '<polygon points="6,14 14,26 6,24" fill="#5a9ad4"/>' +
          '</g>';
        break;
      case "agency":
        graphic =
          '<ellipse cx="180" cy="112" rx="92" ry="34" transform="rotate(-18 180 112)" fill="none" stroke="#5a9ad4" stroke-width="1.6"/>' +
          '<ellipse cx="180" cy="112" rx="92" ry="34" transform="rotate(18 180 112)" fill="none" stroke="#324661" stroke-width="1.4"/>' +
          '<polygon points="180,62 192,102 180,148 168,102" fill="#eb7a35" fill-opacity="0.9"/>' +
          '<circle cx="180" cy="108" r="10" fill="#0b131f" stroke="#edf2f7" stroke-width="1.5"/>';
        break;
      case "aryabhata":
        graphic =
          '<polygon points="180,58 228,84 228,140 180,166 132,140 132,84" fill="#17283f" stroke="#5a9ad4" stroke-width="2"/>' +
          '<polygon points="180,58 228,84 180,112 132,84" fill="#213a5a" stroke="#5a9ad4" stroke-width="1.2"/>' +
          '<line x1="180" y1="112" x2="180" y2="166" stroke="#5a9ad4" stroke-width="1.2"/>' +
          '<line x1="132" y1="84" x2="228" y2="140" stroke="#324661" stroke-width="1"/>' +
          '<line x1="228" y1="84" x2="132" y2="140" stroke="#324661" stroke-width="1"/>' +
          '<circle cx="180" cy="112" r="7" fill="#eb7a35"/>';
        break;
      case "slv3":
        graphic =
          '<line x1="70" y1="184" x2="290" y2="184" stroke="#324661" stroke-width="1.5"/>' +
          '<g transform="translate(180 112)">' +
          '<rect x="-7" y="-56" width="14" height="114" fill="#edf2f7"/>' +
          '<rect x="-7" y="-12" width="14" height="16" fill="#eb7a35"/>' +
          '<rect x="-7" y="28" width="14" height="12" fill="#eb7a35"/>' +
          '<polygon points="0,-78 -7,-56 7,-56" fill="#eb7a35"/>' +
          '<polygon points="-7,44 -19,60 -7,58" fill="#5a9ad4"/>' +
          '<polygon points="7,44 19,60 7,58" fill="#5a9ad4"/>' +
          '</g>' +
          '<line x1="120" y1="48" x2="150" y2="48" stroke="#5a9ad4" stroke-width="1"/>' +
          '<line x1="210" y1="108" x2="246" y2="108" stroke="#5a9ad4" stroke-width="1"/>';
        break;
      case "pslv":
      case "gslv":
      case "cryo":
        var strapH = kind === "pslv" ? 38 : 54;
        var coreColor = kind === "cryo" ? "#5a9ad4" : "#eb7a35";
        graphic =
          '<line x1="76" y1="188" x2="284" y2="188" stroke="#324661" stroke-width="1.5"/>' +
          '<g transform="translate(180 114)">' +
          '<rect x="-10" y="-52" width="20" height="118" fill="#edf2f7"/>' +
          '<rect x="-10" y="-26" width="20" height="22" fill="' + coreColor + '"/>' +
          '<rect x="-10" y="22" width="20" height="14" fill="#1e3148"/>' +
          '<rect x="-22" y="' + (66 - strapH) + '" width="10" height="' + strapH + '" fill="#a6b7cb"/>' +
          '<rect x="12" y="' + (66 - strapH) + '" width="10" height="' + strapH + '" fill="#a6b7cb"/>' +
          '<polygon points="0,-78 -11,-52 11,-52" fill="#eb7a35"/>' +
          '<path d="M-8 66 L-12 74 L12 74 L8 66 Z" fill="#5a9ad4"/>' +
          '</g>';
        break;
      case "navic":
        graphic =
          '<circle cx="180" cy="112" r="24" fill="#193454" stroke="#5a9ad4" stroke-width="1.8"/>' +
          '<ellipse cx="180" cy="112" rx="92" ry="42" fill="none" stroke="#324661" stroke-width="1.5"/>' +
          '<ellipse cx="180" cy="112" rx="74" ry="62" transform="rotate(28 180 112)" fill="none" stroke="#5a9ad4" stroke-width="1.2" stroke-dasharray="4 4"/>' +
          '<circle cx="102" cy="96" r="4.5" fill="#eb7a35"/>' +
          '<circle cx="148" cy="73" r="4.5" fill="#eb7a35"/>' +
          '<circle cx="182" cy="70" r="4.5" fill="#eb7a35"/>' +
          '<circle cx="218" cy="76" r="4.5" fill="#eb7a35"/>' +
          '<circle cx="256" cy="96" r="4.5" fill="#eb7a35"/>' +
          '<circle cx="142" cy="151" r="4.5" fill="#eb7a35"/>' +
          '<circle cx="226" cy="148" r="4.5" fill="#eb7a35"/>';
        break;
      case "lunarorbiter":
        graphic =
          '<circle cx="180" cy="118" r="44" fill="#1f2836" stroke="#8498b0" stroke-width="1.5"/>' +
          '<circle cx="164" cy="106" r="8" fill="#141c28" stroke="#324661" stroke-width="1"/>' +
          '<circle cx="198" cy="128" r="11" fill="#141c28" stroke="#324661" stroke-width="1"/>' +
          '<ellipse cx="180" cy="118" rx="96" ry="30" transform="rotate(-14 180 118)" fill="none" stroke="#5a9ad4" stroke-width="1.6"/>' +
          '<circle cx="272" cy="96" r="6" fill="#eb7a35"/>' +
          '<path d="M266 96 L252 96" stroke="#edf2f7" stroke-width="1.5"/>';
        break;
      case "rlv":
        graphic =
          '<line x1="48" y1="176" x2="312" y2="176" stroke="#324661" stroke-width="1.5"/>' +
          '<path d="M72 68 Q186 82 268 172" fill="none" stroke="#5a9ad4" stroke-width="1.5" stroke-dasharray="5 5"/>' +
          '<g transform="translate(178 112) rotate(-18)">' +
          '<polygon points="48,0 -28,-14 -38,0 -28,14" fill="#edf2f7"/>' +
          '<polygon points="-4,-10 -34,-34 -18,-10" fill="#5a9ad4"/>' +
          '<polygon points="-4,10 -34,34 -18,10" fill="#5a9ad4"/>' +
          '<polygon points="48,0 24,-5 24,5" fill="#eb7a35"/>' +
          '</g>';
        break;
      default:
        /* insat, irs, satellite */
        graphic =
          '<rect x="158" y="88" width="44" height="48" fill="#1c2f47" stroke="#5a9ad4" stroke-width="1.8" rx="2"/>' +
          '<rect x="76" y="96" width="70" height="32" fill="#132236" stroke="#324661" stroke-width="1.5"/>' +
          '<rect x="214" y="96" width="70" height="32" fill="#132236" stroke="#324661" stroke-width="1.5"/>' +
          '<line x1="146" y1="112" x2="158" y2="112" stroke="#edf2f7" stroke-width="2"/>' +
          '<line x1="202" y1="112" x2="214" y2="112" stroke="#edf2f7" stroke-width="2"/>' +
          '<line x1="111" y1="96" x2="111" y2="128" stroke="#263b57" stroke-width="1"/>' +
          '<line x1="249" y1="96" x2="249" y2="128" stroke="#263b57" stroke-width="1"/>' +
          '<circle cx="180" cy="112" r="8" fill="#eb7a35"/>' +
          '<path d="M168 152 Q180 140 192 152" fill="none" stroke="#5a9ad4" stroke-width="1.5"/>';
        break;
    }

    return (
      '<svg class="mission-schematic" viewBox="0 0 360 225" role="img" aria-label="Technical schematic for ' +
      kind +
      ' mission in ' +
      year +
      '">' +
      grid +
      graphic +
      '<text x="16" y="208" fill="#8498b0" font-family="monospace" font-size="10">SCHEMATIC · ' +
      year +
      "</text></svg>"
    );
  }

  /* ------------------------------------------------------------------------
     3. Quiz Question Bank (10 verified ISRO milestones questions)
     ------------------------------------------------------------------------ */
  var QUIZ_BANK = [
    {
      category: "foundations",
      question: "Which committee formed in February 1962 preceded the establishment of ISRO?",
      options: ["INCOSPAR", "DOS-Board", "ISTRAC", "INSPACe"],
      answer: 0,
      explanation: "The Indian National Committee for Space Research (INCOSPAR) was formed in 1962 under Dr. Vikram Sarabhai and later became ISRO in August 1969."
    },
    {
      category: "foundations",
      question: "From which coastal site was India's first sounding rocket (Nike-Apache) launched on 21 November 1963?",
      options: ["Sriharikota", "Thumba (TERLS)", "Chitradurga", "Wheeler Island"],
      answer: 1,
      explanation: "TERLS at Thumba in Kerala was chosen because it sits close to Earth's geomagnetic equator."
    },
    {
      category: "foundations",
      question: "What was the name of India's first domestically built satellite launched in April 1975?",
      options: ["Bhaskara-I", "Rohini RS-1", "Aryabhata", "INSAT-1A"],
      answer: 2,
      explanation: "Aryabhata (360 kg) entered orbit on 19 April 1975 aboard a Kosmos-3M rocket."
    },
    {
      category: "foundations",
      question: "Which vehicle gave India its first indigenous orbital launch in July 1980?",
      options: ["PSLV-D1", "SLV-3 E2", "ASLV-D3", "GSLV-D1"],
      answer: 1,
      explanation: "SLV-3 E2 placed the 35 kg Rohini RS-1 satellite into low Earth orbit from Sriharikota on 18 July 1980."
    },
    {
      category: "foundations",
      question: "Which 2014 mission first proved ISRO's indigenously built cryogenic upper stage?",
      options: ["GSLV-D5", "PSLV-C25", "GSLV-D1", "LVM3-M4"],
      answer: 0,
      explanation: "On 5 January 2014, GSLV-D5 flew the domestic Cryogenic Upper Stage (CUS) to inject GSAT-14 into GTO."
    },
    {
      category: "foundations",
      question: "How many satellites did PSLV-C37 deploy during a single record-setting mission in February 2017?",
      options: ["64 satellites", "82 satellites", "104 satellites", "118 satellites"],
      answer: 2,
      explanation: "PSLV-C37 lofted Cartosat-2D, two Indian nanosatellites, and 101 international cubesats into a 505 km polar sun-synchronous orbit."
    },
    {
      category: "deepspace",
      question: "What major discovery did Chandrayaan-1 contribute to global lunar science in 2008–2009?",
      options: ["Active lunar volcanism", "Water and hydroxyl signatures", "Liquid subsurface oceans", "Dense nitrogen atmosphere"],
      answer: 1,
      explanation: "Instruments aboard Chandrayaan-1 helped confirm hydroxyl and water-ice signatures on the lunar surface."
    },
    {
      category: "deepspace",
      question: "Which launch vehicle carried India's Mars Orbiter Mission (Mangalyaan) toward Mars in November 2013?",
      options: ["GSLV Mk III", "PSLV-C25", "SLV-3", "SSLV-D2"],
      answer: 1,
      explanation: "ISRO used the reliable PSLV-C25 (XL) to place Mangalyaan into an elliptical Earth orbit for multiple apogee-raising burns."
    },
    {
      category: "deepspace",
      question: "Where is India's Aditya-L1 solar observatory stationed for uninterrupted solar observation?",
      options: ["Geostationary orbit", "Lunar south pole", "Sun–Earth L1 halo orbit", "Martian polar orbit"],
      answer: 2,
      explanation: "Aditya-L1 arrived in a halo orbit around the Sun–Earth L1 Lagrange point (~1.5 million km from Earth) on 6 January 2024."
    },
    {
      category: "deepspace",
      question: "What milestone did the SpaDeX mission (SDX01 & SDX02) achieve in January 2025?",
      options: ["Crewed lunar flyby", "Autonomous orbital docking", "Sample return from Venus", "First solar sail launch"],
      answer: 1,
      explanation: "On 16 January 2025, SpaDeX successfully completed autonomous docking in low Earth orbit, making India the fourth nation to do so."
    }
  ];

  /* ------------------------------------------------------------------------
     4. Shared Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.querySelector(".menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("is-open"));
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Home Page — Orbital Regime Diagram Switcher
     ------------------------------------------------------------------------ */
  function initOrbitalSwitcher() {
    var svg = document.getElementById("orbital-svg");
    if (!svg) return;

    var profiles = {
      leo: {
        kicker: "Regime 01 / 400 – 900 km",
        title: "Sun-Synchronous & Low Earth Orbit",
        text: "The backbone of Indian Earth observation and multi-satellite rideshares. PSLV places remote-sensing satellites into polar sun-synchronous orbits so every pass crosses terrain under consistent daylight, while SpaDeX proved autonomous docking at 475 km.",
        vehicle: "PSLV / SSLV",
        missions: "IRS-1A, PSLV-C37, SpaDeX",
        activeArc: "arc-leo",
        craft: [170, 150],
        targetStroke: "#8498b0",
        moonStroke: "#8498b0"
      },
      geo: {
        kicker: "Regime 02 / 35,786 km",
        title: "Geostationary & Regional Navigation",
        text: "Communication spacecraft (INSAT/GSAT) stay locked above the equator to relay broadcasts and cyclone imagery continuously. Seven NavIC satellites in combined GEO and GSO orbits deliver regional positioning accuracy across India.",
        vehicle: "GSLV / LVM3 / PSLV",
        missions: "INSAT-1B, GSLV-D5, NavIC",
        activeArc: "arc-geo",
        craft: [222, 150],
        targetStroke: "#8498b0",
        moonStroke: "#8498b0"
      },
      lunar: {
        kicker: "Regime 03 / ~384,400 km",
        title: "Trans-Lunar Injection & South Pole",
        text: "Rather than direct high-thrust transfers, ISRO performs stepped Earth-orbit raising burns before entering a trans-lunar trajectory, then lowers into a polar lunar orbit for precision descent as achieved by Chandrayaan-3.",
        vehicle: "PSLV-XL / LVM3",
        missions: "Chandrayaan-1, 2 & 3",
        activeArc: "arc-lunar",
        craft: [416, 136],
        targetStroke: "#8498b0",
        moonStroke: "#eb7a35"
      },
      deep: {
        kicker: "Regime 04 / 1.5M km – 225M km",
        title: "Sun–Earth L1 & Interplanetary Mars",
        text: "Aditya-L1 holds station inside a halo orbit around the gravitationally balanced Sun–Earth L1 point. Mangalyaan used efficient Oberth-effect Earth departure burns to reach Martian orbit on India's first interplanetary attempt.",
        vehicle: "PSLV-XL",
        missions: "Mangalyaan, Aditya-L1",
        activeArc: "arc-deep",
        craft: [542, 150],
        targetStroke: "#eb7a35",
        moonStroke: "#8498b0"
      }
    };

    var buttons = document.querySelectorAll("[data-orbit]");
    var kickerEl = document.getElementById("orbit-kicker");
    var titleEl = document.getElementById("orbit-title");
    var textEl = document.getElementById("orbit-text");
    var vehicleEl = document.getElementById("orbit-vehicle");
    var missionsEl = document.getElementById("orbit-missions");
    var craft = document.getElementById("active-craft");
    var moonNode = document.getElementById("node-moon");
    var targetNode = document.getElementById("node-target");
    var arcIds = ["arc-leo", "arc-geo", "arc-lunar", "arc-deep"];

    function selectOrbit(key) {
      var data = profiles[key];
      if (!data) return;

      buttons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-orbit") === key));
      });

      arcIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var active = id === data.activeArc;
        el.setAttribute("stroke", active ? "#eb7a35" : "#324661");
        el.setAttribute("stroke-width", active ? "2.6" : "1.5");
      });

      if (craft) {
        craft.setAttribute("cx", String(data.craft[0]));
        craft.setAttribute("cy", String(data.craft[1]));
      }
      if (moonNode) moonNode.setAttribute("stroke", data.moonStroke);
      if (targetNode) targetNode.setAttribute("stroke", data.targetStroke);

      if (kickerEl) kickerEl.textContent = data.kicker;
      if (titleEl) titleEl.textContent = data.title;
      if (textEl) textEl.textContent = data.text;
      if (vehicleEl) vehicleEl.textContent = data.vehicle;
      if (missionsEl) missionsEl.textContent = data.missions;
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectOrbit(btn.getAttribute("data-orbit"));
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Timeline Page — Horizontal Scroll Reveals, Filters & Mission Modal
     ------------------------------------------------------------------------ */
  function initTimelinePage() {
    var viewport = document.getElementById("timeline-viewport");
    var track = document.getElementById("timeline-track");
    if (!viewport || !track) return;

    var scrubber = document.getElementById("timeline-scrubber");
    var countEl = document.getElementById("track-count");
    var prevBtn = document.getElementById("scroll-prev");
    var nextBtn = document.getElementById("scroll-next");
    var navBar = document.getElementById("timeline-nav-bar");
    var programSelect = document.getElementById("program-filter");
    var eraButtons = document.querySelectorAll("[data-era]");
    var viewButtons = document.querySelectorAll("[data-view]");
    var jumpButtons = document.querySelectorAll("[data-jump-year]");

    /* Modal references */
    var modal = document.getElementById("mission-modal");
    var modalClose = document.getElementById("modal-close");
    var modalPrev = document.getElementById("modal-prev");
    var modalNext = document.getElementById("modal-next");
    var modalMeta = document.getElementById("modal-meta");
    var modalTitle = document.getElementById("modal-title");
    var modalMedia = document.getElementById("modal-media");
    var modalLead = document.getElementById("modal-lead");
    var modalSpecs = document.getElementById("modal-specs");
    var modalObjective = document.getElementById("modal-objective");
    var modalSignificance = document.getElementById("modal-significance");
    var modalPosition = document.getElementById("modal-position");

    var state = {
      era: "All",
      program: "All",
      view: "track",
      filtered: MISSIONS.slice(),
      activeMissionIndex: -1
    };

    var lastTrigger = null;
    var revealObserver = null;

    /* Honour ?era=... query link from index.html */
    try {
      var params = new URLSearchParams(window.location.search);
      var eraParam = params.get("era");
      var validEras = ["All", "Foundations", "Orbital Reach", "Lunar & Mars", "Next Horizon"];
      if (eraParam && validEras.indexOf(eraParam) !== -1) {
        state.era = eraParam;
      }
    } catch (_err) {
      /* Ignore URL parsing issues on older browsers */
    }

    function syncEraButtons() {
      eraButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-era") === state.era));
      });
    }

    function escapeHTML(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function buildMediaHTML(mission) {
      if (mission.image) {
        return (
          '<img src="' +
          escapeHTML(mission.image) +
          '" alt="' +
          escapeHTML(mission.imageAlt || mission.title) +
          '" referrerpolicy="no-referrer" />'
        );
      }
      return buildSchematicSVG(mission.schematic || "satellite", mission.year);
    }

    function setupRevealObserver() {
      if (revealObserver) {
        revealObserver.disconnect();
        revealObserver = null;
      }

      var cards = track.querySelectorAll(".mission-card");
      if (state.view === "grid" || !("IntersectionObserver" in window)) {
        document.documentElement.classList.remove("js-reveal-ready");
        cards.forEach(function (card) {
          card.classList.remove("will-reveal");
          card.classList.add("is-revealed");
        });
        return;
      }

      document.documentElement.classList.add("js-reveal-ready");
      cards.forEach(function (card) {
        card.classList.add("will-reveal");
      });

      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { root: viewport, threshold: 0.12, rootMargin: "0px 40px 0px 40px" }
      );

      cards.forEach(function (card) {
        revealObserver.observe(card);
      });

      /* Immediately ensure initially visible cards are revealed */
      var vpRect = viewport.getBoundingClientRect();
      cards.forEach(function (card) {
        var r = card.getBoundingClientRect();
        if (r.left < vpRect.right + 40 && r.right > vpRect.left - 40) {
          card.classList.add("is-revealed");
        }
      });
    }

    function updateScrubberAndArrows() {
      var isGrid = state.view === "grid";
      if (navBar) {
        navBar.style.display = isGrid ? "none" : "flex";
      }
      if (isGrid) return;

      var maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      if (scrubber) {
        scrubber.disabled = maxScroll <= 2;
        scrubber.value = maxScroll > 2 ? String(Math.round((viewport.scrollLeft / maxScroll) * 100)) : "0";
      }
      if (prevBtn) prevBtn.disabled = viewport.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = viewport.scrollLeft >= maxScroll - 2;
    }

    function renderMissions() {
      state.filtered = MISSIONS.filter(function (m) {
        var eraOk = state.era === "All" || m.era === state.era;
        var progOk = state.program === "All" || m.program === state.program;
        return eraOk && progOk;
      });

      if (countEl) {
        countEl.textContent =
          state.filtered.length + (state.filtered.length === 1 ? " mission shown" : " missions shown");
      }

      viewport.classList.toggle("is-grid", state.view === "grid");

      if (state.filtered.length === 0) {
        track.innerHTML =
          '<div class="timeline-empty">' +
          "<p>No missions match the selected era and program filters.</p>" +
          '<button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset Filters</button>' +
          "</div>";
        var resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            state.era = "All";
            state.program = "All";
            if (programSelect) programSelect.value = "All";
            syncEraButtons();
            renderMissions();
          });
        }
        updateScrubberAndArrows();
        return;
      }

      var html = state.filtered
        .map(function (m, idx) {
          var featuredClass = m.featured ? " is-featured" : "";
          return (
            '<article class="mission-card' +
            featuredClass +
            '" data-year="' +
            m.year +
            '" data-mission-index="' +
            idx +
            '">' +
            '<div class="mission-axis-anchor">' +
            '<span class="mission-year-mark">' +
            escapeHTML(m.year) +
            "</span>" +
            '<span class="mission-node-pin" aria-hidden="true"></span>' +
            '<span class="mission-node-stem" aria-hidden="true"></span>' +
            "</div>" +
            '<div class="mission-media">' +
            buildMediaHTML(m) +
            "</div>" +
            '<div class="mission-body">' +
            '<p class="muted-meta">' +
            '<span class="data-num">' +
            escapeHTML(m.date) +
            "</span>" +
            '<span class="sep" aria-hidden="true">·</span>' +
            "<span>" +
            escapeHTML(m.program) +
            "</span>" +
            "</p>" +
            '<h2 class="mission-title">' +
            escapeHTML(m.title) +
            "</h2>" +
            '<p class="mission-desc">' +
            escapeHTML(m.summary) +
            "</p>" +
            '<div class="mission-footer">' +
            '<span class="mission-vehicle">' +
            escapeHTML(m.vehicle) +
            "</span>" +
            '<button type="button" class="briefing-trigger" data-open-briefing="' +
            idx +
            '">Mission Briefing</button>' +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      track.innerHTML = html;
      viewport.scrollLeft = 0;

      track.querySelectorAll("[data-open-briefing]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          lastTrigger = btn;
          openBriefing(parseInt(btn.getAttribute("data-open-briefing"), 10));
        });
      });

      setupRevealObserver();
      updateScrubberAndArrows();
    }

    function openBriefing(index) {
      if (!modal || index < 0 || index >= state.filtered.length) return;
      state.activeMissionIndex = index;
      var m = state.filtered[index];

      modalMeta.textContent = m.date + " · " + m.era + " · " + m.program;
      modalTitle.textContent = m.title;
      modalMedia.innerHTML = buildMediaHTML(m);
      modalLead.textContent = m.summary;
      modalObjective.textContent = m.objective;
      modalSignificance.textContent = m.significance;
      modalPosition.textContent = index + 1 + " / " + state.filtered.length;

      modalSpecs.innerHTML =
        "<div><dt>Launch Vehicle</dt><dd>" +
        escapeHTML(m.vehicle) +
        "</dd></div>" +
        "<div><dt>Launch / Site</dt><dd>" +
        escapeHTML(m.site) +
        "</dd></div>" +
        "<div><dt>Orbit / Target</dt><dd>" +
        escapeHTML(m.orbit) +
        "</dd></div>" +
        "<div><dt>Mass / Payload</dt><dd>" +
        escapeHTML(m.mass) +
        "</dd></div>" +
        "<div><dt>Date</dt><dd>" +
        escapeHTML(m.date) +
        "</dd></div>" +
        "<div><dt>Outcome</dt><dd>" +
        escapeHTML(m.outcome) +
        "</dd></div>";

      modalPrev.disabled = index === 0;
      modalNext.disabled = index === state.filtered.length - 1;

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modalClose.focus();
    }

    function closeBriefing() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    if (modal) {
      modalClose.addEventListener("click", closeBriefing);
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeBriefing();
      });
      modalPrev.addEventListener("click", function () {
        if (state.activeMissionIndex > 0) openBriefing(state.activeMissionIndex - 1);
      });
      modalNext.addEventListener("click", function () {
        if (state.activeMissionIndex < state.filtered.length - 1) {
          openBriefing(state.activeMissionIndex + 1);
        }
      });
      document.addEventListener("keydown", function (ev) {
        if (!modal.classList.contains("is-open")) return;
        if (ev.key === "Escape") closeBriefing();
        if (ev.key === "ArrowLeft" && state.activeMissionIndex > 0) {
          openBriefing(state.activeMissionIndex - 1);
        }
        if (ev.key === "ArrowRight" && state.activeMissionIndex < state.filtered.length - 1) {
          openBriefing(state.activeMissionIndex + 1);
        }
      });
    }

    /* Filter handlers */
    eraButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.era = btn.getAttribute("data-era");
        syncEraButtons();
        renderMissions();
      });
    });

    if (programSelect) {
      programSelect.addEventListener("change", function () {
        state.program = programSelect.value;
        renderMissions();
      });
    }

    viewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = btn.getAttribute("data-view");
        viewButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === state.view));
        });
        renderMissions();
      });
    });

    /* Horizontal scroll controls */
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        viewport.scrollBy({ left: -390, behavior: "smooth" });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        viewport.scrollBy({ left: 390, behavior: "smooth" });
      });
    }
    if (scrubber) {
      scrubber.addEventListener("input", function () {
        var maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        viewport.scrollLeft = (parseFloat(scrubber.value) / 100) * maxScroll;
      });
    }

    viewport.addEventListener("scroll", updateScrubberAndArrows, { passive: true });
    window.addEventListener("resize", updateScrubberAndArrows);

    /* Gentle mouse wheel to horizontal translation inside track mode */
    viewport.addEventListener(
      "wheel",
      function (ev) {
        if (state.view !== "track") return;
        if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
        var maxScroll = viewport.scrollWidth - viewport.clientWidth;
        if (maxScroll <= 0) return;
        var goingRight = ev.deltaY > 0;
        var atStart = viewport.scrollLeft <= 1;
        var atEnd = viewport.scrollLeft >= maxScroll - 1;
        if ((goingRight && !atEnd) || (!goingRight && !atStart)) {
          ev.preventDefault();
          viewport.scrollLeft += ev.deltaY;
        }
      },
      { passive: false }
    );

    /* Pointer drag-to-scroll on track */
    var isDown = false;
    var startX = 0;
    var startScroll = 0;

    viewport.addEventListener("mousedown", function (ev) {
      if (state.view !== "track" || ev.target.closest("button")) return;
      isDown = true;
      viewport.classList.add("is-dragging");
      startX = ev.pageX - viewport.offsetLeft;
      startScroll = viewport.scrollLeft;
    });
    window.addEventListener("mouseup", function () {
      isDown = false;
      viewport.classList.remove("is-dragging");
    });
    viewport.addEventListener("mousemove", function (ev) {
      if (!isDown) return;
      ev.preventDefault();
      var x = ev.pageX - viewport.offsetLeft;
      viewport.scrollLeft = startScroll - (x - startX) * 1.15;
    });

    /* Arrow keys when timeline viewport has focus */
    viewport.addEventListener("keydown", function (ev) {
      if (state.view !== "track") return;
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        viewport.scrollBy({ left: 368, behavior: "smooth" });
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        viewport.scrollBy({ left: -368, behavior: "smooth" });
      }
    });

    /* Decade Quick-Jump Buttons */
    jumpButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetYear = parseInt(btn.getAttribute("data-jump-year"), 10);
        if (state.era !== "All" || state.program !== "All") {
          state.era = "All";
          state.program = "All";
          if (programSelect) programSelect.value = "All";
          syncEraButtons();
          renderMissions();
        }
        var cards = track.querySelectorAll(".mission-card");
        for (var i = 0; i < cards.length; i++) {
          if (parseInt(cards[i].getAttribute("data-year"), 10) >= targetYear) {
            cards[i].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
            break;
          }
        }
      });
    });

    syncEraButtons();
    renderMissions();
  }

  /* ------------------------------------------------------------------------
     7. Quiz Page — Track Selector, Keyboard Shortcuts & localStorage Scores
     ------------------------------------------------------------------------ */
  function initQuizPage() {
    var root = document.getElementById("quiz-root");
    if (!root) return;

    var STORAGE_BEST = "isro_timeline_quiz_best";
    var STORAGE_ATTEMPTS = "isro_timeline_quiz_attempts";

    var bestEl = document.getElementById("quiz-best-score");
    var attemptsEl = document.getElementById("quiz-attempts");

    var state = {
      mode: "all",
      questions: [],
      current: 0,
      score: 0,
      answered: false,
      history: []
    };

    function readNumber(key) {
      try {
        var v = localStorage.getItem(key);
        return v ? parseInt(v, 10) : 0;
      } catch (_err) {
        return 0;
      }
    }

    function writeValue(key, val) {
      try {
        localStorage.setItem(key, String(val));
      } catch (_err) {
        /* Ignore storage errors in private mode */
      }
    }

    function refreshSidebar() {
      var best = readNumber(STORAGE_BEST);
      var attempts = readNumber(STORAGE_ATTEMPTS);
      if (bestEl) bestEl.textContent = attempts > 0 ? best + "%" : "—";
      if (attemptsEl) attemptsEl.textContent = String(attempts);
    }

    function escapeHTML(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function renderSetup() {
      root.innerHTML =
        '<p class="section-eyebrow data-num">Select Question Set</p>' +
        '<h2 class="section-title">Choose a quiz track</h2>' +
        '<p class="section-subtitle">Each answer includes an immediate explanation grounded in the mission archive.</p>' +
        '<div class="quiz-mode-grid" role="group" aria-label="Quiz topics">' +
        '<button type="button" class="mode-card' +
        (state.mode === "all" ? " is-selected" : "") +
        '" data-quiz-mode="all" aria-pressed="' +
        (state.mode === "all") +
        '">' +
        '<span class="mode-card-title">All Missions</span>' +
        '<span class="mode-card-sub">10 questions · 1962–2025</span>' +
        "</button>" +
        '<button type="button" class="mode-card' +
        (state.mode === "foundations" ? " is-selected" : "") +
        '" data-quiz-mode="foundations" aria-pressed="' +
        (state.mode === "foundations") +
        '">' +
        '<span class="mode-card-title">Early Era &amp; Launchers</span>' +
        '<span class="mode-card-sub">6 questions · SLV-3 to GSLV</span>' +
        "</button>" +
        '<button type="button" class="mode-card' +
        (state.mode === "deepspace" ? " is-selected" : "") +
        '" data-quiz-mode="deepspace" aria-pressed="' +
        (state.mode === "deepspace") +
        '">' +
        '<span class="mode-card-title">Deep Space &amp; Docking</span>' +
        '<span class="mode-card-sub">4+ questions · Moon to SpaDeX</span>' +
        "</button>" +
        "</div>" +
        '<button type="button" id="quiz-start-btn" class="btn btn-primary">Start Quiz</button>';

      bindSetup();
    }

    function bindSetup() {
      root.querySelectorAll("[data-quiz-mode]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.mode = btn.getAttribute("data-quiz-mode");
          root.querySelectorAll("[data-quiz-mode]").forEach(function (other) {
            var active = other.getAttribute("data-quiz-mode") === state.mode;
            other.classList.toggle("is-selected", active);
            other.setAttribute("aria-pressed", String(active));
          });
        });
      });

      var startBtn = document.getElementById("quiz-start-btn");
      if (startBtn) {
        startBtn.addEventListener("click", startQuiz);
      }
    }

    function startQuiz() {
      if (state.mode === "all") {
        state.questions = QUIZ_BANK.slice();
      } else {
        state.questions = QUIZ_BANK.filter(function (q) {
          return q.category === state.mode;
        });
      }
      state.current = 0;
      state.score = 0;
      state.answered = false;
      state.history = [];
      renderQuestion();
    }

    function renderQuestion() {
      var q = state.questions[state.current];
      var pct = Math.round(((state.current + (state.answered ? 1 : 0)) / state.questions.length) * 100);

      var optionsHTML = q.options
        .map(function (opt, idx) {
          return (
            '<button type="button" class="quiz-option" data-option="' +
            idx +
            '">' +
            '<span class="quiz-option-key">' +
            (idx + 1) +
            "</span>" +
            "<span>" +
            escapeHTML(opt) +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      root.innerHTML =
        '<div class="quiz-progress-head">' +
        '<span class="data-num" style="font-size:0.84rem;color:var(--ink-secondary);">Question ' +
        (state.current + 1) +
        " of " +
        state.questions.length +
        "</span>" +
        '<span class="data-num" style="font-size:0.84rem;color:var(--accent);">Score: ' +
        state.score +
        "</span>" +
        "</div>" +
        '<div class="quiz-progress-bar" aria-hidden="true">' +
        '<div class="quiz-progress-fill" style="width:' +
        pct +
        '%;"></div>' +
        "</div>" +
        '<h2 class="quiz-question-text">' +
        escapeHTML(q.question) +
        "</h2>" +
        '<div class="quiz-options" role="group" aria-label="Answer options">' +
        optionsHTML +
        "</div>" +
        '<div id="quiz-feedback-slot"></div>' +
        '<div class="quiz-actions-row">' +
        '<button type="button" id="quiz-quit-btn" class="btn btn-ghost btn-sm">Change Track</button>' +
        '<button type="button" id="quiz-next-btn" class="btn btn-primary" hidden>' +
        (state.current === state.questions.length - 1 ? "View Results" : "Next Question") +
        "</button>" +
        "</div>";

      root.querySelectorAll("[data-option]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          handleAnswer(parseInt(btn.getAttribute("data-option"), 10));
        });
      });

      document.getElementById("quiz-quit-btn").addEventListener("click", renderSetup);
      document.getElementById("quiz-next-btn").addEventListener("click", advanceQuiz);
    }

    function handleAnswer(selectedIndex) {
      if (state.answered) return;
      state.answered = true;
      var q = state.questions[state.current];
      var isCorrect = selectedIndex === q.answer;
      if (isCorrect) state.score += 1;

      state.history.push({
        question: q.question,
        chosen: q.options[selectedIndex],
        correct: q.options[q.answer],
        isCorrect: isCorrect,
        explanation: q.explanation
      });

      root.querySelectorAll("[data-option]").forEach(function (btn, idx) {
        btn.disabled = true;
        if (idx === q.answer) {
          btn.classList.add("is-correct");
        } else if (idx === selectedIndex && !isCorrect) {
          btn.classList.add("is-wrong");
        }
      });

      var slot = document.getElementById("quiz-feedback-slot");
      if (slot) {
        slot.innerHTML =
          '<div class="quiz-feedback ' +
          (isCorrect ? "is-correct" : "is-wrong") +
          '">' +
          '<p class="quiz-feedback-label">' +
          (isCorrect ? "Correct answer" : "Incorrect — Answer: " + escapeHTML(q.options[q.answer])) +
          "</p>" +
          '<p class="quiz-feedback-text">' +
          escapeHTML(q.explanation) +
          "</p>" +
          "</div>";
      }

      var fill = root.querySelector(".quiz-progress-fill");
      if (fill) {
        fill.style.width = Math.round(((state.current + 1) / state.questions.length) * 100) + "%";
      }

      var nextBtn = document.getElementById("quiz-next-btn");
      if (nextBtn) {
        nextBtn.hidden = false;
        nextBtn.focus();
      }
    }

    function advanceQuiz() {
      if (!state.answered) return;
      if (state.current < state.questions.length - 1) {
        state.current += 1;
        state.answered = false;
        renderQuestion();
      } else {
        renderResults();
      }
    }

    function renderResults() {
      var total = state.questions.length;
      var percent = Math.round((state.score / total) * 100);
      var prevBest = readNumber(STORAGE_BEST);
      var attempts = readNumber(STORAGE_ATTEMPTS) + 1;

      if (percent > prevBest) writeValue(STORAGE_BEST, percent);
      writeValue(STORAGE_ATTEMPTS, attempts);
      refreshSidebar();

      var verdict =
        percent >= 85
          ? "Strong command of ISRO mission history."
          : percent >= 60
          ? "Solid foundation — review a couple of mission briefings to close the gaps."
          : "Good starting pass — explore the horizontal timeline and try another run.";

      var reviewHTML = state.history
        .map(function (item, idx) {
          return (
            '<div class="review-item">' +
            '<p class="muted-meta" style="margin-bottom:4px;">' +
            '<span class="data-num">Q' +
            (idx + 1) +
            "</span>" +
            '<span class="sep" aria-hidden="true">·</span>' +
            '<span style="color:' +
            (item.isCorrect ? "var(--pass)" : "var(--miss)") +
            ';">' +
            (item.isCorrect ? "Correct" : "Missed") +
            "</span>" +
            "</p>" +
            '<p class="review-item-q">' +
            escapeHTML(item.question) +
            "</p>" +
            '<p class="review-item-a">Correct answer: ' +
            escapeHTML(item.correct) +
            " — " +
            escapeHTML(item.explanation) +
            "</p>" +
            "</div>"
          );
        })
        .join("");

      root.innerHTML =
        '<p class="section-eyebrow data-num">Quiz Complete</p>' +
        '<p class="quiz-score-big">' +
        percent +
        "%</p>" +
        '<h2 class="section-title" style="font-size:1.45rem;">' +
        state.score +
        " out of " +
        total +
        " correct</h2>" +
        '<p class="section-subtitle">' +
        escapeHTML(verdict) +
        "</p>" +
        '<div class="quiz-actions-row" style="justify-content:flex-start;margin-top:22px;">' +
        '<button type="button" id="quiz-retry-btn" class="btn btn-primary">Retake Track</button>' +
        '<button type="button" id="quiz-switch-btn" class="btn btn-secondary">Choose Another Track</button>' +
        "</div>" +
        '<div class="review-list">' +
        reviewHTML +
        "</div>";

      document.getElementById("quiz-retry-btn").addEventListener("click", startQuiz);
      document.getElementById("quiz-switch-btn").addEventListener("click", renderSetup);
    }

    /* Keyboard shortcuts: 1-4 answer, Enter advances */
    document.addEventListener("keydown", function (ev) {
      if (state.questions.length === 0) return;
      var num = parseInt(ev.key, 10);
      if (!state.answered && num >= 1 && num <= 4) {
        var optBtn = root.querySelector('[data-option="' + (num - 1) + '"]');
        if (optBtn) handleAnswer(num - 1);
      } else if (state.answered && ev.key === "Enter") {
        var nextBtn = document.getElementById("quiz-next-btn");
        if (nextBtn && !nextBtn.hidden) {
          ev.preventDefault();
          advanceQuiz();
        }
      }
    });

    /* Fix sublabel count accurately for deep space track */
    var deepSub = root.querySelector('[data-quiz-mode="deepspace"] .mode-card-sub');
    if (deepSub) deepSub.textContent = "4 questions · Moon to SpaDeX";

    bindSetup();
    refreshSidebar();
  }

  /* ------------------------------------------------------------------------
     8. About Page — Interactive ISRO Centres Directory & Copy Citation
     ------------------------------------------------------------------------ */
  function initAboutPage() {
    var centreButtons = document.querySelectorAll("[data-centre]");
    var centres = {
      vssc: {
        coords: "8.53° N · 76.87° E",
        title: "Vikram Sarabhai Space Centre (VSSC)",
        desc: "ISRO's lead centre for launch vehicle design and development, responsible for SLV-3, ASLV, PSLV, GSLV, LVM3, SSLV, and the Pushpak reusable landing vehicle programme.",
        location: "Thiruvananthapuram, Kerala",
        focus: "Launch Vehicles & Avionics"
      },
      sdsc: {
        coords: "13.72° N · 80.23° E",
        title: "Satish Dhawan Space Centre (SDSC)",
        desc: "India's coastal orbital spaceport on Sriharikota island hosting launch pads, solid propellant processing plants, vehicle assembly buildings, and range safety tracking.",
        location: "Sriharikota, Andhra Pradesh",
        focus: "Orbital Launch Range"
      },
      ursc: {
        coords: "12.96° N · 77.67° E",
        title: "U R Rao Satellite Centre (URSC)",
        desc: "Lead centre for designing, integrating, and testing Indian satellites across communications, Earth observation, navigation (NavIC), lunar landers, and interplanetary probes.",
        location: "Bengaluru, Karnataka",
        focus: "Spacecraft Engineering"
      },
      istrac: {
        coords: "13.03° N · 77.51° E",
        title: "ISTRAC & Deep Space Network",
        desc: "Provides mission telemetry, tracking, and command operations for low-Earth satellites as well as deep-space antenna support for Chandrayaan, Mangalyaan, and Aditya-L1.",
        location: "Bengaluru, Karnataka",
        focus: "Tracking & Command"
      },
      sac: {
        coords: "23.02° N · 72.52° E",
        title: "Space Applications Centre (SAC)",
        desc: "Develops optical and microwave satellite payloads, cameras, transponders, and Earth-observation data applications serving agriculture, weather, and ocean studies.",
        location: "Ahmedabad, Gujarat",
        focus: "Payloads & Applications"
      },
      iprc: {
        coords: "8.37° N · 77.55° E",
        title: "ISRO Propulsion Complex (IPRC)",
        desc: "Dedicated test and assembly facility for high-altitude liquid Vikas engines, earth-storable stages, and indigenous cryogenic propulsion systems.",
        location: "Mahendragiri, Tamil Nadu",
        focus: "Propulsion Testing"
      }
    };

    var coordsEl = document.getElementById("centre-coords");
    var titleEl = document.getElementById("centre-title");
    var descEl = document.getElementById("centre-desc");
    var locEl = document.getElementById("centre-location");
    var focusEl = document.getElementById("centre-focus");

    centreButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-centre");
        var data = centres[key];
        if (!data) return;

        centreButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b.getAttribute("data-centre") === key));
        });

        Object.keys(centres).forEach(function (id) {
          var pin = document.getElementById("pin-" + id);
          if (!pin) return;
          var active = id === key;
          pin.setAttribute("fill", active ? "#eb7a35" : "#5a9ad4");
          pin.setAttribute("r", active ? "7" : "5");
        });

        if (coordsEl) coordsEl.textContent = data.coords;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.desc;
        if (locEl) locEl.textContent = data.location;
        if (focusEl) focusEl.textContent = data.focus;
      });
    });

    var copyBtn = document.getElementById("copy-citation-btn");
    var citationEl = document.getElementById("citation-text");
    if (copyBtn && citationEl) {
      copyBtn.addEventListener("click", function () {
        var text = citationEl.textContent.trim();
        function confirmCopied() {
          var orig = copyBtn.textContent;
          copyBtn.textContent = "Citation Copied";
          setTimeout(function () {
            copyBtn.textContent = orig;
          }, 1800);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(confirmCopied).catch(confirmCopied);
        } else {
          var helper = document.createElement("textarea");
          helper.value = text;
          helper.setAttribute("readonly", "");
          helper.style.position = "absolute";
          helper.style.left = "-9999px";
          document.body.appendChild(helper);
          helper.select();
          try {
            document.execCommand("copy");
          } catch (_err) {
            /* Ignore copy restrictions */
          }
          document.body.removeChild(helper);
          confirmCopied();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    var page = document.body.getAttribute("data-page");
    if (page === "home") initOrbitalSwitcher();
    if (page === "timeline") initTimelinePage();
    if (page === "quiz") initQuizPage();
    if (page === "about") initAboutPage();
  });
})();
