import {
  facebook, linkedin, instagram, twitter, github, facebook1, linkedin1, instagram1, twitter1, github1, disneyclone, aitexttospeech, weatherapp, todoList, scientificcalculator, disneyclone1, disneyclone2, disneyclone3, weatherapp1, weatherapp2, aitexttospeech1, aitexttospeech2, responsive, react, fullstack, todoList1, todoList2, scientificcalculator1, scientificcalculator2
} from '../assets';

const social = [
  {
    id: 1,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/avishibafna/',
    icon: linkedin,
    icon1: linkedin1,
  },
  // {
  //   id: 2,
  //   name: 'Facebook',
  //   url: 'https://www.facebook.com/linthantkhai',
  //   icon: facebook,
  //   icon1: facebook1,
  // },
  // {
  //   id: 2,
  //   name: 'Instagram',
  //   url: 'https://www.instagram.com/rhaegar_121',
  //   icon: instagram,
  //   icon1: instagram1,
  // },
  // {
  //   id: 4,
  //   name: 'Twitter',
  //   url: 'https://twitter.com/Rhaegar121',
  //   icon: twitter,
  //   icon1: twitter1,
  // },
  {
    id: 2,
    name: 'Github',
    url: 'https://github.com/avishi-bafna',
    icon: github,
    icon1: github1,
  },
];

const technologies = [
  {
    stack: ['languages', 'all'],
    name: 'HTML 5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'CSS 3',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'C++',
    icon: 'https://img.icons8.com/?size=100&id=40669&format=png&color=000000',
  },
  {
    stack: ['databases', 'all'],
    name: 'MongoDB',
    icon: 'https://img.icons8.com/?size=100&id=8rKdRqZFLurS&format=png&color=000000',
  },
  {
    stack: ['databases', 'all'],
    name: 'MySQL',
    icon: 'https://img.icons8.com/?size=100&id=hYoELNwniGhi&format=png&color=000000',
  },
  {
    stack: ['databases', 'all'],
    name: 'Redis',
    icon: 'https://img.icons8.com/?size=100&id=DUsKDDZsg8FT&format=png&color=000000',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'React JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Node JS',
    //icon: 'https://cdnjs.cloudflare.com/ajax/libs/browser-logos/75.0.1/node.js/node.js.png'
    icon: 'https://img.icons8.com/?size=100&id=54087&format=png&color=000000'
    //icon: 'https://img.icons8.com/?size=100&id=54087&format=png&color=000000',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Ant Design',
    icon: 'https://cdn.worldvectorlogo.com/logos/ant-design-2.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Tailwind CSS',
    icon: 'https://img.icons8.com/?size=100&id=CIAZz2CYc6Kc&format=png&color=000000',
  },
  // {
  //   stack: ['frameworks', 'all'],
  //   name: 'Jest',
  //   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg',
  // },
  // {
  //   stack: ['frameworks', 'all'],
  //   name: 'RSpec',
  //   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rspec/rspec-original.svg',
  // },
  // {
  //   stack: ['tools', 'all'],
  //   name: 'PostgreSQL',
  //   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg',
  // },
  {
    stack: ['tools', 'all'],
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Jira',
    icon: 'https://img.icons8.com/?size=100&id=oROcPah5ues6&format=png&color=000000',
  },
  {
    stack: ['tools', 'all'],
    name: 'Confluence',
    icon: 'https://img.icons8.com/?size=100&id=V5Kk4nDElTAD&format=png&color=000000',
  },
  {
    stack: ['tools', 'all'],
    name: 'Datadog',
    icon: 'https://imgix.datadoghq.com/img/dd_logo_n_70x75.png?ch=Width,DPR&fit=max&auto=format&w=70&h=75&dpr=2',
  },
  {
    stack: ['tools', 'all'],
    name: 'Postman',
    icon: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg',
  },
  {
    stack: ['no-code platforms', 'all'],
    name: 'DronaHQ',
    icon: 'https://www.gartner.com/pi/vendorimages/dronahq_1685709716072.png',
  },
];

