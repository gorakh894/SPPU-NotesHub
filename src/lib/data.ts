import type { Note } from './types';
import { PlaceHolderImages } from './placeholder-images';

const notes: Note[] = [
  {
    id: '1',
    title: 'Introduction to Quantum Computing',
    content: 'This note covers the basics of quantum computing, including qubits, superposition, and entanglement. It serves as an introductory guide for computer engineering undergraduates. Key concepts are explained with diagrams and examples to facilitate understanding.',
    class: 'Computer Engineering',
    author: 'Alex Johnson',
    uploadDate: '2023-10-26',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl ?? '',
  },
  {
    id: '2',
    title: 'Biochemical Engineering Fundamentals',
    content: 'A deep dive into the process of cellular respiration from a biochemical engineering perspective. This note details glycolysis, the Krebs cycle, and oxidative phosphorylation. It is aimed at chemical engineering majors looking to solidify their understanding of metabolic processes.',
    class: 'Chemical Engineering',
    author: 'Samantha Lee',
    uploadDate: '2023-10-25',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl ?? '',
  },
  {
    id: '3',
    title: 'Principles of Bridge Design',
    content: 'An analysis of the main principles of bridge design, including load-bearing structures, material science, and safety standards. This note provides a comprehensive overview for civil engineering students, with case studies of famous bridges.',
    class: 'Civil Engineering',
    author: 'Ben Carter',
    uploadDate: '2023-10-24',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl ?? '',
  },
  {
    id: '4',
    title: 'Fundamentals of Algorithm Design',
    content: 'This note introduces fundamental concepts in algorithm design, including big O notation, sorting algorithms like quicksort and mergesort, and data structures such as hash tables and binary search trees. Essential for any computer science student.',
    class: 'Computer Engineering',
    author: 'Emily White',
    uploadDate: '2023-10-23',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar4')?.imageUrl ?? '',
  },
  {
    id: '5',
    title: 'Introduction to Robotics',
    content: 'A foundational look at robotics, exploring kinematics, sensors, and actuators. The note covers the basic components of robots and their applications in automation. A valuable resource for students in Robotics and Automation.',
    class: 'Robotics and Automation',
    author: 'Olivia Green',
    uploadDate: '2023-10-22',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar5')?.imageUrl ?? '',
  },
  {
    id: '6',
    title: 'Intro to Electric Circuits',
    content: 'An exploration of basic circuit theory. Topics include Ohm\'s law, Kirchhoff\'s laws, and AC/DC circuits. This note is designed for electrical engineering students.',
    class: 'Electrical Engineering',
    author: 'Alex Johnson',
    uploadDate: '2023-10-21',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl ?? '',
  },
  {
    id: '7',
    title: 'Machine Learning for Genomics',
    content: 'Detailed diagrams and explanations of how machine learning is applied to genomic data. It also covers common algorithms used for DNA sequence analysis. Crucial for students of AI & Machine Learning (AIML).',
    class: 'AI & Machine Learning (AIML)',
    author: 'Samantha Lee',
    uploadDate: '2023-10-20',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl ?? '',
  },
  {
    id: '8',
    title: 'Data Structures: Stacks and Queues',
    content: 'A comprehensive guide to stacks and queues, two fundamental data structures in computer science. Includes implementation examples in Python and discusses their applications in solving programming problems.',
    class: 'Computer Engineering',
    author: 'Emily White',
    uploadDate: '2023-10-19',
    avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar4')?.imageUrl ?? '',
  },
];

export const engineeringBranches = [
  'Computer Engineering',
  'Information Technology (IT)',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electronics & Telecommunication (E&TC)',
  'Electrical Engineering',
  'Artificial Intelligence (AI) & Data Science',
  'AI & Machine Learning (AIML)',
  'Robotics and Automation',
  'Instrumentation & Control Engineering',
  'Chemical Engineering',
] as const;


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
