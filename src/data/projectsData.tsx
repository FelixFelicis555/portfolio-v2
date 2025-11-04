
import Ecommerce1 from '../assets/images/projects/e-Commerce/ecommerceFinal.webp';
import Ecommerce2 from '../assets/images/projects/e-Commerce/ecommerce1.webp';
import Ecommerce3 from '../assets/images/projects/e-Commerce/ecommerce4.webp';
import Ecommerce4 from '../assets/images/projects/e-Commerce/ecommerce5.webp';
import Ecommerce5 from '../assets/images/projects/e-Commerce/ecommerce3.webp';
import Ecommerce6 from '../assets/images/projects/e-Commerce/nothing1.webp';
import Ecommerce7 from '../assets/images/projects/e-Commerce/ecommerce7.webp';

import Disney1 from '../assets/images/projects/disney/disney1.webp';
import Disney2 from '../assets/images/projects/disney/disney2.webp';
import Disney3 from '../assets/images/projects/disney/disney3.webp';
import Disney4 from '../assets/images/projects/disney/disney4.webp';
import Disney5 from '../assets/images/projects/disney/disney5.webp';
import Disney6 from '../assets/images/projects/disney/disney7.webp';
import Tiktok1 from '../assets/images/projects/tiktok/tiktik1.webp';
import Tiktok2 from '../assets/images/projects/tiktok/tiktik2.webp';
import Tiktok3 from '../assets/images/projects/tiktok/tiktik3.webp';
import Tiktok4 from '../assets/images/projects/tiktok/tiktik4.webp';

import Tiktok6 from '../assets/images/projects/tiktok/tiktik6.webp';
import Tiktok7 from '../assets/images/projects/tiktok/tiktik7.webp';
import Tiktok8 from '../assets/images/projects/tiktok/tiktik8.webp';

import Travel1 from '../assets/images/projects/travel/travel1.webp';
import Travel2 from '../assets/images/projects/travel/travel2.webp';
import Travel3 from '../assets/images/projects/travel/travel3.webp';
import Travel4 from '../assets/images/projects/travel/travel5.webp';
import Travel6 from '../assets/images/projects/travel/travel7.webp';
import Travel8 from '../assets/images/projects/travel/travel8.webp';
import Travel9 from '../assets/images/projects/travel/travel9.webp';

import BeatBoxx1 from '../assets/images/projects/beatboxx/beatboxx1.webp';
import BeatBoxx2 from '../assets/images/projects/beatboxx/beatboxx2.webp';
import BeatBoxx3 from '../assets/images/projects/beatboxx/beatboxx3.webp';
import BeatBoxx4 from '../assets/images/projects/beatboxx/beatboxx4.webp';
import BeatBoxx5 from '../assets/images/projects/beatboxx/beatboxx5.webp';
import BeatBoxx6 from '../assets/images/projects/beatboxx/beatboxx6.webp';
import BeatBoxx7 from '../assets/images/projects/beatboxx/beatboxx7.webp';

import Forkify1 from '../assets/images/projects/forkify/forkify1.webp';
import Forkify2 from '../assets/images/projects/forkify/forkify1.webp';
import Forkify3 from '../assets/images/projects/forkify/forkify1.webp';
import Forkify4 from '../assets/images/projects/forkify/forkify1.webp';

import Headphone1 from '../assets/images/projects/headphone-landing/product1.png';
import Headphone2 from '../assets/images/projects/headphone-landing/product2.png';
import Headphone3 from '../assets/images/projects/headphone-landing/product3.png';
import Headphone4 from '../assets/images/projects/headphone-landing/product4.png';
import Headphone5 from '../assets/images/projects/headphone-landing/product5.png';
import LMS1 from '../assets/images/projects/lms/lms1.webp';
import LMS2 from '../assets/images/projects/lms/lms2.webp';
import Lms6 from '../assets/images/projects/lms/lms6.webp';
import Lms7 from '../assets/images/projects/lms/lms7.webp';
import Lms8 from '../assets/images/projects/lms/lms8.webp';
import Lms9 from '../assets/images/projects/lms/lms9.webp';
import Lms10 from '../assets/images/projects/lms/lms10.webp';

