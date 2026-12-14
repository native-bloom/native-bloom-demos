/**
 * Tree-shaped sample data for the tree multi-select demos. In an app these trees come from
 * your API (saved places, contact groups, albums). Every node needs a unique `id` and a
 * `name`; extra fields (`emoji`, `kind`) ride along and are available to custom rows and
 * search keys.
 */
import type { TreeNode } from 'react-native-tree-multi-select';

/** Saved places: city → neighborhood → place. */
export const PLACES: TreeNode[] = [
  {
    id: 'nyc',
    name: 'New York',
    emoji: '🗽',
    children: [
      {
        id: 'brooklyn',
        name: 'Brooklyn',
        emoji: '🌉',
        children: [
          { id: 'plentea', name: 'Plentea Matcha', emoji: '🍵', kind: 'cafe' },
          { id: 'kettl', name: 'Kettl Greenpoint', emoji: '🫖', kind: 'tea' },
          { id: 'neighbors', name: 'Neighbors Café', emoji: '☕️', kind: 'cafe' },
        ],
      },
      {
        id: 'queens',
        name: 'Queens',
        emoji: '🌊',
        children: [
          { id: 'rockaway', name: 'Rockaway Beach', emoji: '🏄', kind: 'beach' },
          { id: 'astoria', name: 'Astoria Park', emoji: '🌳', kind: 'park' },
        ],
      },
      {
        id: 'manhattan',
        name: 'Manhattan',
        emoji: '🏙️',
        children: [
          { id: 'leaf', name: 'Leaf & Whisk', emoji: '🍃', kind: 'cafe' },
          { id: 'skatepark', name: 'LES Skatepark', emoji: '🛹', kind: 'park' },
        ],
      },
    ],
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    emoji: '🗼',
    children: [
      {
        id: 'shibuya',
        name: 'Shibuya',
        emoji: '🚦',
        children: [
          { id: 'hojicha', name: 'Hojicha House', emoji: '🍵', kind: 'tea' },
          { id: 'ramen', name: 'Midnight Ramen', emoji: '🍜', kind: 'food' },
        ],
      },
      {
        id: 'kamakura',
        name: 'Kamakura',
        emoji: '⛩️',
        children: [
          { id: 'yuigahama', name: 'Yuigahama Beach', emoji: '🏄', kind: 'beach' },
          { id: 'mochi', name: 'Mochi Corner', emoji: '🍡', kind: 'food' },
        ],
      },
    ],
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    emoji: '🚋',
    children: [
      { id: 'pastel', name: 'Pastel Bakery', emoji: '🥐', kind: 'food' },
      { id: 'carcavelos', name: 'Carcavelos Beach', emoji: '🏄', kind: 'beach' },
    ],
  },
];

/** Friends by circle. People are leaves; circles hold people. */
export const CIRCLES: TreeNode[] = [
  {
    id: 'family',
    name: 'Family',
    emoji: '🏡',
    children: [
      { id: 'leo', name: 'Leo Lee', emoji: '🧑', person: true },
      { id: 'ryan', name: 'Ryan Lee', emoji: '👦', person: true },
      { id: 'mom', name: 'Mom', emoji: '👩', person: true },
    ],
  },
  {
    id: 'skate',
    name: 'Skate crew',
    emoji: '🛹',
    children: [
      { id: 'alex', name: 'Alex Smith', emoji: '🧑‍🎤', person: true },
      { id: 'samsam', name: 'Samsam', emoji: '🧢', person: true },
      { id: 'mika', name: 'Mika Tanaka', emoji: '🧑‍🦱', person: true },
    ],
  },
  {
    id: 'matcha',
    name: 'Matcha club',
    emoji: '🍵',
    children: [
      { id: 'jo', name: 'Jo Park', emoji: '👩‍🦰', person: true },
      { id: 'noah', name: 'Noah Diaz', emoji: '🧔', person: true },
    ],
  },
];

/** Albums holding memories (and one album inside another). */
export const ALBUMS: TreeNode[] = [
  {
    id: 'summer',
    name: 'Summer 2026',
    emoji: '☀️',
    album: true,
    children: [
      { id: 'sunrise', name: 'Rockaway sunrise', emoji: '🌅' },
      { id: 'surf', name: 'First surf lesson', emoji: '🏄' },
      { id: 'dough', name: 'Making the dough', emoji: '🍪' },
    ],
  },
  {
    id: 'cooking',
    name: 'Cooking',
    emoji: '🍳',
    album: true,
    children: [
      { id: 'giftbox', name: 'Cookie gift box', emoji: '🎁' },
      {
        id: 'matcha-album',
        name: 'Matcha experiments',
        emoji: '🍵',
        album: true,
        children: [{ id: 'latte', name: 'Iced latte, attempt 3', emoji: '🧋' }],
      },
    ],
  },
  {
    id: 'skating',
    name: 'Skating',
    emoji: '🛹',
    album: true,
    children: [{ id: 'kickflip', name: 'Alex’s first kickflip', emoji: '🤸' }],
  },
];
