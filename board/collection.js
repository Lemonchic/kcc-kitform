const collection = {
 "categories": [
  [
   "all",
   "All assets"
  ],
  [
   "rides",
   "Rides"
  ],
  [
   "facebook",
   "Facebook"
  ],
  [
   "reports",
   "Ride reports"
  ],
  [
   "templates",
   "Templates"
  ],
  [
   "prints",
   "Prints"
  ],
  [
   "cutouts",
   "Cuttings"
  ]
 ],
 "groups": [
  {
   "id": "identity",
   "name": "Club identity",
   "cols": 3
  },
  {
   "id": "rides",
   "name": "Sunday rides",
   "cols": 3
  },
  {
   "id": "facebook",
   "name": "Facebook posts",
   "cols": 3
  },
  {
   "id": "reports",
   "name": "Ride reports",
   "cols": 3
  },
  {
   "id": "templates",
   "name": "Post templates",
   "cols": 3
  },
  {
   "id": "prints",
   "name": "The Race Edition",
   "cols": 3
  },
  {
   "id": "cutouts",
   "name": "Cuttings",
   "cols": 6
  },
  {
   "id": "labels",
   "name": "Paper lettering",
   "cols": 5
  },
  {
   "id": "press",
   "name": "Letterpress",
   "cols": 4
  },
  {
   "id": "art",
   "name": "Illustrations",
   "cols": 4
  },
  {
   "id": "posters",
   "name": "Reel covers",
   "cols": 3
  },
  {
   "id": "maps",
   "name": "Topographic maps",
   "cols": 3
  }
 ],
 "items": [
  {
   "id": "cover",
   "name": "The Crossing",
   "group": "identity",
   "src": "media/KCC-The-Crossing.jpg",
   "preview": "thumb/cover.webp",
   "format": "JPG",
   "w": 3360,
   "h": 1440,
   "layered": true,
   "aspect": "7/3",
   "detail": "Facebook cover",
   "alt": "The Killorglin Cycling Club masthead and Co. Kerry, Ireland sit above six riders crossing a stone bridge, reflected in the water.",
   "keywords": "Kerry Ireland landscape",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "king",
   "name": "King Puck",
   "group": "identity",
   "src": "media/KCC-King-Puck.png",
   "preview": "thumb/king.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1080,
   "detail": "Profile picture",
   "alt": "The crowned King Puck on a yellow disc.",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "tide",
   "name": "High Tide",
   "group": "rides",
   "src": "media/tide.mp4",
   "master": "https://github.com/Lemonchic/kcc-kitform/releases/download/race-edition-1/KCC-Inch-Beach-Out-and-Back-High-Tide.mp4",
   "preview": "thumb/tide.webp",
   "w": 1080,
   "h": 1920,
   "aspect": "1808/2400",
   "detail": "Inch Beach · 66 km",
   "format": "MP4",
   "length": "0:26",
   "kind": "film",
   "keywords": "Out & back Inch Beach video main group Seabird",
   "gpx": "media/KCC-Inch-Beach-Out-and-Back.gpx",
   "map": "tide-route",
   "note": "Out & back · Main group · 66 km, about 260 m of climbing. Meet at 8.30am at Killorglin Library Square. A lighter route is available for the novice group.",
   "tags": []
  },
  {
   "id": "wind",
   "name": "Trade Winds",
   "group": "rides",
   "src": "media/wind.mp4",
   "master": "https://github.com/Lemonchic/kcc-kitform/releases/download/race-edition-1/KCC-Inch-Beach-Loop-Trade-Winds.mp4",
   "preview": "thumb/wind.webp",
   "w": 1080,
   "h": 1920,
   "aspect": "1808/2400",
   "detail": "Inch Beach · 97 km",
   "format": "MP4",
   "length": "0:27",
   "kind": "film",
   "keywords": "Loop via Camp Inch Beach video main group Tralee",
   "gpx": "media/KCC-Inch-Beach-Loop.gpx",
   "map": "wind-route",
   "note": "Loop via Camp · Main group · 97 km, about 710 m of climbing. Meet at 8.30am at Killorglin Library Square. A lighter route is available for the novice group.",
   "tags": []
  },
  {
   "id": "glass",
   "name": "Looking Glass",
   "group": "rides",
   "src": "media/glass.mp4",
   "master": "https://github.com/Lemonchic/kcc-kitform/releases/download/race-edition-1/KCC-Molls-Gap-Looking-Glass.mp4",
   "preview": "thumb/glass.webp",
   "w": 1080,
   "h": 1920,
   "aspect": "1808/2400",
   "detail": "Molls Gap · 90 km",
   "format": "MP4",
   "length": "0:28",
   "kind": "film",
   "keywords": "Via Ladies View Molls Gap video main group Skipping Stones",
   "gpx": "media/KCC-Molls-Gap.gpx",
   "map": "glass-route",
   "note": "Via Ladies View · Main group · 90 km, about 550 m of climbing. Meet at 8.30am at Killorglin Library Square. A lighter route is available for the novice group.",
   "tags": []
  },
  {
   "id": "tide-post",
   "name": "High Tide",
   "group": "facebook",
   "src": "media/KCC-High-Tide-Ride.png",
   "preview": "thumb/tide-post.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "map": "tide-route",
   "film": "tide",
   "detail": "Ride post",
   "keywords": "Inch Beach Out & back Sunday Ride",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "wind-post",
   "name": "Trade Winds",
   "group": "facebook",
   "src": "media/KCC-Trade-Winds-Ride.png",
   "preview": "thumb/wind-post.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "map": "wind-route",
   "film": "wind",
   "detail": "Ride post",
   "keywords": "Inch Beach Loop via Camp Sunday Ride",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "glass-post",
   "name": "Looking Glass",
   "group": "facebook",
   "src": "media/KCC-Looking-Glass-Ride.png",
   "preview": "thumb/glass-post.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "map": "glass-route",
   "film": "glass",
   "detail": "Ride post",
   "keywords": "Molls Gap Via Ladies View Sunday Ride",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "tide-route",
   "name": "High Tide · Route",
   "group": "facebook",
   "src": "media/KCC-High-Tide-Route.png",
   "preview": "thumb/tide-route.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "film": "tide",
   "gpx": "media/KCC-Inch-Beach-Out-and-Back.gpx",
   "detail": "66 km · 260 m",
   "keywords": "Elevation terrain map GPX Inch Beach Out & back",
   "note": "Inch Beach · Out & back. Proposed course. Check conditions with the club before riding.",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "wind-route",
   "name": "Trade Winds · Route",
   "group": "facebook",
   "src": "media/KCC-Trade-Winds-Route.png",
   "preview": "thumb/wind-route.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "film": "wind",
   "gpx": "media/KCC-Inch-Beach-Loop.gpx",
   "detail": "97 km · 710 m",
   "keywords": "Elevation terrain map GPX Inch Beach Loop via Camp Tralee",
   "note": "Inch Beach · Loop via Camp. Proposed course. Check conditions with the club before riding.",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "glass-route",
   "name": "Looking Glass · Route",
   "group": "facebook",
   "src": "media/KCC-Looking-Glass-Route.png",
   "preview": "thumb/glass-route.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "film": "glass",
   "gpx": "media/KCC-Molls-Gap.gpx",
   "detail": "90 km · 550 m",
   "keywords": "Elevation terrain map GPX Molls Gap Via Ladies View",
   "note": "Molls Gap · Via Ladies View. Proposed course. Check conditions with the club before riding.",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "report",
   "name": "Sunday spin",
   "group": "reports",
   "src": "media/KCC-Report-Sunday-spin.png",
   "preview": "thumb/report.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "1 photo",
   "keywords": "ride report template Sunday spin after collage photos Ring of Kerry",
   "note": "Quick version. Pick one group photo and change the date, headline and caption. Your photos stay on this device.",
   "tags": [
    "facebook",
    "templates"
   ]
  },
  {
   "id": "bunch",
   "name": "A grand day out",
   "group": "reports",
   "src": "media/KCC-Report-A-grand-day-out.png",
   "preview": "thumb/bunch.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "1 photo",
   "keywords": "ride report template Sunday spin after collage photos Ring of Kerry",
   "note": "Set a group picture between the setting sun and the green paper strip. Your photos stay on this device.",
   "tags": [
    "facebook",
    "templates"
   ]
  },
  {
   "id": "journal",
   "name": "Out together",
   "group": "reports",
   "src": "media/KCC-Report-Out-together.png",
   "preview": "thumb/journal.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "3 photos",
   "keywords": "ride report template Sunday spin after collage photos Ring of Kerry",
   "note": "Try a group at the top, then a road shot and a café photo. Your photos stay on this device.",
   "tags": [
    "facebook",
    "templates"
   ]
  },
  {
   "id": "pass",
   "name": "Road to the Ring",
   "group": "reports",
   "src": "media/KCC-Report-Road-to-the-Ring.png",
   "preview": "thumb/pass.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "1 photo",
   "keywords": "ride report template Sunday spin after collage photos Ring of Kerry",
   "note": "Choose a portrait road photo with the riders in the lower two thirds. Your photos stay on this device.",
   "tags": [
    "facebook",
    "templates"
   ]
  },
  {
   "id": "coffee",
   "name": "Coffee stop",
   "group": "reports",
   "src": "media/KCC-Report-Coffee-stop.png",
   "preview": "thumb/coffee.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "1 photo",
   "keywords": "ride report template Sunday spin after collage photos Ring of Kerry",
   "note": "Choose a candid photo with a little room above the riders. Your photos stay on this device.",
   "tags": [
    "facebook",
    "templates"
   ]
  },
  {
   "id": "postcard",
   "name": "Sunday postcard",
   "group": "reports",
   "src": "media/KCC-Report-Sunday-postcard.png",
   "preview": "thumb/postcard.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "1 photo",
   "keywords": "ride report template Sunday spin after collage photos Ring of Kerry",
   "note": "Choose a landscape photo. Change the date inside the postmark. Your photos stay on this device.",
   "tags": [
    "facebook",
    "templates"
   ]
  },
  {
   "id": "event",
   "name": "Event poster",
   "group": "templates",
   "src": "media/KCC-Event.png",
   "preview": "thumb/event.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "Editable",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "news",
   "name": "Club announcement",
   "group": "templates",
   "src": "media/KCC-Announcement.png",
   "preview": "thumb/news.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "Editable",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "invite",
   "name": "Ride invitation",
   "group": "templates",
   "src": "media/KCC-Invitation.png",
   "preview": "thumb/invite.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "detail": "Editable",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "banner",
   "name": "Event cover",
   "group": "templates",
   "src": "media/KCC-Event-Cover.png",
   "preview": "thumb/banner.webp",
   "format": "PNG",
   "w": 1920,
   "h": 1005,
   "template": true,
   "detail": "Editable",
   "tags": [
    "facebook"
   ]
  },
  {
   "id": "the-crest",
   "name": "The Crest",
   "group": "prints",
   "src": "media/01-The-Crest.png",
   "preview": "thumb/the-crest.webp",
   "format": "PNG",
   "w": 928,
   "h": 1232,
   "tags": []
  },
  {
   "id": "the-bend",
   "name": "The Bend",
   "group": "prints",
   "src": "media/02-The-Bend.png",
   "preview": "thumb/the-bend.webp",
   "format": "PNG",
   "w": 928,
   "h": 1232,
   "tags": []
  },
  {
   "id": "the-causeway",
   "name": "The Causeway",
   "group": "prints",
   "src": "media/03-The-Causeway.png",
   "preview": "thumb/the-causeway.webp",
   "format": "PNG",
   "w": 928,
   "h": 1232,
   "tags": []
  },
  {
   "id": "cut-lead",
   "name": "Lead rider",
   "group": "cutouts",
   "src": "media/KCC-Lead.png",
   "preview": "thumb/cut-lead.webp",
   "format": "PNG",
   "w": 525,
   "h": 920,
   "aspect": "1",
   "bg": "#f6efd9",
   "keywords": "sticker sprite logo cutting",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "cut-yellow",
   "name": "Yellow jersey",
   "group": "cutouts",
   "src": "media/KCC-Yellow.png",
   "preview": "thumb/cut-yellow.webp",
   "format": "PNG",
   "w": 530,
   "h": 920,
   "aspect": "1",
   "bg": "#f6efd9",
   "keywords": "sticker sprite logo cutting",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "cut-green",
   "name": "Green jersey",
   "group": "cutouts",
   "src": "media/KCC-Green.png",
   "preview": "thumb/cut-green.webp",
   "format": "PNG",
   "w": 595,
   "h": 920,
   "aspect": "1",
   "bg": "#f6efd9",
   "keywords": "sticker sprite logo cutting",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "cut-king-puck",
   "name": "King Puck",
   "group": "cutouts",
   "src": "media/KCC-king-puck.png",
   "preview": "thumb/cut-king-puck.webp",
   "format": "PNG",
   "w": 1350,
   "h": 1320,
   "aspect": "1",
   "bg": "#f6efd9",
   "keywords": "sticker sprite logo cutting",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "cut-nameplate",
   "name": "Club masthead",
   "group": "cutouts",
   "src": "media/KCC-nameplate.png",
   "preview": "thumb/cut-nameplate.webp",
   "format": "PNG",
   "w": 1736,
   "h": 1044,
   "aspect": "1",
   "bg": "#f6efd9",
   "keywords": "sticker sprite logo cutting",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "weekly",
   "name": "Weekly frame",
   "group": "cutouts",
   "src": "media/KCC-Weekly-Frame.png",
   "preview": "thumb/weekly.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1350,
   "template": true,
   "aspect": "1",
   "detail": "Transparent frame",
   "keywords": "photo after Sunday spin print transparent overlay report",
   "bg": "#eae7dc",
   "note": "Choose Edit template to add a picture. The PNG is a transparent frame for a centred 4:3 photo.",
   "tags": [
    "cutouts",
    "templates",
    "facebook"
   ]
  },
  {
   "id": "ribbon-sunday-ride",
   "name": "Sunday Ride",
   "group": "labels",
   "src": "media/KCC-Sunday-Ride-Cut.png",
   "preview": "thumb/ribbon-sunday-ride.webp",
   "format": "PNG",
   "w": 1684,
   "h": 428,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "print lettering label yellow black condensed",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "ribbon-all-welcome",
   "name": "All welcome",
   "group": "labels",
   "src": "media/KCC-All-Welcome-Cut.png",
   "preview": "thumb/ribbon-all-welcome.webp",
   "format": "PNG",
   "w": 1304,
   "h": 340,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "print lettering label green ivory italic",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "ribbon-main",
   "name": "Main group",
   "group": "labels",
   "src": "media/KCC-Main-Cut.png",
   "preview": "thumb/ribbon-main.webp",
   "format": "PNG",
   "w": 1180,
   "h": 348,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "print lettering label yellow black condensed",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "ribbon-novice",
   "name": "Novice group",
   "group": "labels",
   "src": "media/KCC-Novice-Cut.png",
   "preview": "thumb/ribbon-novice.webp",
   "format": "PNG",
   "w": 1264,
   "h": 364,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "print lettering label yellow black condensed",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "ribbon-kerry",
   "name": "Co. Kerry, Ireland",
   "group": "labels",
   "src": "media/KCC-Kerry-Cut.png",
   "preview": "thumb/ribbon-kerry.webp",
   "format": "PNG",
   "w": 1180,
   "h": 284,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "yellow county location",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "press-sunday-ride",
   "name": "Sunday Ride · Press",
   "group": "press",
   "src": "media/KCC-Sunday-Ride-Press.png",
   "preview": "thumb/press-sunday-ride.webp",
   "format": "PNG",
   "w": 1884,
   "h": 822,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "torn paper art ink MJ Midjourney textured label yellow condensed",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "press-all-welcome",
   "name": "All welcome · Press",
   "group": "press",
   "src": "media/KCC-All-Welcome-Press.png",
   "preview": "thumb/press-all-welcome.webp",
   "format": "PNG",
   "w": 1884,
   "h": 812,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "torn paper art ink MJ Midjourney textured label green script ivory",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "press-main",
   "name": "Main group · Press",
   "group": "press",
   "src": "media/KCC-Main-Press.png",
   "preview": "thumb/press-main.webp",
   "format": "PNG",
   "w": 1884,
   "h": 828,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "torn paper art ink MJ Midjourney textured label yellow condensed",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "press-novice",
   "name": "Novice group · Press",
   "group": "press",
   "src": "media/KCC-Novice-Press.png",
   "preview": "thumb/press-novice.webp",
   "format": "PNG",
   "w": 1884,
   "h": 822,
   "aspect": "2.08",
   "bg": "#eae7dc",
   "keywords": "torn paper art ink MJ Midjourney textured label yellow condensed",
   "tags": [
    "cutouts"
   ]
  },
  {
   "id": "art-swell",
   "name": "High Tide",
   "group": "art",
   "src": "media/art-swell.webp",
   "preview": "thumb/art-swell.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-sail",
   "name": "The windmill",
   "group": "art",
   "src": "media/art-sail.webp",
   "preview": "thumb/art-sail.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-valley",
   "name": "Looking Glass",
   "group": "art",
   "src": "media/art-valley.webp",
   "preview": "thumb/art-valley.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-asphalt",
   "name": "The pass",
   "group": "art",
   "src": "media/art-asphalt.webp",
   "preview": "thumb/art-asphalt.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-ocean",
   "name": "The shore road",
   "group": "art",
   "src": "media/art-ocean.webp",
   "preview": "thumb/art-ocean.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-teammates",
   "name": "All welcome",
   "group": "art",
   "src": "media/art-teammates.webp",
   "preview": "thumb/art-teammates.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-cruise",
   "name": "On the climb",
   "group": "art",
   "src": "media/art-cruise.webp",
   "preview": "thumb/art-cruise.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-alone",
   "name": "Coffee stop",
   "group": "art",
   "src": "media/art-alone.webp",
   "preview": "thumb/art-alone.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-face",
   "name": "In the drops",
   "group": "art",
   "src": "media/art-face.webp",
   "preview": "thumb/art-face.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 1632,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-front",
   "name": "The bunch",
   "group": "art",
   "src": "media/art-front.webp",
   "preview": "thumb/art-front.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 2166,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-sun",
   "name": "On the ridge",
   "group": "art",
   "src": "media/art-sun.webp",
   "preview": "thumb/art-sun.webp",
   "format": "WEBP",
   "w": 1632,
   "h": 915,
   "tags": [
    "prints"
   ]
  },
  {
   "id": "art-crossing",
   "name": "Across the bridge",
   "group": "art",
   "src": "media/KCC-Bridge.jpg",
   "preview": "thumb/art-crossing.webp",
   "format": "JPG",
   "w": 3360,
   "h": 1440,
   "keywords": "crossing hillside Kerry background cover reflection",
   "tags": [
    "prints"
   ]
  },
  {
   "id": "hill-print",
   "name": "Kerry ridges",
   "group": "art",
   "src": "media/hill-print.webp",
   "preview": "thumb/hill-print.webp",
   "format": "WEBP",
   "w": 1700,
   "h": 1133,
   "keywords": "report art landscape background stamp print",
   "tags": [
    "prints"
   ]
  },
  {
   "id": "coffee-print",
   "name": "The café",
   "group": "art",
   "src": "media/coffee-print.webp",
   "preview": "thumb/coffee-print.webp",
   "format": "WEBP",
   "w": 960,
   "h": 960,
   "keywords": "report art landscape background stamp print",
   "tags": [
    "prints"
   ]
  },
  {
   "id": "swallow-print",
   "name": "Over the bay",
   "group": "art",
   "src": "media/swallow-print.webp",
   "preview": "thumb/swallow-print.webp",
   "format": "WEBP",
   "w": 1700,
   "h": 1133,
   "keywords": "report art landscape background stamp print",
   "tags": [
    "prints"
   ]
  },
  {
   "id": "stock",
   "name": "Paper grain",
   "group": "art",
   "src": "media/fibre.jpg",
   "preview": "thumb/stock.webp",
   "format": "JPG",
   "w": 1120,
   "h": 1120,
   "keywords": "natural paper texture fine grain",
   "tags": [
    "prints"
   ]
  },
  {
   "id": "tide-poster",
   "name": "High Tide · Meeting",
   "group": "posters",
   "src": "media/KCC-Inch-Beach-Out-and-Back-High-Tide-Cover.png",
   "preview": "thumb/tide-poster.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1920,
   "keywords": "Inch Beach Out & back",
   "film": "tide",
   "tags": [
    "rides"
   ]
  },
  {
   "id": "wind-poster",
   "name": "Trade Winds · Meeting",
   "group": "posters",
   "src": "media/KCC-Inch-Beach-Loop-Trade-Winds-Cover.png",
   "preview": "thumb/wind-poster.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1920,
   "keywords": "Inch Beach Loop via Camp",
   "film": "wind",
   "tags": [
    "rides"
   ]
  },
  {
   "id": "glass-poster",
   "name": "Looking Glass · Meeting",
   "group": "posters",
   "src": "media/KCC-Molls-Gap-Looking-Glass-Cover.png",
   "preview": "thumb/glass-poster.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1920,
   "keywords": "Molls Gap Via Ladies View",
   "film": "glass",
   "tags": [
    "rides"
   ]
  },
  {
   "id": "tide-topo",
   "name": "High Tide · Map",
   "group": "maps",
   "src": "media/KCC-Inch-Beach-Out-and-Back-High-Tide-Topo.png",
   "preview": "thumb/tide-topo.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1920,
   "gpx": "media/KCC-Inch-Beach-Out-and-Back.gpx",
   "film": "tide",
   "keywords": "Inch Beach Out & back elevation north up",
   "tags": [
    "rides"
   ]
  },
  {
   "id": "wind-topo",
   "name": "Trade Winds · Map",
   "group": "maps",
   "src": "media/KCC-Inch-Beach-Loop-Trade-Winds-Topo.png",
   "preview": "thumb/wind-topo.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1920,
   "gpx": "media/KCC-Inch-Beach-Loop.gpx",
   "film": "wind",
   "keywords": "Inch Beach Loop via Camp elevation north up",
   "tags": [
    "rides"
   ]
  },
  {
   "id": "glass-topo",
   "name": "Looking Glass · Map",
   "group": "maps",
   "src": "media/KCC-Molls-Gap-Looking-Glass-Topo.png",
   "preview": "thumb/glass-topo.webp",
   "format": "PNG",
   "w": 1080,
   "h": 1920,
   "gpx": "media/KCC-Molls-Gap.gpx",
   "film": "glass",
   "keywords": "Molls Gap Via Ladies View elevation north up",
   "tags": [
    "rides"
   ]
  }
 ],
 "cover": [
  {
   "kind": "image",
   "src": "art-crossing",
   "name": "Crossing the bridge",
   "x": 1680.0,
   "y": 720.0,
   "w": 3360.0,
   "h": 1440.0,
   "angle": 0,
   "locked": true
  },
  {
   "kind": "image",
   "src": "cut-nameplate",
   "name": "Club masthead",
   "x": 2300.0,
   "y": 476.058,
   "w": 856.0,
   "h": 514.783,
   "angle": -5.7,
   "locked": false
  },
  {
   "kind": "image",
   "src": "ribbon-kerry",
   "name": "Co. Kerry, Ireland",
   "x": 2468.0,
   "y": 763.611,
   "w": 584.0,
   "h": 140.556,
   "angle": -3.9,
   "locked": false
  }
 ]
};
