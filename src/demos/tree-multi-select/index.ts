import type { LibraryDefinition } from '../types';
import { CustomCheckboxDemo } from './demos/custom-checkbox';
import { CustomRowsDemo } from './demos/custom-rows';
import { DragReorderDemo } from './demos/drag-reorder';
import { DragRulesDemo } from './demos/drag-rules';
import { ExpandCollapseDemo } from './demos/expand-collapse';
import { OrganizeAlbumsDemo } from './demos/organize-albums';
import { SearchDemo } from './demos/search';
import { SelectionControlsDemo } from './demos/selection-controls';
import { SelectionPropagationDemo } from './demos/selection-propagation';
import { ShareAlbumDemo } from './demos/share-album';
import { TreeViewDemo } from './demos/tree-view';

export const treeMultiSelect: LibraryDefinition = {
  slug: 'tree-multi-select',
  name: 'Tree Multi Select',
  packageName: 'react-native-tree-multi-select',
  tagline: 'A fast checkbox tree with search and drag-and-drop.',
  description:
    'A tree view on FlashList where checking a parent ticks its children and half-ticks its parents. Expand, select and search through a ref, swap in your own checkbox, arrow or whole row, and long-press to drag nodes to reorder or nest them, with rules for where they may land.',
  emoji: '🌳',
  color: '#EAF7EE',
  category: 'Components',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/JairajJangle/react-native-tree-multi-select',
      icon: 'github',
    },
    {
      label: 'Docs',
      url: 'https://github.com/JairajJangle/react-native-tree-multi-select#readme',
      icon: 'docs',
    },
  ],
  install: ['react-native-tree-multi-select', '@shopify/flash-list', '@expo/vector-icons'],
  setup:
    'Give the tree a parent with a fixed height (it is a FlashList). Outside Expo, install react-native-vector-icons instead of @expo/vector-icons.',
  demos: [
    {
      slug: 'tree-view',
      title: 'Tree view',
      emoji: '🌳',
      level: 'basic',
      kind: 'showcase',
      description: 'Saved places by city and neighborhood, with checkboxes that tick whole branches.',
      component: TreeViewDemo,
    },
    {
      slug: 'selection-propagation',
      title: 'Selection propagation',
      emoji: '🔁',
      level: 'basic',
      kind: 'showcase',
      description: 'Choose whether ticking a node reaches its children, its parents, both or neither.',
      component: SelectionPropagationDemo,
    },
    {
      slug: 'expand-collapse',
      title: 'Expand and collapse',
      emoji: '📂',
      level: 'basic',
      kind: 'isolated',
      description: 'Open and close the whole tree or one branch from code.',
      component: ExpandCollapseDemo,
    },
    {
      slug: 'search',
      title: 'Search the tree',
      emoji: '🔍',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Filter the tree as you type and select only the matching places.',
      component: SearchDemo,
    },
    {
      slug: 'selection-controls',
      title: 'Selection controls',
      emoji: '☑️',
      level: 'intermediate',
      kind: 'isolated',
      description: 'Select all, clear, or pick a set of places from code, with a live count.',
      component: SelectionControlsDemo,
    },
    {
      slug: 'custom-checkbox',
      title: 'Custom checkbox and arrow',
      emoji: '🎨',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Your own checkbox and a rotating chevron in place of the built-in ones.',
      component: CustomCheckboxDemo,
    },
    {
      slug: 'custom-rows',
      title: 'Custom rows',
      emoji: '🧩',
      level: 'intermediate',
      kind: 'showcase',
      description: 'Whole rows of your own, with emoji tiles and item counts.',
      component: CustomRowsDemo,
    },
    {
      slug: 'drag-reorder',
      title: 'Drag to reorder',
      emoji: '✋',
      level: 'advanced',
      kind: 'showcase',
      description: 'Long-press a place to move it within the tree or into another neighborhood.',
      component: DragReorderDemo,
    },
    {
      slug: 'drag-rules',
      title: 'Drag handle and rules',
      emoji: '📏',
      level: 'advanced',
      kind: 'showcase',
      description: 'Drag only by the grip, and only people into circles.',
      component: DragRulesDemo,
    },
    {
      slug: 'share-album',
      title: 'Share with friends',
      emoji: '👥',
      level: 'advanced',
      kind: 'scenario',
      description: 'Pick whole circles or single friends to share an album with.',
      component: ShareAlbumDemo,
    },
    {
      slug: 'organize-albums',
      title: 'Organize albums',
      emoji: '🗂️',
      level: 'advanced',
      kind: 'scenario',
      description: 'Drag memories between albums and undo the last move.',
      component: OrganizeAlbumsDemo,
    },
    {
      slug: 'filters-flow',
      title: 'Place filters',
      emoji: '🧭',
      level: 'advanced',
      kind: 'flow',
      description: 'Pick neighborhoods on a filter screen and see the places list update.',
      href: '/flows/tree-multi-select/filters-flow',
    },
  ],
};