const projects = [
  {
    id: 1,
    name: 'Disney Clone App',
    desc: 'Disney Clone App is a React-based Disney+ streaming platform clone built with Vite, featuring movie browsing with TMDB API integration. The app includes branded sections for Disney, Marvel, Pixar, Star Wars, and National Geographic content, with responsive movie cards, genre filtering, and a modern UI styled with Tailwind CSS. It is deployed as a static site on GitHub Pages and includes video backgrounds and movie poster displays with hover effects.',
    tech: ['React', 'TailwindCss'],
    img: disneyclone,
    carousel: [disneyclone1, disneyclone2, disneyclone3],
    source_link: 'https://github.com/avishi-bafna/disney-clone',
    live_link: 'https://avishi-bafna.github.io/disney-clone/',
  },
  {
    id: 2,
    name: 'To-Do List App',
    desc: 'To-Do List App is a React-based to-do list application built with Vite and styled using Tailwind CSS. The app allows users to add, complete, and delete tasks with persistent storage using localStorage. It features a clean, modern UI with a dark background and white task container, and is deployed on GitHub Pages for easy access.',
    tech: ['React', 'TailwindCss'],
    img: todoList,
    carousel: [todoList1, todoList2],
    source_link: 'https://github.com/avishi-bafna/ToDoList-App',
    live_link: 'https://avishi-bafna.github.io/ToDoList-App/',
  },
  {
    id: 3,
    name: 'AI text to speech',
    desc: 'AI Text-to-Speech is a React web application that converts text input into spoken audio using AI technology. The app features a modern, gradient-styled interface where users can enter up to 3000 characters of text and have it converted to speech using the Puter AI text-to-speech engine. It includes real-time character counting, loading states, audio playback controls, and error handling for a smooth user experience.',
    tech: ['React', 'TailwindCss', 'Puter.js'],
    img: aitexttospeech,
    carousel: [aitexttospeech1, aitexttospeech2],
    source_link: 'https://github.com/avishi-bafna/text-to-speech',
    live_link: 'https://avishi-bafna.github.io/text-to-speech/',
  },
  {
    id: 4,
    name: 'Weather App',
    desc: 'Metrics Webapp is a mobile web application showing the current weather data of the cities using the Openweather API. It has two interfaces - city page and detail page based on the design of Nelson Sakwa on Behance. Built during the Microverse Module 3 React Captone Project.',
    tech: ['React', 'TailwindCss', 'Openweather API'],
    img: weatherapp,
    carousel: [weatherapp1, weatherapp2],
    source_link: 'https://github.com/avishi-bafna/weather-app',
    live_link: 'https://avishi-bafna.github.io/weather-app/',
  },
  {
    id: 5,
    name: 'Scientific Calculator App',
    desc: 'Scientific Calculator is a modern, responsive web application built with React and Vite that provides both basic arithmetic operations and advanced scientific functions. It features trigonometric functions (sin, cos, tan), logarithmic operations, mathematical constants, and a clean, intuitive interface with real-time expression display and error handling. The calculator is deployed live and includes special features like degree-based trigonometry and proper function syntax for enhanced usability.',
    tech: ['React', 'TailwindCss'],
    img: scientificcalculator,
    carousel: [scientificcalculator1, scientificcalculator2],
    source_link: 'https://github.com/avishi-bafna/scientific-calculator',
    live_link: 'https://avishi-bafna.github.io/scientific-calculator/',
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Hasan Rony',
    image: 'https://avatars.githubusercontent.com/u/77187003?v=4',
    text: 'I really am comfortable with collaborating and coding with Barry. His ingenious ideas give me a lot of ideas solving a problem multiple ways.',
    country: 'India',
    linkedIn: 'https://www.linkedin.com/in/ahroniy/',
  },
  {
    id: 2,
    name: 'Rachel Isaac',
    image: 'https://media.licdn.com/dms/image/D4D35AQHOKsZ2nSaTjg/profile-framedphoto-shrink_400_400/0/1665541124692?e=1721469600&v=beta&t=Evk76YZRsti88Lyr1khjrlxcZKF8v2hrbA3G7YLhIz4',
    text: "Throughout our collaboration, I was consistently impressed by Barry's professionalism, attention to detail, and ability to adapt to changing requirements.",
    country: 'United Arab Emirates',
    linkedIn: 'https://www.linkedin.com/in/racheleno/',
  },
  {
    id: 3,
    name: 'Muhammad Talha Hanif',
    image: 'https://media.licdn.com/dms/image/D4D03AQF6A-cET7akGQ/profile-displayphoto-shrink_400_400/0/1687861230806?e=1726099200&v=beta&t=C1jrASsQ8AXgmkVrndSBMyBfh7eTBQ_pe2VG79FSNN0',
    text: 'He possesses a deep understanding of the latest technologies and trends in his field, allowing him to tackle complex challenges with ease.',
    country: 'Pakistan',
    linkedIn: 'https://www.linkedin.com/in/muhammad-talha-hanif/',
  },
  {
    id: 4,
    name: 'Jerome Osman',
    image: 'https://media.licdn.com/dms/image/D4D03AQE1F2tqE5cttw/profile-displayphoto-shrink_400_400/0/1694205105262?e=1726099200&v=beta&t=TYftRu2dWsY-5eUgZSsorbbURiQMGtGVOcmcJeDrsGQ',
    text: 'His kindness and patience with his peers makes him easy to work with no matter the difficulty, and that reflects as well when it comes to helping others in his team or explaining something when need be',
    country: 'South Africa',
    linkedIn: 'https://www.linkedin.com/in/jerome-osman/',
  },
  {
    id: 5,
    name: 'Innocent N.',
    image: 'https://media.licdn.com/dms/image/D5603AQE1qYMUswBOAw/profile-displayphoto-shrink_400_400/0/1688151359384?e=1726099200&v=beta&t=rkHvuiSC9ww8BOxUhz2cqpIdzAoW6ZUEWbJDQW5W5OU',
    text: 'Communication was another strength that Barry brought to the table. He actively listened, communicated ideas clearly, and collaborated effectively with team members.',
    country: 'Rwanda',
    linkedIn: 'https://www.linkedin.com/in/innocent-n/',
  },
  {
    id: 6,
    name: 'Marko Kermichiev',
    image: 'https://avatars.githubusercontent.com/u/112749658?v=4',
    text: 'I learned too much from you and I can say that you are fantastic developer. Working with you is always a pleasure, hope that we can work on some project asap.',
    country: 'Macedonia',
    linkedIn: 'https://www.linkedin.com/in/marko-kermichiev/',
  },
];

