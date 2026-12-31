import { StarData } from '../types';

/**
 * Built-in starter dataset (approximate literature values relative to LSR, km/s)
 * so the Toomre diagram renders immediately before a visitor provides a Gemini API key.
 */
export const STARTER_NAMED_STARS: StarData[] = [
  { id: 'starter-named-0', name: 'The Sun (Sol)', u: 11.1, v: 12.24, w: 7.25, type: 'named_stars' },
  { id: 'starter-named-1', name: 'Arcturus', u: -25.0, v: -115.0, w: -3.0, type: 'named_stars' },
  { id: 'starter-named-2', name: 'Alpha Centauri A', u: -29.0, v: 1.5, w: 13.5, type: 'named_stars' },
  { id: 'starter-named-3', name: "Barnard's Star", u: -140.0, v: 4.5, w: 19.0, type: 'named_stars' },
  { id: 'starter-named-4', name: 'Betelgeuse', u: -19.0, v: -8.0, w: 2.0, type: 'named_stars' },
  { id: 'starter-named-5', name: 'Deneb', u: 14.0, v: -4.0, w: 1.0, type: 'named_stars' },
  { id: 'starter-named-6', name: 'Vega', u: -16.0, v: -6.0, w: -8.0, type: 'named_stars' },
  { id: 'starter-named-7', name: 'Proxima Centauri', u: -29.4, v: 1.5, w: 13.8, type: 'named_stars' },
  { id: 'starter-named-8', name: "Kapteyn's Star", u: 21.0, v: -288.0, w: -52.0, type: 'named_stars' },
  { id: 'starter-named-9', name: 'Sirius A', u: 14.2, v: 0.3, w: -12.1, type: 'named_stars' },
  { id: 'starter-named-10', name: 'Rigel', u: -16.0, v: -9.0, w: -4.0, type: 'named_stars' },
  { id: 'starter-named-11', name: 'Altair', u: -30.5, v: -11.0, w: -1.5, type: 'named_stars' },
  { id: 'starter-named-12', name: 'Fomalhaut', u: -5.8, v: -8.3, w: -11.1, type: 'named_stars' },
  { id: 'starter-named-13', name: 'Aldebaran', u: -48.0, v: -17.0, w: -18.0, type: 'named_stars' },
  { id: 'starter-named-14', name: 'Pollux', u: -15.5, v: 5.5, w: -26.0, type: 'named_stars' },
  { id: 'starter-named-15', name: 'Spica', u: -2.0, v: -6.0, w: -7.0, type: 'named_stars' },
  { id: 'starter-named-16', name: 'Antares', u: -8.0, v: -17.0, w: -7.0, type: 'named_stars' },
  { id: 'starter-named-17', name: 'Canopus', u: -19.0, v: -12.0, w: -8.0, type: 'named_stars' },
  { id: 'starter-named-18', name: 'Capella', u: -36.0, v: -15.0, w: -9.0, type: 'named_stars' },
];

export const STARTER_LOCAL_STARS: StarData[] = [
  { id: 'starter-local-0', name: '61 Cygni A', u: -93.0, v: -53.0, w: -8.0, type: 'local' },
  { id: 'starter-local-1', name: 'Tau Ceti', u: 19.0, v: 29.0, w: 12.0, type: 'local' },
  { id: 'starter-local-2', name: 'Epsilon Eridani', u: -3.0, v: 7.0, w: -20.0, type: 'local' },
  { id: 'starter-local-3', name: 'Epsilon Indi', u: -78.0, v: -39.0, w: 2.0, type: 'local' },
  { id: 'starter-local-4', name: 'Groombridge 1830', u: 263.0, v: -151.0, w: -18.0, type: 'local' },
  { id: 'starter-local-5', name: 'Wolf 359', u: -53.0, v: -44.0, w: -19.0, type: 'local' },
  { id: 'starter-local-6', name: 'Lalande 21185', u: -46.0, v: -53.0, w: -74.0, type: 'local' },
  { id: 'starter-local-7', name: 'Ross 128', u: -3.0, v: -33.0, w: -10.0, type: 'local' },
  { id: 'starter-local-8', name: 'Luyten 726-8', u: -42.0, v: -19.0, w: -24.0, type: 'local' },
  { id: 'starter-local-9', name: 'Procyon A', u: -4.0, v: -9.0, w: -18.0, type: 'local' },
  { id: 'starter-local-10', name: 'Sigma Draconis', u: -36.0, v: 36.0, w: -10.0, type: 'local' },
  { id: 'starter-local-11', name: 'Eta Cassiopeiae A', u: -30.0, v: -23.0, w: -17.0, type: 'local' },
  { id: 'starter-local-12', name: 'Delta Pavonis', u: -50.0, v: -21.0, w: -17.0, type: 'local' },
  { id: 'starter-local-13', name: '82 Eridani', u: -76.0, v: -85.0, w: -35.0, type: 'local' },
  { id: 'starter-local-14', name: 'HD 140283', u: -245.0, v: -206.0, w: -46.0, type: 'local' },
];

export const STARTER_PLEIADES_STARS: StarData[] = [
  { id: 'starter-m45-0', name: 'Alcyone', u: -6.5, v: -27.5, w: -14.2, type: 'pleiades' },
  { id: 'starter-m45-1', name: 'Atlas', u: -6.8, v: -28.0, w: -13.9, type: 'pleiades' },
  { id: 'starter-m45-2', name: 'Electra', u: -6.2, v: -27.2, w: -14.5, type: 'pleiades' },
  { id: 'starter-m45-3', name: 'Maia', u: -6.9, v: -27.8, w: -14.1, type: 'pleiades' },
  { id: 'starter-m45-4', name: 'Merope', u: -6.4, v: -28.3, w: -13.7, type: 'pleiades' },
  { id: 'starter-m45-5', name: 'Taygeta', u: -7.1, v: -27.4, w: -14.4, type: 'pleiades' },
];

export const STARTER_NYX_STARS: StarData[] = [
  { id: 'starter-nyx-0', name: 'Nyx Ref 1', u: 120.0, v: -130.0, w: 40.0, type: 'nyx' },
  { id: 'starter-nyx-1', name: 'Nyx Ref 2', u: 138.0, v: -118.0, w: -22.0, type: 'nyx' },
  { id: 'starter-nyx-2', name: 'Nyx Ref 3', u: 105.0, v: -142.0, w: 58.0, type: 'nyx' },
  { id: 'starter-nyx-3', name: 'Nyx Ref 4', u: 148.0, v: -125.0, w: 12.0, type: 'nyx' },
  { id: 'starter-nyx-4', name: 'Nyx Ref 5', u: 112.0, v: -112.0, w: -35.0, type: 'nyx' },
];

export const STARTER_OMEGA_STARS: StarData[] = [
  { id: 'starter-omg-0', name: 'NGC 5139 Ref 1', u: -82.0, v: -215.0, w: -68.0, type: 'omega_centauri' },
  { id: 'starter-omg-1', name: 'NGC 5139 Ref 2', u: -95.0, v: -228.0, w: -54.0, type: 'omega_centauri' },
  { id: 'starter-omg-2', name: 'NGC 5139 Ref 3', u: -70.0, v: -206.0, w: -79.0, type: 'omega_centauri' },
  { id: 'starter-omg-3', name: 'NGC 5139 Ref 4', u: -88.0, v: -222.0, w: -61.0, type: 'omega_centauri' },
  { id: 'starter-omg-4', name: 'NGC 5139 Ref 5', u: -76.0, v: -234.0, w: -72.0, type: 'omega_centauri' },
];
