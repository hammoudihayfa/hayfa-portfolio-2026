import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

type Language = 'fr' | 'en';

interface GalleryImage {
  src: string;
  title: string;
  description: string;
}

interface Experience {
  year: string;
  company: string;
  period: { fr: string; en: string };
  role: { fr: string; en: string };
  text: { fr: string; en: string };
  stack: string[];
}

interface PortfolioProject {
  number: string;
  category: string;
  title: string;
  descriptionFr: string;
  descriptionEn: string;
  stack: string[];
  accent: string;
  label: string;
  image?: string;
  buttonTextFr?: string;
  buttonTextEn?: string;
  images?: GalleryImage[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  language: Language = 'fr';
  menuOpen = false;
  activeSection = 'home';

  // ==============================
  // PROJECTS
  // ==============================

  readonly projects: PortfolioProject[] = [

    // PROJECT 01 - OACA
    {
      number: '01',
      category: 'Full Stack · Microservices',
      title: 'OACA – IT Equipment Fleet Management',

      descriptionFr: 'Développement d’une plateforme de gestion du parc informatique permettant le suivi des équipements, la maintenance, les demandes d’intervention et la visualisation des données.',

      descriptionEn: 'Development of an IT fleet management platform for equipment tracking, maintenance, intervention requests and data visualization.',

      stack: ['Spring Boot', 'MySQL', 'Keycloak', 'Docker', 'Kubernetes'],

      accent: 'purple',
      label: 'PFE · OACA',

      image: '/images/oaca/connexion.jpg',

      buttonTextFr: 'Découvrir le projet',
      buttonTextEn: 'Discover the project',

      images: [
        {
          src: '/images/oaca/connexion.jpg',
          title: 'Authentification',
          description: 'Connexion sécurisée à la plateforme.'
        },
        {
          src: '/images/oaca/inscription.jpg',
          title: 'Création de compte',
          description: 'Gestion des utilisateurs.'
        },
        {
          src: '/images/oaca/dashboard.jpg',
          title: 'Tableau de bord',
          description: 'Statistiques et visualisation du parc informatique.'
        },
        {
          src: '/images/oaca/equipements.jpg',
          title: 'Gestion des équipements',
          description: 'Consultation et suivi des équipements.'
        },
        {
          src: '/images/oaca/maintenance.jpg',
          title: 'Maintenance',
          description: 'Suivi des opérations de maintenance.'
        },
        {
          src: '/images/oaca/intDemande.jpg',
          title: 'Demandes d’intervention',
          description: 'Gestion des demandes d’intervention.'
        },
        {
          src: '/images/oaca/chatbot.jpg',
          title: 'Assistant intelligent',
          description: 'Chatbot d’assistance aux utilisateurs.'
        }
      ]
    },

    // PROJECT 02 - GED
    {
      number: '02',
      category: 'Full Stack · Document Management',
      title: 'GED – Gestion Électronique des Documents',

      descriptionFr: 'Développement d’une application web de gestion électronique des documents avec une interface React et un backend ASP.NET.',

      descriptionEn: 'Development of an Electronic Document Management web application with a React frontend and an ASP.NET backend.',

      stack: ['React', 'ASP.NET', 'C#'],

      accent: 'orange',
      label: 'Full Stack Project',

      image: '/images/ged/connexion.png',

      buttonTextFr: 'Découvrir le projet',
      buttonTextEn: 'Discover the project',

      images: [
        {
          src: '/images/ged/ajouter_utilisateur.png',
          title: 'Ajouter un utilisateur',
          description: 'Interface permettant la création et l’ajout de nouveaux utilisateurs.'
        },
        {
          src: '/images/ged/ajouter_document.png',
          title: 'Ajouter un document',
          description: 'Interface permettant d’ajouter et d’enregistrer de nouveaux documents.'
        },
        {
          src: '/images/ged/consulter_document.png',
          title: 'Consulter les documents',
          description: 'Consultation des documents enregistrés dans la plateforme.'
        },
        {
          src: '/images/ged/modifier_document.png',
          title: 'Modifier un document',
          description: 'Interface de modification des informations des documents.'
        },
        {
          src: '/images/ged/tableau_de_bord.png',
          title: 'Tableau de bord',
          description: 'Vue globale et centralisée de la gestion documentaire.'
        }
      ]
    },

    // PROJECT 03 - OS PARFUME
    {
      number: '03',
      category: 'E-commerce · Web Application',
      title: 'OS PARFUME',

      descriptionFr: 'Application e-commerce dédiée à la présentation et à la vente de parfums. Elle propose une interface élégante, une collection de produits et un espace de connexion.',

      descriptionEn: 'E-commerce application dedicated to showcasing and selling perfumes, featuring an elegant interface, product collections and a login area.',

      stack: [],

      accent: 'pink',
      label: 'E-commerce Project',

      image: '/images/osParfume/osparfume1.jpeg',

      buttonTextFr: 'Découvrir le projet',
      buttonTextEn: 'Discover the project',

      images: [
        {
          src: '/images/osParfume/osparfume1.jpeg',
          title: 'Page d’accueil',
          description: 'Présentation de la marque et de son univers.'
        },
        {
          src: '/images/osParfume/osparfume2.jpeg',
          title: 'Collection de parfums',
          description: 'Présentation des créations et des prix.'
        },
        {
          src: '/images/osParfume/osparfume3.jpeg',
          title: 'Authentification',
          description: 'Espace de connexion des utilisateurs.'
        }
      ]
    },

    // PROJECT 04 - TRUSTEMBALLAGE
    {
      number: '04',
      category: 'E-commerce · Packaging',
      title: 'TrustEmballage',

      descriptionFr: 'Conception d’une application e-commerce dédiée à la vente de gobelets et de produits d’emballage, avec une interface de présentation des produits, un catalogue et un panier.',

      descriptionEn: 'Design of an e-commerce application dedicated to selling cups and packaging products, featuring product presentation, a catalogue and a shopping cart.',

      stack: [],

      accent: 'green',
      label: 'E-commerce Project',

      image: '/images/trustemballage/01_accueil_boutique.png',

      buttonTextFr: 'Découvrir le projet',
      buttonTextEn: 'Discover the project',

      images: [
        {
          src: '/images/trustemballage/01_accueil_boutique.png',
          title: 'Accueil et boutique',
          description: 'Présentation de TrustEmballage, des catégories et des produits disponibles.'
        },
        {
          src: '/images/trustemballage/02_boutique_avec_produits.png',
          title: 'Catalogue des produits',
          description: 'Consultation des différents modèles de gobelets, des prix et des conditionnements.'
        },
        {
          src: '/images/trustemballage/03_panier.png',
          title: 'Panier',
          description: 'Gestion des produits sélectionnés et récapitulatif du panier.'
        },
        {
          src: '/images/trustemballage/04_commande.png',
          title: 'Passage de commande',
          description: 'Saisie des informations nécessaires pour effectuer une commande.'
        },
        {
          src: '/images/trustemballage/05_confirmation.png',
          title: 'Confirmation de commande',
          description: 'Affichage de la confirmation après validation de la commande.'
        }
      ]
    },

    // PROJECT 05 - UIM DESIGN & MÉTAL
    {
      number: '05',
      category: 'Frontend · Digital Catalogue',
      title: 'UIM Design & Métal',

      descriptionFr: 'Conception et développement d’un catalogue digital élégant et moderne pour présenter les collections, les créations métalliques et les produits de UIM Design & Métal.',

      descriptionEn: 'Design and development of an elegant digital catalogue showcasing the collections, metal creations and products of UIM Design & Métal.',

      stack: ['Angular', 'TypeScript', 'SCSS', 'Responsive Design'],

      accent: 'pink',
      label: 'Digital Catalogue',

      image: '/images/uim/image1.jpeg',

      buttonTextFr: 'Découvrir le projet',
      buttonTextEn: 'Discover the project',

      images: [
        {
          src: '/images/uim/image1.jpeg',
          title: 'Page d’accueil',
          description: 'Présentation de UIM Design & Métal.'
        },
        {
          src: '/images/uim/image2.jpeg',
          title: 'Collections',
          description: 'Présentation des différentes collections.'
        }
      ]
    }

  ];

  // ==============================
  // EXPERIENCES
  // ==============================

  readonly experiences: Experience[] = [
    {
      year: '2025–26',
      company: 'UIM',
      period: {
        fr: '25 août 2025 – 15 septembre 2026',
        en: 'August 25, 2025 – September 15, 2026'
      },
      role: {
        fr: 'Ingénieure Informatique – Développeuse Full Stack',
        en: 'Software Engineer – Full Stack Developer'
      },
      text: {
        fr: 'Analyse des besoins et conception de solutions informatiques. Développement d’applications web avec Spring Boot et Angular, intégration d’API REST, gestion des bases de données, maintenance et amélioration des fonctionnalités, suivi technique des projets.',
        en: 'Requirements analysis and design of IT solutions. Development of web applications with Spring Boot and Angular, REST API integration, database management, maintenance and feature improvements, technical follow-up of projects.'
      },
      stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'SQL']
    },
    {
      year: '2025',
      company: 'OACA',
      period: { fr: 'Janvier – Juillet 2025', en: 'January – July 2025' },
      role: { fr: 'Développeuse Full Stack', en: 'Full Stack Developer' },
      text: {
        fr: 'Plateforme de gestion de parc informatique en architecture microservices, avec interface d’administration et module de reporting (data mining) pour analyser les pannes et les coûts. Pipeline CI/CD avec GitHub Actions, conteneurisation Docker et documentation technique, en Scrum.',
        en: 'IT asset management platform built on a microservices architecture, with an admin interface and a data-mining reporting module to analyze failures and costs. CI/CD pipeline with GitHub Actions, Docker containerization and technical documentation, in Scrum.'
      },
      stack: ['Spring Boot', 'Angular', 'MySQL', 'Docker', 'GitHub Actions']
    },
    {
      year: '2024',
      company: 'UIM',
      period: { fr: 'Juillet – Août 2024', en: 'July – August 2024' },
      role: { fr: 'Développeuse Web', en: 'Web Developer' },
      text: {
        fr: 'Plateforme de gestion de stages : offres, candidatures et interface dynamique avec authentification. Participation aux réunions Scrum.',
        en: 'Internship management platform: offers, applications and a dynamic interface with authentication. Took part in Scrum meetings.'
      },
      stack: ['Symfony', 'Bootstrap', 'MySQL']
    },
    {
      year: '2023',
      company: 'Municipalité de Hammam Chatt',
      period: { fr: 'Juillet – Août 2023', en: 'July – August 2023' },
      role: { fr: 'Développeuse Mobile', en: 'Mobile Developer' },
      text: {
        fr: 'Application citoyenne pour les demandes de documents administratifs, avec notifications push et scan de pièces jointes. Tests fonctionnels et support utilisateur.',
        en: 'Citizen app for administrative document requests, with push notifications and attachment scanning. Functional testing and user support.'
      },
      stack: ['Android (Java)', 'Firebase']
    },
    {
      year: '2022',
      company: 'SAMOBAY Digital Solutions',
      period: { fr: 'Février – Avril 2022', en: 'February – April 2022' },
      role: { fr: 'Stagiaire Développeuse', en: 'Developer Intern' },
      text: {
        fr: 'Plateforme de gestion documentaire : système CRUD complet pour les documents internes, authentification JWT et gestion des rôles, en équipe agile.',
        en: 'Document management platform: full CRUD system for internal documents, JWT authentication and role management, in an agile team.'
      },
      stack: ['.NET Core', 'React', 'SQL Server']
    }
  ];

