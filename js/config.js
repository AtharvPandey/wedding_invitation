/* =====================================================================
   ✏️  ALL WEDDING DETAILS — edit only this file, then refresh the browser.
   Keep the quotes " " and commas , exactly as they are.
   ===================================================================== */

/* 🏠 8 Feb (Mata Pujan & Ganesh Pujan) — paste your home's Google Maps link here */
const HOME_MAP = "https://maps.google.com/?q=755+Silver+Star+City+Ext-1+Silicon+City+Indore";

/* 💒 Wedding venue — paste the Bandhan Marriage Garden Google Maps link here */
const VENUE_MAP = "https://maps.google.com/?q=Bandhan+Marriage+Garden+Mortakka";

const HOME  = "755 Silver Star City Ext-1, Silicon City, Indore";
const VENUE = "Bandhan Marriage Garden & Resort";

window.WEDDING = {

  family: "Pandey",

  groom: { name: "Apoorv", fullName: "Chi. Apoorv Pandey",
           parents: "Beloved son of Smt. Rakhi Pandey & Late Shri Rajendra Pandey" },
  bride: { name: "Shivani", fullName: "Sau. Shivani Joshi",
           parents: "Daughter of Shri Sanjay Ji & Smt. Jyoti Joshi, Burhanpur" },

  /* ---------- Opening: these lines appear word by word after Ganesh ji ---------- */
  heroBlessing: [
    "With the divine blessings of Bhagwan Shri Ganesh & Mata Rani,",
    "the heavenly blessings of Late Shri Vishnu Prasad Ji & Late Smt. Uma Devi Pandey,",
    "and the eternal blessings of Late Shri Rajendra Pandey"
  ],
  place: "Mortakka, Madhya Pradesh",

  /* ---------- Three days of celebrations ----------
     tone: ivory | sand | blush | butter | sky | rose | navy | wine            */
  days: [
    { label: "Day I", date: "2027-02-08", title: "Shubh Aarambh", subtitle: "The Auspicious Beginning",
      events: [
        { name: "Mata Pujan", tone: "blush", image: "images/mata-pujan.webp",
          line: "We begin by seeking Mata Rani's blessings for the days ahead.",
          time: "8:00 AM", venue: HOME, map: HOME_MAP },
        { name: "Ganesh Pujan", tone: "sand", image: "images/ganesh-pujan.webp",
          line: "Vighnaharta comes first — Lord Ganesha is our very first guest.",
          time: "11:00 AM", venue: HOME, map: HOME_MAP }
      ] },
    { label: "Day II", date: "2027-02-09", title: "Rang, Rasam aur Raunak", subtitle: "Colours, Rituals & Revelry",
      events: [
        { name: "Yagyopavit & Mandap", tone: "ivory", image: "images/yagyopavit.webp",
          line: "The sacred thread ceremony and the consecration of the wedding mandap.",
          time: "8:00 AM", venue: VENUE, map: VENUE_MAP },
        { name: "Haldi Carnival", tone: "butter", image: "images/haldi.webp",
          line: "Wear your brightest yellow — this haldi is a full-on carnival!",
          time: "3:00 PM", venue: VENUE, map: VENUE_MAP },
        { name: "Mahila Sangeet", tone: "navy", image: "images/sangeet.webp",
          line: "Dholak, ghungroo and non-stop naach — the ladies rule the night.",
          time: "7:00 PM onwards", venue: VENUE, map: VENUE_MAP }
      ] },
    { label: "Day III", date: "2027-02-10", title: "The Grand Wedding", subtitle: "Shubh Vivah",
      events: [
        { name: "Sajana & Ring Ceremony", tone: "rose", image: "images/ring.webp",
          line: "Rings are exchanged and the promise becomes official.",
          time: "11:00 AM", venue: VENUE, map: VENUE_MAP },
        { name: "Baraat", tone: "sky", image: "images/baraat.webp",
          line: "Ghodi, band-baaja and the whole Pandey clan dancing — the Dulhe Raja rides out! Safa compulsory, dance moves optional.",
          time: "4:00 PM", venue: VENUE, map: VENUE_MAP },
        { name: "Lagan", tone: "ivory", image: "images/lagan.webp",
          line: "At the sacred hour of Godhuli Bela — seven pheras, seven vows, one forever.",
          time: "Godhuli Bela", venue: VENUE, map: VENUE_MAP },
        { name: "Grand Reception", tone: "wine", image: "images/reception.webp",
          line: "Ashirwad Samaroh & Swalpahar Bhoj — an evening of blessings and a royal feast.",
          time: "7:00 PM onwards", venue: VENUE, map: VENUE_MAP }
      ] }
  ],

  /* ---------- Main wedding details ---------- */
  wedding: {
    dateTime: "2027-02-10T18:00:00+05:30",     // countdown target (Godhuli Bela ≈ 6 PM)
    lagan: "Godhuli Bela",
    venue: VENUE,
    address: "Omkareshwar Road, Mortakka, Madhya Pradesh",
    host: "Smt. Rakhi Pandey",
    hostLine: "requests the honour of your gracious presence, along with your family, at the wedding of her son"
  },

  /* ---------- Venue map ---------- */
  mapLink: VENUE_MAP,
  mapEmbedQuery: "Bandhan Marriage Garden Mortakka",

  /* ---------- Blessings shown before the 3 days (Celebrations page) ---------- */
  mangal: {
    shloka: ["Mangalam Bhagwan Vishnuh, Mangalam Garudadhwajah,", "Mangalam Pundarikakshah, Mangalaya Tano Harih."],
    message: [
      "A wedding in our home is a festival of togetherness — every ritual carries the prayers of our elders and the love of our family.",
      "Come for the rituals, stay for the rang, and leave with memories for a lifetime."
    ],
    stats: [ { n: 3, label: "Days of Celebration" }, { n: 9, label: "Sacred Rituals" }, { n: 7, label: "Pheras · Seven Vows" } ],
    vows: "Saat phere, saat vachan — and a thousand blessings from all of you."
  },

  /* ---------- Contacts / RSVP ---------- */
  whatsappNumber: "918269767641",      // RSVP messages come to this WhatsApp number
  contacts: [
    { name: "Smt. Rakhi Pandey", phone: "+91 70002 49390" },
    { name: "Atharv Pandey",     phone: "+91 82697 67641" }
  ],

  /* ---------- Footer ---------- */
  awaiting: "Aapke aagman ki pratiksha mein — awaiting your gracious arrival",
  balManuhar: "“Mere mama ki shaadi mein zaroor-zaroor aana!”",
  balManuharBy: "— Bhanja Ekaaksh",
  hashtag: "#ApoorvWedsShivani",

  music: "music/song.mp3"      // put your song here; if missing, a soft built-in tune plays
};