export type ProjectDataType = {
  id: string;
  sequence: number;
  title: string;
  text: string[];
  secondary: string[];
  phoneImgSrc: string[];
  desktopImgSrc: string[] | [];
  tabletImgSrc: string[];
  mobileFirst: boolean;
  githubLink: string;
  liveLink: string;
  next: string;
};

export const ProjectData: ProjectDataType[] = [
  {
    id: 'beatboxx',
    sequence: 1,
    title: 'Beatboxx - Music Web App',
    text: [
      'A responsive music web app with authentication, allowing users to listen to and upload songs, as well as save songs to their liked collection. Integrated Stripe for premium subscriptions, showcasing skills in web development, authentication, payment integration, and user customization.',
    ],
    secondary: [
      'NextJs13',
      'TypeScript',
      'React',
      'TaiwlindCss',
      'Prisma',
      'React Query',
      'MySql',
    ],
    phoneImgSrc: [BeatBoxx2, BeatBoxx6, BeatBoxx7],
    desktopImgSrc: [BeatBoxx1, BeatBoxx4],
    tabletImgSrc: [BeatBoxx3, BeatBoxx5],
    mobileFirst: false,
    githubLink: 'https://github.com/adityayaduvanshi/Full-Stack-Music-Web-App',
    liveLink: 'https://beatboxx.vercel.app/',
    next: 'lms',
  },
  {
    id: 'lms',
    sequence: 2,
    title: 'Academa X - Learning Management System (LMS)',
    text: [
      'A robust and user-friendly LMS web application that empowers both students and teachers with features like course browsing, secure payments, progress tracking, multimedia content creation, and authentication. Whether you re an eager learner or an educator, our LMS provides a seamless platform for effective online education and course management.',
      'Please read more about in github repository.',
    ],
    secondary: [
      'NextJs',
      'TypeScript',
      'React',
      'TaiwlindCss',
      'Prisma',
      'MUX',
      'MySql',
    ],
    phoneImgSrc: [Lms8, Lms9, Lms10],
    desktopImgSrc: [LMS1, LMS2],
    tabletImgSrc: [Lms6, Lms7],
    mobileFirst: false,
    githubLink: 'https://github.com/adityayaduvanshi/AcademaX-full-stack-LMS',
    liveLink: 'https://academax.vercel.app/',
    next: 'full-stack-ecommerce',
  },

  {
    id: 'full-stack-ecommerce',
    sequence: 3,
    title: 'Full Stack E-Commerce Web App',
    text: [
      'A fully responsive Modern Full Stack Ecommerce application with Payment functionality. ',
      'With Modern design, animations, ability to add and edit products on the go using a CMS, all advanced cart functionalities, and  the complete integration with Stripe for REAL payments.',
    ],
    secondary: ['NextJs', 'React', 'Sanity', 'Stripe', 'React Context API'],
    phoneImgSrc: [Ecommerce2, Ecommerce3, Ecommerce4],
    desktopImgSrc: [Ecommerce1, Ecommerce7],
    tabletImgSrc: [Ecommerce6, Ecommerce5],
    mobileFirst: false,
    githubLink:
      'https://github.com/adityayaduvanshi/Modern-Full-Stack-ECommerce',
    liveLink: 'https://modern-full-stack-ec-ommerce.vercel.app/',
    next: 'disney',
  },
  {
    id: 'disney',
    sequence: 4,
    title: 'Disney+ Clone',
    text: [
      'It is a Disney+ Clone application which gives an exact UI/UX experience like that of the original Disney+ web application.',
    ],
    secondary: [
      'React',
      'Redux',
      'React Styled Components',
      'React Router',
      'Firebase',
    ],
    phoneImgSrc: [Disney3, Disney4, Disney6],
    desktopImgSrc: [Disney1, Disney2],
    tabletImgSrc: [Disney5],
    mobileFirst: false,
    githubLink: 'https://github.com/adityayaduvanshi/Disney-Clone',
    liveLink: 'https://disney-plus-sooty.vercel.app/',
    next: 'tiktok',
  },
  {
    id: 'tiktok',
    sequence: 5,
    title: 'Full Stack TikTok Clone',
    text: [
      'A fully responsive Full Stack Tiktok Clone.',
      'This application includes Google Auth, the ability to upload, publish, share, comment on, and like the videos; filtering by categories and advanced search functionalities, profile pages, suggested accounts, custom responsive design, and much more',
    ],
    secondary: ['NextJs', 'React', 'Typescript', 'Tailwind CSS', 'Sanity'],
    phoneImgSrc: [Tiktok4, Tiktok7, Tiktok8],
    desktopImgSrc: [Tiktok1, Tiktok2],
    tabletImgSrc: [Tiktok6, Tiktok3],
    mobileFirst: false,
    githubLink: 'https://github.com/adityayaduvanshi/Full-Stack-TikTok-Clone',
    liveLink: 'https://tiktik-steel.vercel.app/',
    next: 'recipe-serach-web-app',
  },
  {
    id: 'recipe-serach-web-app',
    sequence: 6,
    title: 'Recipe Search App',
    text: [
      "It is a JavaScript project which is powered by food2fork API delivering great recipes and featuring users to add the recipe ingredients to their shopping list.The app uses modern JavaScript tools and dependencies like Babel, Webpack, and other 3rd party libraries. The user can like and save the recipes in a liked list which is then saved to browser's local storage which can be accessed throughout the browsing session.",
      'Search over 1000 recipes for directions and ingredients • Save recipes to liked items and can be accessed later • Add ingredients to shopping cart and refactoring count, unit, and ingredient data.',
    ],
    secondary: ['JavaScript', 'HTML', 'CSS', 'Webpack'],
    phoneImgSrc: [''],
    desktopImgSrc: [Forkify1, Forkify2],
    tabletImgSrc: [Forkify3, Forkify4],
    mobileFirst: false,
    githubLink: 'https://github.com/adityayaduvanshi/Forkify-App',
    liveLink: 'https://forkifyapp-aditya.netlify.app/',
    next: 'travel',
  },
  {
    id: 'travel',
    sequence: 7,
    title: 'Travel Website',
    text: [
      'A full responsive travel website to the most beautiful beaches using HTML,CSS and JavaScript. Website contains animation on scrolling. Also inlcludes a dark and and light mode.',
      'Developed first with the Mobile First methodology, then for desktop.Compatible with all mobile devices and with a beautiful and pleasant user interface.',
    ],
    secondary: ['JavaScript', 'HTML', 'CSS', 'Sipwer'],
    phoneImgSrc: [Travel4, Travel8, Travel6],
    desktopImgSrc: [Travel1, Travel2],
    tabletImgSrc: [Travel3, Travel9],
    mobileFirst: true,
    githubLink: 'https://github.com/adityayaduvanshi/Responsive-travel-website',
    liveLink: 'https://travel-addy.netlify.app/',
    next: 'headphone',
  },

  {
    id: 'headphone',
    sequence: 8,
    title: 'Headphone Landing Page',
    text: [
      'Another landing page with beautiful UI experience and animation.Full responsive with dark interface. Animation on scrolling. Developed first with the Mobile First methodology, then for desktop.Compatible with all mobile devices and with a beautiful and pleasant user interface.',
    ],
    secondary: ['HTML', 'CSS', 'JavaScript'],
    phoneImgSrc: [Headphone3, Headphone4, Headphone5],
    desktopImgSrc: [Headphone2],
    tabletImgSrc: [Headphone1],
    mobileFirst: true,
    githubLink: 'https://github.com/adityayaduvanshi/Headphone-LandingPage',
    liveLink: 'https://beats-addy.netlify.app/',
    next: 'beatboxx',
  },
];
