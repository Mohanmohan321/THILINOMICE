import card1Image from './img_card1.b64.js';
import card2Image from './img_card2.b64.js';
import card3Image from './img_card3.b64.js';
import card4Image from './img_card4.b64.js';
import card5Image from './img_card5.b64.js';

export const STORAGE_KEYS = {
  cards: 'thilinomice_cards',
  submissions: 'thilinomice_submissions',
};

export const DEFAULT_CARDS = [
  {
    id: 1,
    title: 'THE HIRED HUNT',
    description: 'Building Champion Teams without a permanent payroll',
    synopsis: 'How to get extraordinary work done through freelancers you had to go find',
    image: card1Image,
  },
  {
    id: 2,
    title: 'The Last Prototype',
    description: "From Broken Idea To Product People Can't Put Down",
    synopsis: "The product that shipped wasn't the idea - it was what survived every bad version",
    image: card2Image,
  },
  {
    id: 3,
    title: 'The Price of Rare',
    description: 'Why Charging More Was The Most Honest Thing To Do',
    synopsis: 'Value is not what you charge - it is what they would lose if you were gone',
    image: card3Image,
  },
  {
    id: 4,
    title: 'The Napkin That Shipped',
    description: 'How A Raw Idea Became A Real Business',
    synopsis: 'Every business started as something someone thought was probably stupid',
    image: card4Image,
  },
  {
    id: 5,
    title: 'The Unfair Advantage',
    description: 'How They Won Deals That Were Not Supposed To Be Theirs',
    synopsis: 'Winning is the accumulated result of decisions most people were afraid to make',
    image: card5Image,
  },
];

export function loadCards() {
  const saved = localStorage.getItem(STORAGE_KEYS.cards);
  if (!saved) return DEFAULT_CARDS;
  try {
    return JSON.parse(saved);
  } catch {
    return DEFAULT_CARDS;
  }
}
