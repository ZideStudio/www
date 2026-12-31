import memberService from '@/services/member';
import type { Project } from '@models/project.model';
import { ProjectStatus, ProjectTarget, ProjectType } from '@models/project.model';

export const gruvaltProject: Project = {
  title: 'Gruvalt',
  slug: 'gruvalt',
  mainColor: '#FFFFFF',
  hasLightMainColor: true,
  descriptionEn: 'An incremental video game: mine nuggets in an underground prison and get rich enough to return to the surface.',
  descriptionFr: 'Un jeu vidéo incrémental : minez des pépites dans une prison souterraine et devenez assez riche pour remonter à la surface.',
  releaseDate: {
    planned: new Date('2027-12-31'),
    plannedYearOnly: true,
    articlePublished: new Date('2027-01-01'),
  },
  labels: ['Video Game', 'Incremental', 'Mining'],
  featuresEn: ['Incremental mining', 'Tool upgrades', 'Bosses and trials', 'A climb back to the surface'],
  featuresFr: ['Minage incrémental', 'Amélioration des outils', 'Boss et épreuves', 'Une ascension jusqu’à la surface'],
  status: ProjectStatus.IN_PROGRESS,
  target: ProjectTarget.EVERYONE,
  type: ProjectType.VIDEO_GAME,
  isOpenSource: false,
  logo: '/assets/projects/gruvalt/logo-white.png',
  iconLogo: '/assets/projects/gruvalt/logo-icon-black.png',
  pages: [
    {
      titleEn: 'Presentation',
      titleFr: 'Présentation',
      content: [
        {
          type: 'discord',
          url: 'https://discord.gg/kjASetTVbp',
          contentEn: 'To get the news, follow the development and chat with the community on the official Gruvalt server.',
          contentFr: 'Pour recevoir les actualités, suivre le développement et échanger avec la communauté sur le serveur officiel de Gruvalt.',
        },
        {
          type: 'paragraph',
          contentEn:
            'Gruvalt is an incremental video game in which you are held in an underground prison, where you must mine blocks of nuggets to earn money and become rich enough to return to the surface and get out of this prison.',
          contentFr:
            'Gruvalt est un jeu vidéo incrémental dans lequel vous êtes dans une prison souterraine, où vous devez miner des blocs de pépites pour gagner de l’argent et devenir assez riche pour revenir à la surface et sortir de cette prison.',
        },
        {
          type: 'paragraph',
          contentEn: 'Bosses and various trials await you during your climb, it will be no easy task.',
          contentFr: 'Des boss et diverses épreuves vous attendent durant votre ascension, ce ne sera pas une mince affaire.',
        },
        {
          type: 'paragraph',
          contentEn:
            'Grow with the money you accumulate to get more tools and make them more powerful, increasing your productivity so you can reach the surface as fast as possible.',
          contentFr:
            'Évoluez avec l’argent que vous accumulez pour vous permettre d’avoir plus d’outils et de les rendre plus puissants, pour ainsi augmenter votre productivité et atteindre la surface au plus vite.',
        },
        {
          type: 'paragraph',
          contentEn: 'The game will be released in 2027. Once Steam has approved it, we will publish a trailer along with the release date.',
          contentFr: 'Le jeu sortira en 2027. Une fois le jeu validé par Steam, nous publierons un trailer ainsi que la date de sortie du jeu.',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/background.webp',
          altEn: 'First room of the game, on floor -13',
          altFr: 'Première salle du jeu à l’étage -13',
        },
        {
          type: 'paragraph',
          contentEn: `If you want to know more about the features of the game, head to the <a href="/en/project/gruvalt/gameplay" class="text-activesecondary underline">Gameplay</a> page, where we go into detail about the game's important features.`,
          contentFr: `Si vous voulez en savoir plus sur les fonctionnalités du jeu, rendez-vous sur la page de <a href="/fr/project/gruvalt/gameplay" class="text-activesecondary underline">Gameplay</a> où nous entrons en détail dans les fonctionnalités importantes du jeu.`,
        },
        {
          type: 'paragraph',
          contentEn: `In the meantime, we invite you to join <a href="https://discord.gg/kjASetTVbp" target="_blank" rel="noopener noreferrer" class="text-activesecondary underline">the official Gruvalt Discord server</a> to stay informed.`,
          contentFr: `En attendant, nous vous invitons à rejoindre <a href="https://discord.gg/kjASetTVbp" target="_blank" rel="noopener noreferrer" class="text-activesecondary underline">le serveur Discord officiel de Gruvalt</a> afin d’être tenu informé.`,
        },
      ],
    },
    {
      titleEn: 'Gameplay',
      titleFr: 'Gameplay',
      content: [
        {
          type: 'discord',
          url: 'https://discord.gg/kjASetTVbp',
          contentEn: 'To get the news, follow the development and chat with the community on the official Gruvalt server.',
          contentFr: 'Pour recevoir les actualités, suivre le développement et échanger avec la communauté sur le serveur officiel de Gruvalt.',
        },
        {
          type: 'paragraph',
          contentEn: 'Here is a presentation of some important features of the game, to help you better understand how it works.',
          contentFr: 'Voici la présentation de quelques fonctionnalités importantes du jeu pour mieux comprendre son principe.',
        },
        {
          type: 'paragraph',
          contentEn:
            'When you wake up, you find yourself in a room. A block of stone stands in the middle of it. And even once this block is broken, an extractor in the ceiling will send you another one.',
          contentFr:
            'À votre réveil, vous vous retrouvez dans une salle. Un bloc de pierre au centre de la salle est présent. Et même une fois ce bloc cassé, un extracteur au plafond vous en enverra un autre.',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/block.webp',
          altEn: 'The stone block in the middle of the room',
          altFr: 'Le bloc de pierre au centre de la salle',
        },
        {
          type: 'paragraph',
          contentEn: 'You have a pickaxe in your inventory, which lets you break this block and extract its nuggets.',
          contentFr: 'Vous disposez d’une pioche dans votre inventaire, elle vous permet de casser ce bloc afin d’en extraire les pépites.',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/broken-block.webp',
          altEn: 'A broken block, with nuggets on the ground',
          altFr: 'Un bloc cassé, des pépites au sol',
        },
        {
          type: 'paragraph',
          contentEn:
            'Pick up the nuggets from the ground, using your gloves or any other item that lets you collect them easily, and throw them into the collector. This machine processes your nuggets and sells them.',
          contentFr:
            'Récupérez les pépites au sol, à l’aide de vos gants ou d’un autre objet vous permettant d’en récupérer facilement, et jetez-les dans le collecteur. C’est cette machine qui se charge de traiter vos pépites et de les vendre.',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/collector.webp',
          altEn: 'A nugget thrown into the collector',
          altFr: 'Une pépite jetée dans le collecteur',
        },
        {
          type: 'paragraph',
          contentEn: 'With your money, you can for example upgrade your tools, or buy new ones to make money even more easily.',
          contentFr:
            'Avec votre argent, vous pouvez par exemple améliorer vos outils, ou en acheter de nouveaux dans le but de vous faire de l’argent encore plus facilement.',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/upgrade-terminal.webp',
          altEn: 'The upgrade terminal',
          altFr: 'Le terminal des améliorations',
        },
        {
          type: 'paragraph',
          contentEn:
            'You can only go up to the next floor once you reach the required amount of money. Your goal is to get to the surface, floor 0. Who knows what will happen...',
          contentFr:
            'Vous pourrez monter à l’étage suivant seulement une fois un seuil d’argent requis atteint. Votre objectif est d’aller à la surface, au 0. Qui sait ce qu’il se passera...',
        },
        {
          type: 'paragraph',
          contentEn: 'Check the screen in the elevator to find out your objective.',
          contentFr: 'Consultez l’écran dans l’ascenseur pour connaître votre objectif.',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/elevator.webp',
          altEn: 'The elevator',
          altFr: 'L’ascenseur',
        },
        {
          type: 'paragraph',
          contentEn:
            'In this game, you will frequently have to complete a variety of trials. They will help you progress through the game by rewarding you. But be careful, failing one can be... unpleasant!',
          contentFr:
            'Dans ce jeu, vous serez amené fréquemment à accomplir une diversité d’épreuves. Elles vous permettront d’avancer dans le jeu en vous récompensant. Mais attention, en rater une peut être... désagréable !',
        },
        {
          type: 'paragraph',
          contentEn: 'Here are two examples of trials you may encounter:',
          contentFr: 'Voici deux exemples d’épreuves que vous pourrez rencontrer :',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/trial-flood.webp',
          altEn: 'Water is rising in the room, climb to safety, but watch out for falling blocks!',
          altFr: 'L’eau monte dans la salle, montez à l’abri, mais attention aux chutes de blocs !',
        },
        {
          type: 'image',
          contentEn: '/assets/projects/gruvalt/trial-sort.webp',
          altEn: 'Sort the nuggets to keep from those to incinerate',
          altFr: 'Triez les pépites à garder ou celles à incinérer',
        },
        {
          type: 'paragraph',
          contentEn:
            'That is all for the goal of the game! Of course, there is a lot of content we have not mentioned, such as missions, the wide variety of trials, bonuses, or even bosses! Plenty of things await you, and do not expect to get out of there quickly...',
          contentFr:
            'Voilà tout pour le but du jeu ! Bien entendu il y a une multitude de contenu qui n’a pas été mentionné, tels que les missions, la grande diversité des épreuves, les bonus, ou même les boss ! Plein de choses vous attendent, et n’espérez pas sortir de là rapidement...',
        },
        {
          type: 'paragraph',
          contentEn: 'The game will be released in 2027. Once Steam has approved it, we will publish a trailer along with the release date.',
          contentFr: 'Le jeu sortira en 2027. Une fois le jeu validé par Steam, nous publierons un trailer ainsi que la date de sortie du jeu.',
        },
        {
          type: 'paragraph',
          contentEn: `In the meantime, we invite you to join <a href="https://discord.gg/kjASetTVbp" target="_blank" rel="noopener noreferrer" class="text-activesecondary underline">the official Gruvalt Discord server</a> to stay informed.`,
          contentFr: `En attendant, nous vous invitons à rejoindre <a href="https://discord.gg/kjASetTVbp" target="_blank" rel="noopener noreferrer" class="text-activesecondary underline">le serveur Discord officiel de Gruvalt</a> afin d’être tenu informé.`,
        },
        {
          type: 'paragraph',
          contentEn: 'Thank you for your interest in the project, we sincerely hope you will enjoy it!',
          contentFr: 'Merci de vous être intéressé au projet, nous espérons vivement qu’il vous plaira !',
        },
      ],
    },
  ],
  authors: [memberService.getById(1)],
  contributors: [memberService.getById(1)],
};
