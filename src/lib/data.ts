import type { Note } from './types';
import { PlaceHolderImages } from './placeholder-images';

const notes: Note[] = [
  {
    id: '1',
    title: 'Introduction to Quantum Mechanics',
    content: 'This note covers the basics of quantum mechanics, including wave-particle duality, the Schrödinger equation, and quantum tunneling. It serves as an introductory guide for physics undergraduates. Key concepts are explained with diagrams and examples to facilitate understanding.',
    class: 'Physics',
    author: 'Alex Johnson',
    uploadDate: '2023-10-26',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl ?? '',
  },
  {
    id: '2',
    title: 'Cellular Respiration Explained',
    content: 'A deep dive into the process of cellular respiration. This note details glycolysis, the Krebs cycle, and oxidative phosphorylation. It is aimed at biology majors looking to solidify their understanding of metabolic processes.',
    class: 'Biology',
    author: 'Samantha Lee',
    uploadDate: '2023-10-25',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl ?? '',
  },
  {
    id: '3',
    title: 'The Causes of World War I',
    content: 'An analysis of the main causes of World War I: militarism, alliances, imperialism, and nationalism. This note provides a comprehensive overview for history students, with a timeline of key events leading up to the war.',
    class: 'History',
    author: 'Ben Carter',
    uploadDate: '2023-10-24',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl ?? '',
  },
  {
    id: '4',
    title: 'Fundamentals of Algorithm Design',
    content: 'This note introduces fundamental concepts in algorithm design, including big O notation, sorting algorithms like quicksort and mergesort, and data structures such as hash tables and binary search trees. Essential for any computer science student.',
    class: 'Computer Science',
    author: 'Emily White',
    uploadDate: '2023-10-23',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar4')?.imageUrl ?? '',
  },
  {
    id: '5',
    title: 'Sonnet 18 by William Shakespeare',
    content: 'A literary analysis of Shakespeare\'s Sonnet 18 ("Shall I compare thee to a summer\'s day?"). The note explores themes of love, beauty, and immortality, and examines the poetic devices used. A valuable resource for literature students.',
    class: 'Literature',
    author: 'Olivia Green',
    uploadDate: '2023-10-22',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar5')?.imageUrl ?? '',
  },
  {
    id: '6',
    title: 'Special Relativity',
    content: 'An exploration of Einstein\'s theory of special relativity. Topics include time dilation, length contraction, and the equivalence of mass and energy (E=mc²). This note is designed for advanced physics students.',
    class: 'Physics',
    author: 'Alex Johnson',
    uploadDate: '2023-10-21',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl ?? '',
  },
  {
    id: '7',
    title: 'DNA Replication and Repair',
    content: 'Detailed diagrams and explanations of the DNA replication process, including the roles of helicase, polymerase, and ligase. It also covers common DNA repair mechanisms. Crucial for students of molecular biology.',
    class: 'Biology',
    author: 'Samantha Lee',
    uploadDate: '2023-10-20',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl ?? '',
  },
  {
    id: '8',
    title: 'Data Structures: Stacks and Queues',
    content: 'A comprehensive guide to stacks and queues, two fundamental data structures in computer science. Includes implementation examples in Python and discusses their applications in solving programming problems.',
    class: 'Computer Science',
    author: 'Emily White',
    uploadDate: '2023-10-19',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar4')?.imageUrl ?? '',
  },
];

export const getNotes = (query: string = ''): Note[] => {
  if (!query) {
    return notes;
  }
  return notes.filter(
    (note) =>
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.content.toLowerCase().includes(query.toLowerCase()) ||
      note.class.toLowerCase().includes(query.toLowerCase())
  );
};

export const getNoteById = (id: string): Note | undefined => {
  return notes.find((note) => note.id === id);
};

export const getClasses = (filteredNotes: Note[] = notes): string[] => {
  const classes = filteredNotes.map((note) => note.class);
  return [...new Set(classes)].sort();
};
