export const OUTFIT_SETS = [
  {
    id: 'default',
    name: 'Classic Explorers',
    unlockHint: 'Available from start',
    soufiane: { topColor: '#2b8a88', pantsColor: '#32384d', shoeColor: '#221c28', accessory: 'none' },
    marwa: { topColor: '#ff7eb3', pantsColor: '#cdb4db', shoeColor: '#43281f', accessory: 'ribbon' }
  },
  {
    id: 'cozy_couple',
    name: 'Cozy Couple',
    unlockHint: 'Available from start',
    soufiane: { topColor: '#d97757', pantsColor: '#4a3f5c', shoeColor: '#3b231b', accessory: 'scarf' },
    marwa: { topColor: '#f4a261', pantsColor: '#5c4b6b', shoeColor: '#3b231b', accessory: 'scarf' }
  },
  {
    id: 'spring_garden',
    name: 'Spring Garden',
    unlockHint: 'Complete Stage 2 or Flower Picking',
    soufiane: { topColor: '#58b368', pantsColor: '#6b4235', shoeColor: '#43281f', accessory: 'crown' },
    marwa: { topColor: '#a8e6cf', pantsColor: '#ffd166', shoeColor: '#6b4235', accessory: 'crown' }
  },
  {
    id: 'moonlight',
    name: 'Moonlight',
    unlockHint: 'Complete Stage 3 or Fishing',
    soufiane: { topColor: '#3a5a99', pantsColor: '#1b263b', shoeColor: '#0d1b2a', accessory: 'bracelet' },
    marwa: { topColor: '#70a1ff', pantsColor: '#2b213a', shoeColor: '#1b263b', accessory: 'bracelet' }
  },
  {
    id: 'adventure_partners',
    name: 'Adventure Partners',
    unlockHint: 'Complete a Side Quest or Butterfly Chase',
    soufiane: { topColor: '#b5835a', pantsColor: '#3d2820', shoeColor: '#221c28', accessory: 'backpack' },
    marwa: { topColor: '#e07a5f', pantsColor: '#3d405b', shoeColor: '#3b231b', accessory: 'backpack' }
  },
  {
    id: 'heartlight_royal',
    name: 'Heartlight Royal',
    unlockHint: 'Complete Chapter 1',
    soufiane: { topColor: '#9b5de5', pantsColor: '#2b213a', shoeColor: '#ffd166', accessory: 'heartpin' },
    marwa: { topColor: '#ff5c8d', pantsColor: '#fff6e5', shoeColor: '#ffd166', accessory: 'heartpin' }
  },
  {
    id: 'winter_together',
    name: 'Winter Together',
    unlockHint: 'Win Memory Match or Hide & Seek',
    soufiane: { topColor: '#48a9e6', pantsColor: '#e8dff5', shoeColor: '#43281f', accessory: 'scarf' },
    marwa: { topColor: '#ff9ebb', pantsColor: '#fff6e5', shoeColor: '#6b4235', accessory: 'scarf' }
  }
];

export const CUSTOM_OPTIONS = {
  hairStyle: [
    { id: 'spiky', label: 'Spiky / Textured' },
    { id: 'long', label: 'Long Flowing' },
    { id: 'curly', label: 'Cozy Curls' },
    { id: 'bob', label: 'Neat Bob' }
  ],
  hairColor: [
    { id: '#3d2820', label: 'Chestnut' },
    { id: '#2a1b18', label: 'Espresso' },
    { id: '#1b1624', label: 'Midnight' },
    { id: '#b5835a', label: 'Warm Caramel' },
    { id: '#a88beb', label: 'Dreamy Lavender' }
  ],
  topColor: [
    { id: '#2b8a88', label: 'Teal' },
    { id: '#ff7eb3', label: 'Pastel Pink' },
    { id: '#70a1ff', label: 'Sky Blue' },
    { id: '#58b368', label: 'Meadow Green' },
    { id: '#a88beb', label: 'Soft Lavender' },
    { id: '#ffd166', label: 'Golden Sun' }
  ],
  pantsColor: [
    { id: '#32384d', label: 'Slate' },
    { id: '#cdb4db', label: 'Lavender' },
    { id: '#6b4235', label: 'Wood Brown' },
    { id: '#fff6e5', label: 'Warm Cream' },
    { id: '#2b213a', label: 'Night Ink' }
  ],
  shoeColor: [
    { id: '#221c28', label: 'Charcoal' },
    { id: '#43281f', label: 'Leather' },
    { id: '#ffd166', label: 'Gold' },
    { id: '#ff7eb3', label: 'Rose' }
  ],
  accessory: [
    { id: 'none', label: 'None' },
    { id: 'ribbon', label: 'Pastel Ribbon' },
    { id: 'crown', label: 'Flower Crown' },
    { id: 'scarf', label: 'Cozy Scarf' },
    { id: 'backpack', label: 'Mini Backpack' },
    { id: 'bracelet', label: 'Star Bracelet' },
    { id: 'heartpin', label: 'Heartlight Pin' }
  ],
  hat: [
    { id: 'none', label: 'No Hat' },
    { id: 'beanie', label: 'Cozy Beanie' },
    { id: 'beret', label: 'Artist Beret' },
    { id: 'straw', label: 'Sun Straw Hat' }
  ]
};
