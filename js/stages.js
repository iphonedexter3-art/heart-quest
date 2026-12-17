export const CHAPTERS = [
  {
    id: 1,
    title: 'CHAPTER 1: THE BEGINNING OF FOREVER',
    subtitle: 'Restore the Heartlight across five handcrafted stages.',
    status: 'AVAILABLE',
    locked: false
  },
  {
    id: 2,
    title: 'CHAPTER 2: OUR NEXT ADVENTURE',
    subtitle: 'COMING IN A FUTURE UPDATE',
    status: 'UNDER DEVELOPMENT',
    locked: true
  }
];

export const STAGE_DEFS = [
  {
    num: 1,
    id: 'stage1',
    title: 'The Quiet Meadow',
    subtitle: 'A peaceful beginning',
    icon: '🌸',
    theme: 'morning',
    ambient: 'meadow',
    reward: 'The Meadow Memory',
    cols: 44,
    rows: 26,
    spawnSoufiane: { x: 112, y: 214 },
    spawnMarwa: { x: 132, y: 218 },
    introLines: [
      { speaker: 'Narrator', expr: 'neutral', text: 'A gentle breeze carries cherry blossoms across a quiet, forgotten island...' },
      { speaker: 'Soufiane', expr: 'happy', text: 'Whoa, look at this place! That mysterious letter wasn’t kidding—it’s like a secret storybook.' },
      { speaker: 'Marwa', expr: 'teasing', text: 'Careful, explorer. Let’s read that wooden sign before you wander into a pond.' }
    ]
  },
  {
    num: 2,
    id: 'stage2',
    title: 'The Whispering Forest',
    subtitle: 'Shadows, fireflies & ancient stones',
    icon: '🌳',
    theme: 'forest',
    ambient: 'forest',
    reward: 'The Forest Memory',
    cols: 38,
    rows: 28,
    spawnSoufiane: { x: 64, y: 224 },
    spawnMarwa: { x: 48, y: 226 },
    introLines: [
      { speaker: 'Marwa', expr: 'surprised', text: 'Look at those glowing mushrooms... and the fireflies! The whole forest feels like it’s listening.' },
      { speaker: 'Soufiane', expr: 'happy', text: 'Ooh, ancient forest stones! Let’s see if waking them up opens the path ahead.' }
    ]
  },
  {
    num: 3,
    id: 'stage3',
    title: 'The Moonlit Lake',
    subtitle: 'Under the same moon, every forgotten memory finds its reflection.',
    icon: '🌙',
    theme: 'twilight',
    ambient: 'lake',
    reward: 'The Moonlight Memory',
    cols: 40,
    rows: 28,
    spawnSoufiane: { x: 76, y: 224 },
    spawnMarwa: { x: 58, y: 226 },
    introLines: [
      { speaker: 'Soufiane', expr: 'happy', text: 'Whoa... look at the moon reflecting on the water. And those floating lanterns!' },
      { speaker: 'Marwa', expr: 'blush', text: 'Each lantern holds a forgotten wish. Let’s fix that little boat and cross the lake together.' }
    ]
  },
  {
    num: 4,
    id: 'stage4',
    title: 'The Garden of Wishes',
    subtitle: 'Every little wish leaves a light behind.',
    icon: '🌷',
    theme: 'garden',
    ambient: 'garden',
    reward: 'The Garden Memory',
    cols: 40,
    rows: 28,
    spawnSoufiane: { x: 86, y: 344 },
    spawnMarwa: { x: 66, y: 346 },
    introLines: [
      { speaker: 'Marwa', expr: 'neutral', text: 'This must be the Garden of Wishes... The fountain has gone dry, and the statues are asleep.' },
      { speaker: 'Soufiane', expr: 'happy', text: 'Good thing we’re a team. Let’s bring the flowers and the fountain back to life!' }
    ]
  },
  {
    num: 5,
    id: 'stage5',
    title: 'The Heartlight Shrine',
    subtitle: 'Every light you found has been leading you here.',
    icon: '❤️',
    theme: 'sunset',
    ambient: 'shrine',
    reward: 'Heartlight Restored',
    cols: 40,
    rows: 30,
    spawnSoufiane: { x: 320, y: 424 },
    spawnMarwa: { x: 298, y: 428 },
    introLines: [
      { speaker: 'Guardian', expr: 'neutral', text: 'Welcome, Soufiane and Marwa. You have carried every forgotten memory up the mountain.' },
      { speaker: 'Guardian', expr: 'happy', text: 'Place the four memories upon the pedestals around the courtyard, then awaken the Heartlight together.' }
    ]
  }
];

export function getStageDef(stageNum) {
  return STAGE_DEFS.find((s) => s.num === stageNum) || STAGE_DEFS[0];
}
