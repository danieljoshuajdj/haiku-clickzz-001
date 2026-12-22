export const invitation = {
  theme: "Sacred Royalty",
  edition: "Pastel Royal Edition",
  child: {
    name: "Isabella Grace",
    family: "The Bennett Family",
    parents: "Mr. & Mrs. Alexander and Marie Bennett",
    household: "Alexander · Marie · Isabella Grace · Julian",
    signature: "With love, Isabella",
  },
  eyebrow: "You Are Lovingly Invited to Celebrate",
  celebration: "The First Holy Communion",
  date: {
    dayName: "Sunday",
    dayNumber: "17",
    ordinalLine: "Sunday, the Seventeenth of May",
    month: "May",
    year: "2026",
    yearWords: "Two Thousand and Twenty-Six",
    timeWords: "at Ten O’Clock in the Morning",
    timeLabel: "Holy Mass & First Communion",
    isoStart: "20260517T140000Z",
    isoEnd: "20260517T170000Z",
    isoLocal: "2026-05-17T10:00:00-04:00",
  },
  scripture: {
    text: "I am the living bread that came down from heaven; whoever eats this bread will live forever.",
    reference: "John 6 · 51",
    note:
      "On this blessed morning, the Bread of Angels will be placed for the very first time into the hands of our beloved daughter.",
  },
  church: {
    name: "St. Michael the Archangel",
    kind: "Catholic Church · Savannah, Georgia",
    addressLines: ["124 Rosewood Avenue", "Savannah, Georgia 31401"],
    mapQuery:
      "St. Michael the Archangel Church, 124 Rosewood Avenue, Savannah, Georgia 31401",
  },
  reception: {
    name: "The Rosewood Garden Room",
    addressLines: ["45 Magnolia Lane", "Savannah, Georgia 31401"],
    time: "Twelve O’Clock Noon",
  },
  rsvpNote: "Kindly reply by the Third of May so we may prepare a place for you.",
  closing: {
    verse: "“As for me and my house, we will serve the Lord.”",
    verseReference: "Joshua 24 : 15",
  },
} as const

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  invitation.church.mapQuery,
)}`