  // ==============================
  // SKILLS
  // ==============================

  readonly skills = [
    { name: 'Java / Spring Boot', level: 88, group: 'Backend' },
    { name: 'C# / ASP.NET Core', level: 82, group: 'Backend' },
    { name: 'Angular / TypeScript', level: 85, group: 'Frontend' },
    { name: 'React', level: 70, group: 'Frontend' },
    { name: 'SQL / MySQL', level: 82, group: 'Database' },
    { name: 'Docker / CI-CD', level: 68, group: 'Tools' }
  ];

  // ==============================
  // TRANSLATIONS
  // ==============================

  readonly translations = {

    fr: {
      navAbout: 'À propos',
      navSkills: 'Compétences',
      navProjects: 'Projets',
      navExperience: 'Parcours',
      navContact: 'Contact',

      availability: 'Disponible en 100 % remote · +1 an d’expérience',
      greeting: 'BONJOUR, MOI C’EST HAYFA',

      roleLead: 'Je transforme des',
      roleHighlight: ' idées en',
      roleEnd: ' expériences digitales.',

      intro: 'Ingénieure en génie logiciel avec plus d’1 an d’expérience en développement full stack (Java, Spring Boot, Angular). J’aime concevoir des applications utiles, intuitives et bien structurées.',

      explore: 'Découvrir mes projets',
      contact: 'Me contacter',
      scroll: 'DÉFILER POUR EXPLORER',

      location: 'TUNISIE · REMOTE',

      cvLabel: 'Télécharger mon CV',
      cvFile: '/CV-Hayfa-Hammoudi-FR.pdf',

      aboutEyebrow: 'QUI SUIS-JE ?',
      aboutTitle: 'Un esprit curieux, une passion pour le code.',

      aboutText: 'Diplômée en génie logiciel, avec plus d’1 an d’expérience en développement full stack, je m’intéresse au développement d’applications web, à l’architecture logicielle et aux nouvelles technologies. Basée en Tunisie, je recherche des postes 100 % remote.',

      education: 'Formation',
      degree: 'Diplôme d’ingénieur en informatique',
      school: 'ESPRIT · Tunis · 2025',

      bachelor: 'Licence en e-Business',
      school2: 'ESSECT · 2023',

      skillsEyebrow: 'MON TERRAIN DE JEU',
      skillsTitle: 'Compétences & technologies',
      skillsText: 'Les outils que j’utilise pour imaginer et construire des solutions digitales.',

      projectsEyebrow: 'QUELQUES RÉALISATIONS',
      projectsTitle: 'Des idées devenues projets.',
      projectsText: 'Une sélection de projets académiques et personnels qui illustrent mon parcours.',

      viewProject: 'Projet réalisé',

      experienceEyebrow: 'MON PARCOURS',
      experienceTitle: 'Apprendre en construisant.',
      experienceIntro: 'Chaque expérience m’a fait construire quelque chose de plus ambitieux : un CRUD sécurisé, une application mobile, une plateforme web, une architecture microservices, puis plus d’un an de développement full stack en entreprise.',

      contactEyebrow: 'ON EN PARLE ?',
      contactTitle: 'Un projet, une opportunité ?',

      contactText: 'Je suis ouverte aux opportunités en développement logiciel, en 100 % remote depuis la Tunisie, et aux collaborations stimulantes.',

      contactLocation: 'TUNISIE · DISPONIBLE EN 100 % REMOTE',

      emailMe: 'Envoyer un email',
      mailSubject: 'Prise de contact depuis votre portfolio',
      footer: 'Conçu et développé avec passion.'
    },

    en: {
      navAbout: 'About',
      navSkills: 'Skills',
      navProjects: 'Projects',
      navExperience: 'Journey',
      navContact: 'Contact',

      availability: 'Available for 100% remote work · 1+ year of experience',
      greeting: 'HELLO, I’M HAYFA',

      roleLead: 'I turn',
      roleHighlight: ' ideas into',
      roleEnd: ' digital experiences.',

      intro: 'Software engineer with over 1 year of experience in full-stack development (Java, Spring Boot, Angular). I enjoy building useful, intuitive and well-structured applications.',

      explore: 'Explore my projects',
      contact: 'Get in touch',
      scroll: 'SCROLL TO EXPLORE',

      location: 'TUNISIA · REMOTE',

      cvLabel: 'Download my CV',
      cvFile: '/CV-Hayfa-Hammoudi-EN.pdf',

      aboutEyebrow: 'WHO AM I?',
      aboutTitle: 'A curious mind, passionate about code.',

      aboutText: 'With a degree in software engineering and over 1 year of experience in full-stack development, I am interested in web application development, software architecture and new technologies. Based in Tunisia, I am looking for 100% remote positions.',

      education: 'Education',
      degree: 'Engineering Degree in Computer Science',
      school: 'ESPRIT · Tunis · 2025',

      bachelor: 'Bachelor’s Degree in e-Business',
      school2: 'ESSECT · 2023',

      skillsEyebrow: 'MY TOOLKIT',
      skillsTitle: 'Skills & technologies',
      skillsText: 'The tools I use to imagine and build digital solutions.',

      projectsEyebrow: 'SELECTED WORK',
      projectsTitle: 'Ideas turned into projects.',
      projectsText: 'A selection of academic and personal projects that reflect my journey.',

      viewProject: 'Featured project',

      experienceEyebrow: 'MY JOURNEY',
      experienceTitle: 'Learning by building.',
      experienceIntro: 'Each experience made me build something more ambitious: a secure CRUD, a mobile app, a web platform, a microservices architecture, then over a year of professional full-stack development.',

      contactEyebrow: 'LET’S TALK',
      contactTitle: 'Have a project or opportunity?',

      contactText: 'I am open to software development opportunities, 100% remote from Tunisia, and exciting collaborations.',

      contactLocation: 'TUNISIA · AVAILABLE FOR 100% REMOTE',

      emailMe: 'Send an email',
      mailSubject: 'Contact from your portfolio',
      footer: 'Designed and developed with passion.'
    }

  };

