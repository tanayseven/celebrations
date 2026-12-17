import type {StreetLook} from "../../core/background"

// Christmas's street: a snowy European one, by night, drawn by
// scripts/art/european-street.py. Its houses stand on the Diwali street's footprints, a
// half-timbered house in the middle with an English cottage, a French house, an Italian
// villa, a Dutch house and an Alpine chalet either side, each named on its plaque as its
// sign would be, in its own language, whatever language the game's in. Snow lies on the
// hills in front of the old town, whose skyline has spires and stepped gables, and on the
// cobbled road
const art = "sprites/christmas/street"

const europeanStreet: StreetLook = {
  sky: "sprites/backgrounds/night-sky.svg",
  hills: `${art}/hills.svg`,
  skyline: {far: `${art}/skyline-far.svg`, near: `${art}/skyline-near.svg`},
  houses: {
    lakshmiSadan: `${art}/rose-cottage.svg`,
    thulasiMana: `${art}/maison-noel.svg`,
    deepaNiwas: `${art}/tannenhof.svg`,
    saiKrupa: `${art}/villa-stella.svg`,
    ganeshKunj: `${art}/huize-hulst.svg`,
    anandVilla: `${art}/haus-edelweiss.svg`,
  },
  // Without its wreath, garlands, fir in its window boxes or a tree behind its door, for
  // the player's own house, as the neighbours' are already decorated
  bareHouses: {
    lakshmiSadan: `${art}/bare/rose-cottage.svg`,
    thulasiMana: `${art}/bare/maison-noel.svg`,
    deepaNiwas: `${art}/bare/tannenhof.svg`,
    saiKrupa: `${art}/bare/villa-stella.svg`,
    ganeshKunj: `${art}/bare/huize-hulst.svg`,
    anandVilla: `${art}/bare/haus-edelweiss.svg`,
  },
  pots: false,
  names: {
    lakshmiSadan: "Rose Cottage",
    thulasiMana: "Maison Noël",
    deepaNiwas: "Tannenhof",
    saiKrupa: "Villa Stella",
    ganeshKunj: "Huize Hulst",
    anandVilla: "Haus Edelweiss",
  },
  // A snowy pavement of pale flags, and a road of dark cobbles with no line down it
  road: {footpath: 0x8d96b0, joint: 0x747d98, kerb: 0xa9b3cc, road: 0x3a3e50, line: 0x444a5e},
  // A brighter night than Diwali's, as moonlight off the snow lights the street up, so
  // the decorations and the families on the porches show more
  night: 0x6c76a8,
  // Snow lying pale under a frosty night
  pickerBackground: "radial-gradient(ellipse at 50% 125%, #5d6f96 0%, transparent 55%), linear-gradient(180deg, #0a1430, #16244a 60%, #22345e)",
}

export {europeanStreet}
