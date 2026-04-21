import { ProjectItem } from '@/types'

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'Personal Portfolio Website',
    description: 'Designed and developed a modern, fully responsive portfolio website using React with TypeScript for type-safe component architecture. Implemented reusable UI components with props validation and state management. Deployed on Vercel with continuous integration.',
    image: '/images/projects/portfolio.jpg',
    category: 'Web Development',
    link: 'https://github.com/Farhanulhaq19/Farhan-Portfolio',
    technologies: ['React', 'TypeScript', 'Vercel', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'Trading App',
    description: 'Built a full-featured paper trading mobile application with secure Firebase Authentication. Integrated Alpha Vantage REST API to fetch and display real-time stock market data. Developed an interactive analytics dashboard featuring line charts, bar charts, and pie charts for portfolio visualization.',
    image: '/images/projects/trading.jpg',
    category: 'Mobile App Development',
    link: 'https://github.com/Farhanulhaq19/Trading-app',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Alpha Vantage API'],
  },
  {
    id: 3,
    title: 'Food Ordering Website',
    description: 'Developed a fully responsive e-commerce frontend with dynamic shopping cart functionality and intuitive user interface. Implemented client-side logic for add-to-cart operations, quantity management, and real-time cart total calculations using vanilla JavaScript.',
    image: '/images/projects/food.jpg',
    category: 'Web Development',
    link: 'https://github.com/Farhanulhaq19/FoodOrdering-website',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 4,
    title: 'E-Services Pakistan (SC&D Project)',
    description: 'Collaborated in a 3-member team to design and implement a complete software system for E-Services in Pakistan. Created comprehensive UML documentation including Use Case, Class, Sequence, and Activity Diagrams. Developed backend logic using C++ with emphasis on Object-Oriented Programming principles.',
    image: '/images/projects/eservices.jpg',
    category: 'Software Engineering',
    link: 'https://github.com/Farhanulhaq19/SC-D_E-Services-Project',
    technologies: ['C++', 'UML', 'Agile Methodology', 'OOP'],
  },
  {
    id: 5,
    title: 'Car Racing Game',
    description: 'Developed an interactive 2D arcade-style racing game using Python and Pygame library. Implemented core game mechanics including collision detection algorithms, sprite rendering, and dynamic difficulty scaling. Utilized Object-Oriented Programming principles to manage player states and game event loops.',
    image: '/images/projects/carracing.jpg',
    category: 'Game Development',
    link: 'https://github.com/Farhanulhaq19/Car-Racing-Game',
    technologies: ['Python', 'Pygame', 'OOP', 'Game Development'],
  },
]
