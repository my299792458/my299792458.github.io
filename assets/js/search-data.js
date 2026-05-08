// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/test-site/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "Curriculum Vitae",
          section: "Navigation",
          handler: () => {
            window.location.href = "/test-site/cv/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "研究内容",
          section: "Navigation",
          handler: () => {
            window.location.href = "/test-site/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "論文・学会発表",
          section: "Navigation",
          handler: () => {
            window.location.href = "/test-site/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "講義・教育活動",
          section: "Navigation",
          handler: () => {
            window.location.href = "/test-site/teaching/";
          },
        },{id: "nav-notes",
          title: "Notes",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/test-site/blog/";
          },
        },{id: "post-初めて専門書を執筆しました",
        
          title: "初めて専門書を執筆しました",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/test-site/blog/2026/new-book/";
          
        },
      },{id: "post-新しいホームページを開設しました",
        
          title: "新しいホームページを開設しました",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/test-site/blog/2026/new-HP/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/test-site/books/samples/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/test-site/news/samples/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-photonic-passive-devices-designed-by-cma-es",
          title: 'Photonic Passive Devices Designed by CMA-ES',
          description: "進化戦略を用いた光受動素子の設計",
          section: "Projects",handler: () => {
              window.location.href = "/test-site/projects/1_project/";
            },},{id: "projects-optical-modulators-based-on-phase-change-materials",
          title: 'Optical Modulators Based on Phase Change Materials',
          description: "相変化材料に基づく光変調器",
          section: "Projects",handler: () => {
              window.location.href = "/test-site/projects/2_project/";
            },},{id: "projects-optical-signal-processing-and-rf-optical-receivers",
          title: 'Optical Signal Processing and RF-Optical Receivers',
          description: "光信号処理と無線光受信機",
          section: "Projects",handler: () => {
              window.location.href = "/test-site/projects/3_project/";
            },},{id: "projects-opto-electronics-security-devices",
          title: 'Opto-Electronics Security Devices',
          description: "光電セキュリティデバイス",
          section: "Projects",handler: () => {
              window.location.href = "/test-site/projects/4_project/";
            },},{id: "teachings-experiments-and-exercises-in-electrical-and-electronic-engineering-i",
          title: 'Experiments and Exercises in Electrical and Electronic Engineering I',
          description: "電気電子情報実験・演習第一",
          section: "Teachings",handler: () => {
              window.location.href = "/test-site/teachings/first_term_expreriment_2024/";
            },},{id: "teachings-experiments-and-exercises-in-electrical-and-electronic-engineering-i",
          title: 'Experiments and Exercises in Electrical and Electronic Engineering I',
          description: "電気電子情報実験・演習第一",
          section: "Teachings",handler: () => {
              window.location.href = "/test-site/teachings/first_term_expreriment_2025/";
            },},{id: "teachings-experiments-and-exercises-in-electrical-and-electronic-engineering-i",
          title: 'Experiments and Exercises in Electrical and Electronic Engineering I',
          description: "電気電子情報実験・演習第一",
          section: "Teachings",handler: () => {
              window.location.href = "/test-site/teachings/first_term_expreriment_2026/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%69%79%61%74%61%6B%65@%73%69%6C%69%63%6F%6E.%75-%74%6F%6B%79%6F.%61%63.%6A%70", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=brotDKoAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yuto-miyatake-927b2b237", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-1309-1418", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/my299792458", "_blank");
        },
      },{
        id: 'social-facebook',
        title: 'Facebook',
        section: 'Socials',
        handler: () => {
          window.open("https://facebook.com/100039620391088", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Yuto-Miyatake-2/", "_blank");
        },
      },{
        id: 'social-web_of_science',
        title: 'Web_of_science',
        section: 'Socials',
        handler: () => {
          window.open("https://www.webofscience.com/wos/author/record/JTV-2183-2023", "_blank");
        },
      },{
        id: 'social-researchmap',
        title: 'Researchmap',
        section: 'Socials',
        handler: () => {
          window.open("https://researchmap.jp/miyatakeyuto", "_blank");
        },
      },{
        id: 'social-kenkyu_com',
        title: 'Kenkyu_com',
        section: 'Socials',
        handler: () => {
          window.open("https://research-er.jp/researchers/view/1013412", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