const services = [
  {
    id: 1,
    icon: responsive,
    title: 'Responsive Design',
    text: 'I specialize in creating websites that are not just visually stunning but also highly adaptable. My responsive designs ensure that your site looks and works perfectly on any device, providing an exceptional user experience regardless of screen size.',
  },
  {
    id: 2,
    icon: react,
    title: 'Front-end Development',
    text: 'I breathe life into your creative ideas by translating them into captivating web interfaces. Using the latest frontend technologies and best practices, I build engaging, user-friendly websites that leave a lasting impression.',
  },
  {
    id: 3,
    icon: fullstack,
    title: 'Back-end Development',
    text: 'My backend development expertise forms the backbone of your web application. I design and build robust, efficient, and secure server-side solutions that handle data management and business logic seamlessly, ensuring your website functions flawlessly.',
  },
];

const navLinks = [
  {
    id: 1,
    name: 'About',
    url: '/#about',
  },
  {
    id: 2,
    name: 'Service',
    url: '/#service',
  },
  {
    id: 3,
    name: 'Work',
    url: '/#work',
  },
  // {
  //   id: 4,
  //   name: 'Testimonial',
  //   url: '/#testimonial',
  // },
  {
    id: 4,
    name: 'Contact',
    url: '/#contact',
  },
];

export {
  technologies, projects, testimonials, social, services, navLinks,
};
