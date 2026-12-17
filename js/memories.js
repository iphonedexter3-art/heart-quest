export const MEMORY_PAGES = [
  {
    id: 'The Meadow Memory',
    stage: 1,
    title: 'The Quiet Meadow — Our First Adventure',
    narrative: 'A gentle morning breeze welcomed Soufiane and Marwa to the forgotten island. Reading the old wooden sign together, they met a tiny glowing creature who trusted them with the first piece of the map.',
    quote: '“Careful, explorer. Let’s read that wooden sign before you wander into a pond.” — Marwa',
    item: 'Map Fragment I',
    sticker: '🌸',
    palette: ['#70c5ff', '#6ab04c', '#ff9ebb']
  },
  {
    id: 'The Forest Memory',
    stage: 2,
    title: 'The Whispering Forest — A Little Flower for You',
    narrative: 'Beneath purple-green canopies and glowing mushrooms, they awakened the ancient forest stones. Deep in a quiet clearing, Soufiane found a luminous blossom and tucked it beside Marwa’s ribbon.',
    quote: '“Hey Marwa, look at this glowing blossom. Here—it matches your ribbon.” — Soufiane',
    item: 'Whisper Blossom',
    sticker: '🌿',
    palette: ['#2d6a4f', '#3b2d4a', '#ffd166']
  },
  {
    id: 'The Moonlight Memory',
    stage: 3,
    title: 'The Moonlit Lake — Under the Same Moon',
    narrative: 'Twilight turned the lake into a mirror of stars. After lighting the floating lanterns and repairing the little wooden boat, they sat on the dock watching warm wishes drift across the water.',
    quote: '“Honestly, sitting here with you beats any map fragment.” — Soufiane',
    item: 'Lantern Wish',
    sticker: '🌙',
    palette: ['#1b3b6f', '#70a1ff', '#ffd166']
  },
  {
    id: 'The Garden Memory',
    stage: 4,
    title: 'The Garden of Wishes — Where Everything Bloomed Again',
    narrative: 'With four Wish Flowers and a restored fountain, the overgrown garden burst back into color. Walking beneath the blooming flower arch together opened the way to the island’s heart.',
    quote: '“Look how everything blooms when we walk through it together.” — Marwa',
    item: 'Garden Photograph',
    sticker: '🌷',
    palette: ['#ff9ebb', '#7bed9f', '#fff6e5']
  },
  {
    id: 'Heartlight Restored',
    stage: 5,
    title: 'The Heartlight Shrine — Our World Came Alive',
    narrative: 'Placing all four memories onto the ancient pedestals awakened the Heartlight. Golden and pink light swept across the island, proving the magic was simply waiting for the right two people.',
    quote: '“Perhaps the magic was never lost. Perhaps it was simply waiting for you.” — Guardian',
    item: 'Miniature Heartlight',
    sticker: '❤️',
    palette: ['#ff5c8d', '#ffd166', '#a88beb']
  },
  {
    id: 'Under the Same Stars',
    stage: 5,
    title: 'The Starfall Observatory — Under the Same Stars',
    narrative: 'High above the misty twilight peaks, Soufiane and Marwa aligned the brass telescope and traced the forgotten Constellation of Two Hearts. As a bright shooting star crossed the sky, they made a wish together.',
    quote: '“Two lights. One sky. A thousand little wishes.” — Starfall Highlands',
    item: 'Zenith Star Shard',
    sticker: '🌌',
    palette: ['#181e4a', '#a88beb', '#ffd166']
  }
];

export function drawMemoryIllustration(canvas, page, unlocked) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (!unlocked) {
    ctx.fillStyle = '#2b213a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4a3f5c';
    ctx.fillRect(w / 2 - 14, h / 2 - 14, 28, 28);
    ctx.fillStyle = '#cfc7dc';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('🔒', w / 2, h / 2 + 7);
    return;
  }

  const [sky, ground, accent] = page.palette;
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.62);
  ctx.fillStyle = ground;
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // Stage-unique silhouette art
  ctx.fillStyle = accent;
  if (page.stage === 1) {
    ctx.fillRect(24, 20, 26, 20); // cherry tree
    ctx.fillStyle = '#6b4235';
    ctx.fillRect(34, 40, 6, 18);
  } else if (page.stage === 2) {
    ctx.fillRect(40, 30, 4, 4);
    ctx.fillRect(110, 22, 4, 4);
    ctx.fillRect(140, 40, 4, 4);
  } else if (page.stage === 3) {
    ctx.fillRect(120, 14, 16, 16); // moon
    ctx.fillRect(45, 52, 8, 8); // lantern
    ctx.fillRect(92, 56, 8, 8);
  } else if (page.stage === 4) {
    ctx.fillRect(w / 2 - 16, 36, 32, 24); // fountain
  } else {
    ctx.fillRect(w / 2 - 10, 24, 20, 18); // heartlight
  }

  // Soufiane & Marwa standing together
  ctx.fillStyle = '#2b8a88';
  ctx.fillRect(w / 2 - 16, h * 0.56, 8, 14);
  ctx.fillStyle = '#ff7eb3';
  ctx.fillRect(w / 2 + 8, h * 0.56, 8, 14);
  ctx.fillStyle = '#f4c7a1';
  ctx.fillRect(w / 2 - 16, h * 0.48, 8, 8);
  ctx.fillRect(w / 2 + 8, h * 0.48, 8, 8);
}
