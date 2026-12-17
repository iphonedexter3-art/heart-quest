export const QUEST_DEFS = [
  {
    id: 'mq_s1',
    stage: 1,
    category: 'main',
    title: 'The Quiet Meadow',
    description: 'Collect 3 glowing hearts, read the sign, and meet the little meadow creature.',
    objective: 'Meet the Creature after 3 hearts',
    target: 4,
    reward: 'The Meadow Memory + Our Little Home'
  },
  {
    id: 'mq_s2',
    stage: 2,
    category: 'main',
    title: 'The Whispering Forest',
    description: 'Gather 3 fireflies, awaken the 2 ancient forest stones, and find the hidden flower.',
    objective: 'Open the forest passage',
    target: 5,
    reward: 'The Forest Memory'
  },
  {
    id: 'mq_s3',
    stage: 3,
    category: 'main',
    title: 'The Moonlit Lake',
    description: 'Collect 3 lantern fragments, light the lanterns, repair the boat, and find Map Fragment II.',
    objective: 'Cross the lake & find Map Fragment II',
    target: 5,
    reward: 'The Moonlight Memory'
  },
  {
    id: 'mq_s4',
    stage: 4,
    category: 'main',
    title: 'The Garden of Wishes',
    description: 'Find 4 wish flowers, restore the central fountain, and awaken all 4 flower statues.',
    objective: 'Open the Heartlight Shrine entrance',
    target: 5,
    reward: 'The Garden Memory'
  },
  {
    id: 'mq_s5',
    stage: 5,
    category: 'main',
    title: 'The Heartlight Shrine',
    description: 'Place the 4 memories on the pedestals and awaken the Heartlight together.',
    objective: 'Awaken the Heartlight',
    target: 5,
    reward: 'Heartlight Restored ❤️'
  },
  {
    id: 'sq_moment',
    stage: 0,
    category: 'side',
    title: 'Together Is Better',
    description: 'Share a hug, kiss, or hold hands between Soufiane and Marwa.',
    objective: 'Share an affectionate interaction',
    target: 1,
    reward: 'Heartfelt Bond'
  },
  {
    id: 'sq_flower_marwa',
    stage: 2,
    category: 'side',
    title: 'A Flower for Marwa',
    description: 'Find a glowing flower and gift it to Marwa using Give Flower.',
    objective: 'Give a flower to Marwa',
    target: 1,
    reward: 'Spring Garden Outfit'
  },
  {
    id: 'sq_dock',
    stage: 3,
    category: 'side',
    title: 'Lanterns on the Water',
    description: 'Sit together on a bench or dock to watch the twilight.',
    objective: 'Use Sit Together near a bench/dock',
    target: 1,
    reward: 'Quiet Twilight'
  },
  {
    id: 'sq_pet_treat',
    stage: 0,
    category: 'side',
    title: 'The Hungry Little Friend',
    description: 'Feed Mochi a Starlight Berry from the Pet menu.',
    objective: 'Feed your pet companion',
    target: 1,
    reward: 'Flower Crown (Pet)'
  },
  {
    id: 'sq_home_decor',
    stage: 0,
    category: 'side',
    title: 'A Home of Our Own',
    description: 'Visit Our Little Home and place or move a piece of furniture.',
    objective: 'Decorate Our Little Home',
    target: 1,
    reward: 'Warm Floor Lamp'
  },
  {
    id: 'sq_butterflies',
    stage: 0,
    category: 'side',
    title: 'The Butterfly Collector',
    description: 'Play Butterfly Chase and discover 3 different butterfly species.',
    objective: 'Catch 3 unique butterfly species',
    target: 3,
    reward: 'Adventure Partners Outfit'
  },
  {
    id: 'sq_letter',
    stage: 0,
    category: 'side',
    title: 'A Letter from the Past',
    description: 'Read the Old Keeper’s Letter together.',
    objective: 'Use Read Letter Together',
    target: 1,
    reward: 'Island Lore'
  }
];

export class QuestManager {
  constructor() {
    this.state = {};
    this.reset();
  }

  reset(savedQuests = null) {
    this.state = {};
    for (const q of QUEST_DEFS) {
      const s = savedQuests && savedQuests[q.id];
      this.state[q.id] = {
        progress: s ? Number(s.progress) || 0 : 0,
        completed: Boolean(s && s.completed)
      };
    }
  }

  getActiveStageQuest(stageNum) {
    const q = QUEST_DEFS.find((d) => d.category === 'main' && d.stage === stageNum) || QUEST_DEFS[0];
    return { def: q, state: this.state[q.id] };
  }

  updateProgress(id, value) {
    const def = QUEST_DEFS.find((q) => q.id === id);
    if (!def) return false;
    const st = this.state[id];
    if (st.completed) return false;
    st.progress = Math.min(def.target, value);
    if (st.progress >= def.target) {
      st.completed = true;
      return def;
    }
    return false;
  }

  completeStageQuest(stageNum) {
    const q = QUEST_DEFS.find((d) => d.category === 'main' && d.stage === stageNum);
    if (!q) return false;
    return this.updateProgress(q.id, q.target);
  }

  exportState() {
    return JSON.parse(JSON.stringify(this.state));
  }
}