  // ==============================
  // TRANSLATION GETTER
  // ==============================

  get t() {
    return this.translations[this.language];
  }

  // ==============================
  // MAIL LINK
  // ==============================

  get mailLink(): string {
    return 'mailto:hammoudi.hayfa@esprit.tn?subject=' +
      encodeURIComponent(this.t.mailSubject);
  }

  // ==============================
  // LANGUAGE
  // ==============================

  toggleLanguage(): void {
    this.language = this.language === 'fr' ? 'en' : 'fr';
    document.documentElement.lang = this.language;
  }

  // ==============================
  // MENU
  // ==============================

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  // ==============================
  // SCROLL NAVIGATION
  // ==============================

  @HostListener('window:scroll')
  onScroll(): void {

    const sections = [
      'home',
      'about',
      'skills',
      'projects',
      'experience',
      'contact'
    ];

    for (const section of sections) {

      const element = document.getElementById(section);

      if (element && window.scrollY >= element.offsetTop - 180) {
        this.activeSection = section;
      }

    }
  }

  scrollTo(id: string): void {

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });

    this.closeMenu();
  }

  // ==============================
  // PROJECT GALLERY
  // ==============================

  activeGallery: GalleryImage[] = [];

  selectedImageIndex = -1;

  selectedProjectTitle = '';

  openProjectGallery(project: PortfolioProject): void {

    if (!project.images || project.images.length === 0) {
      return;
    }

    this.activeGallery = project.images;
    this.selectedProjectTitle = project.title;
    this.selectedImageIndex = 0;
  }

  closeLightbox(): void {

    this.selectedImageIndex = -1;
    this.activeGallery = [];
    this.selectedProjectTitle = '';
  }

  nextImage(): void {

    if (this.activeGallery.length === 0) {
      return;
    }

    this.selectedImageIndex =
      (this.selectedImageIndex + 1) % this.activeGallery.length;
  }

  previousImage(): void {

    if (this.activeGallery.length === 0) {
      return;
    }

    this.selectedImageIndex =
      (this.selectedImageIndex - 1 + this.activeGallery.length)
      % this.activeGallery.length;
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {

    if (this.selectedImageIndex === -1) {
      return;
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    }

    if (event.key === 'ArrowRight') {
      this.nextImage();
    }

    if (event.key === 'ArrowLeft') {
      this.previousImage();
    }
  }

}