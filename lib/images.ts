/**
 * Every id below was individually verified against the Unsplash CDN and
 * reviewed for tone: dark, editorial, macro or architectural. Keeping them in
 * one place means art direction is a single-file change.
 */

const CDN = 'https://images.unsplash.com/'

export function photo(id: string, width = 1600, quality = 72): string {
  return `${CDN}${id}?auto=format&fit=crop&w=${width}&q=${quality}`
}

export const IMAGES = {
  // Atmosphere / architecture
  diningRoomNoir: 'photo-1469234496837-d0101f54be3e',
  interiorWarm: 'photo-1592494804071-faea15d93a8a',
  interiorLanterns: 'photo-1590846406792-0adc7f938f1d',
  interiorTables: 'photo-1552960226-639240203497',
  interiorGreen: 'photo-1602232037779-30b01ac3c457',
  interiorDusk: 'photo-1531973968078-9bb02785f13d',
  barNoir: 'photo-1661422586023-681ea60507e2',
  barBulbs: 'photo-1543007630-9710e4a00a20',
  diningWindow: 'photo-1550966871-3ed3cdb5ed0c',
  interiorAmber: 'photo-1552566626-52f8b828add9',

  // Fire & kitchen
  flamePan: 'photo-1670819916552-67698b1c86ae',
  flameKitchen: 'photo-1695512937087-859dc39418bb',
  woodFire: 'photo-1706011465964-7a226eea129a',
  chefFlame: 'photo-1600565193348-f74bd3c7ccdf',

  // Craft / hands / plating
  chefPlatingLamps: 'photo-1577219491135-ce391730fb2c',
  chefPlatingNoir: 'photo-1663530761401-15eefb544889',
  platingSauce: 'photo-1676471926534-d5c9771909fa',
  platingHands: 'photo-1621494268492-d01b98eba7e4',
  platingBowl: 'photo-1643879397174-4f10ac503566',

  // Dishes
  dishTruffleBoard: 'photo-1606419093310-d5ef610cc381',
  dishGreenNoir: 'photo-1623073284788-0d846f75e329',
  dishScallopWood: 'photo-1529543544282-ea669407fca3',
  dishLambPan: 'photo-1625604086816-4bfaf603e842',
  dishRoastNoir: 'photo-1625604087024-7fb428fc4626',
  dishDuckPuree: 'photo-1574969884448-fe5bce3d0d51',
  dishLambPlate: 'photo-1558199141-391d935676f0',
  dishEditorialA: 'photo-1616671285410-2a676a9a433d',
  dishEditorialB: 'photo-1616671276441-2f2c277b8bf9',
  dishBeef: 'photo-1676471912422-defa79bd178c',
  dishSalmonNoir: 'photo-1519708227418-c8fd9a32b7a2',
  dishServed: 'photo-1414235077428-338989a2e8c0',
  dishGardenNoir: 'photo-1540189549336-e6e99c3679fe',
  dishPasta: 'photo-1556761223-4c4282c73f77',

  // Desserts
  dessertNoir: 'photo-1590741664176-7fbd7e2592a0',
  dessertChocolateStack: 'photo-1458253756247-1e4ed949191b',
  dessertRaspberry: 'photo-1629272040444-2f7553ec7466',
  dessertCake: 'photo-1484300681262-5cca666b0954',
  dessertCaramel: 'photo-1551024506-0bccd828d307',
  dessertBerry: 'photo-1565958011703-44f9829ba187',

  // Ingredients
  truffles: 'photo-1608796736285-c6be4429932e',
  saffronDark: 'photo-1615885108069-7d5bef9a7e22',
  saffronLit: 'photo-1613549026666-73c9c9083c62',
  spicesDark: 'photo-1550807014-1236e91b92d4',
  oliveOil: 'photo-1474979266404-7eaacbcd87c5',
  chocolateTruffles: 'photo-1549007994-cb92caebd54b',
  citrusNoir: 'photo-1549614614-bf52db337b9e',

  // Drinks
  cocktailNoir: 'photo-1514362545857-3bc16c4c7d1b',
  cocktailPour: 'photo-1470337458703-46ad1756a187',
  cocktailAmber: 'photo-1536935338788-846bb9981813',
  cocktailLayered: 'photo-1610515660473-c11d4f3f7d37',
  cocktailPair: 'photo-1655917080333-ab794719f842',
  winePour: 'photo-1553361371-9b22f78e8b1d',
  coffee: 'photo-1511920170033-f8396924c348',
} as const

export type ImageKey = keyof typeof IMAGES

/** Resolve a curated key to a sized, format-negotiated CDN url. */
export function img(key: ImageKey, width = 1600, quality = 72): string {
  return photo(IMAGES[key], width, quality)
}
