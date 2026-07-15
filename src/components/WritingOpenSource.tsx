import { useState, useEffect } from 'react';
import { Github, BookOpen, Star, Users, FolderGit2, ArrowRight, Eye, LayoutGrid } from 'lucide-react';

export default function WritingOpenSource() {
  const [gitStats, setGitStats] = useState({
    repos: 11,
    followers: 12, // graceful fallback
    stars: 8, // graceful fallback
  });

  useEffect(() => {
    const fetchGitHubStats = async () => {
      const username = 'Sachin-deepak-S';
      let fetchedRepos = 11;
      let fetchedFollowers = 12;
      let fetchedStars = 8;

      try {
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        if (userResponse.ok) {
          const userData = await userResponse.json();
          fetchedRepos = userData.public_repos || fetchedRepos;
          fetchedFollowers = userData.followers || fetchedFollowers;
        }
      } catch (err) {
        console.warn('Error fetching GitHub user details:', err);
      }

      try {
        let page = 1;
        let starSum = 0;
        let keepFetching = true;

        while (keepFetching && page <= 3) {
          const reposResponse = await fetch(
            `https://api.github.com/users/${username}/repos?per_page=100&page=${page}`
          );
          if (!reposResponse.ok) break;
          const reposList = await reposResponse.json();
          if (!reposList.length) break;

          reposList.forEach((repo: any) => {
            starSum += repo.stargazers_count || 0;
          });

          if (reposList.length < 100) {
            keepFetching = false;
          } else {
            page++;
          }
        }
        fetchedStars = starSum || fetchedStars;
      } catch (err) {
        console.warn('Error fetching GitHub repository details:', err);
      }

      setGitStats({
        repos: fetchedRepos,
        followers: fetchedFollowers,
        stars: fetchedStars,
      });
    };

    fetchGitHubStats();
  }, []);

  const repoList = [
    {
      name: 'Safe-Vision-Hub',
      desc: 'AI content moderation · FastAPI · CNN · Python',
      langColor: '#3572A5',
      lang: 'Python',
      url: 'https://github.com/Sachin-deepak-S/Safe-Vision-Hub',
    },
    {
      name: 'ReTrace-AI',
      desc: 'Media forensics · Deepfake detection · FastAPI',
      langColor: '#3572A5',
      lang: 'Python',
      url: 'https://github.com/Sachin-deepak-S/Retrace-AI',
    },
    {
      name: 'WattWhisper',
      desc: 'AI IoT smart outlet · Current signature analysis',
      langColor: '#e34c26',
      lang: 'Embedded C',
      url: 'https://github.com/Sachin-deepak-S/WattWhisper',
    },
    {
      name: 'smart-planner-php',
      desc: 'Full-stack productivity app · PHP · MySQL · Email',
      langColor: '#4F5D95',
      lang: 'PHP',
      url: 'https://github.com/Sachin-deepak-S/smart-planner-php',
    },
  ];

  const blogArticles = [
    {
      title: 'Building Safe Vision Hub: An AI-Powered Safety Monitoring System',
      excerpt: 'A deep dive into building a production-ready content moderation system — CNN model, API fallbacks, FastAPI backend, JWT auth, and automated model retraining pipeline.',
      readTime: '6 min read',
      bgClass: 'bg-gradient-to-br from-[#0a1e1c] to-[#071612]',
      tags: ['AI', 'Computer Vision', 'FastAPI'],
      url: 'https://medium.com/@sachindeepak4181/building-safe-vision-hub-an-ai-powered-safety-monitoring-system-89dce26b5c29',
      icon: <Eye className="w-8 h-8 text-accent-teal" />,
    },
    {
      title: 'WattWhisper: Building an IoT-Based Smart Energy Monitoring System',
      excerpt: 'How I built an AI-enabled smart outlet using real-time current signature analysis to identify appliances and prevent overloads — embedded sensing meets machine learning.',
      readTime: '8 min read',
      bgClass: 'bg-gradient-to-br from-[#1a1206] to-[#110d04]',
      tags: ['IoT', 'AI', 'Embedded'],
      url: 'https://medium.com/@sachindeepak4181/building-safe-vision-hub-an-ai-powered-safety-monitoring-system-89dce26b5c29',
      icon: <LayoutGrid className="w-8 h-8 text-accent-gold" />,
    },
  ];

  return (
    <section id="blog" className="blog-section py-24 px-6 md:px-12 lg:px-20 border-b border-border-color bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          07 — Writing &amp; Open Source
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary text-left">
          Blog &amp; <em className="text-accent-gold italic font-normal">Open Source</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mb-12" />

        <div className="font-mono text-xs text-accent-teal tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
          <div className="w-4 h-[1px] bg-accent-teal" />
          Open Source Activity
        </div>

        {/* GitHub profile card */}
        <div className="oss-card border border-border-color bg-tertiary p-8 md:p-10 mb-16 rounded-xl relative overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300">
          <div className="absolute top-5 left-8 font-mono text-xs tracking-widest text-accent-teal uppercase">
            // GitHub Profile
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start mt-6">
            {/* profile stats */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-[64px] h-[64px] rounded-xl border-2 border-border-color overflow-hidden bg-secondary">
                  <img
                    src="https://github.com/Sachin-deepak-S.png"
                    alt="Sachin Deepak S"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="space-y-0.5">
                  <div className="font-serif text-xl font-semibold text-accent-teal">Sachin-deepak-S</div>
                  <div className="font-mono text-[11px] text-text-muted">github.com/Sachin-deepak-S</div>
                </div>
              </div>

              {/* stats boxes */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-border-color bg-secondary p-6 rounded-xl text-center hover:border-accent-gold/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-center items-center min-h-[140px]">
                  <FolderGit2 className="w-6 h-6 mx-auto mb-2 text-accent-gold" />
                  <div className="font-serif text-3xl font-semibold text-text-primary">{gitStats.repos}</div>
                  <div className="font-mono text-xs text-text-muted tracking-wider uppercase mt-1">REPOS</div>
                </div>
                <div className="border border-border-color bg-secondary p-6 rounded-xl text-center hover:border-accent-purple/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-center items-center min-h-[140px]">
                  <Users className="w-6 h-6 mx-auto mb-2 text-accent-purple" />
                  <div className="font-serif text-3xl font-semibold text-text-primary">{gitStats.followers}</div>
                  <div className="font-mono text-xs text-text-muted tracking-wider uppercase mt-1">FOLLOWERS</div>
                </div>
                <div className="border border-border-color bg-secondary p-6 rounded-xl text-center hover:border-accent-teal/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-center items-center min-h-[140px]">
                  <Star className="w-6 h-6 mx-auto mb-2 text-accent-teal" />
                  <div className="font-serif text-3xl font-semibold text-text-primary">{gitStats.stars}</div>
                  <div className="font-mono text-xs text-text-muted tracking-wider uppercase mt-1">STARS</div>
                </div>
                <div className="border border-border-color bg-secondary p-6 rounded-xl text-center hover:border-accent-gold/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-center items-center min-h-[140px]">
                  <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-[#28c840] mb-2">
                    <span className="w-3 h-3 rounded-full bg-[#28c840] animate-pulse-dot" />
                    Active
                  </div>
                  <div className="font-mono text-xs text-text-muted tracking-wider uppercase">STATUS</div>
                </div>
              </div>
            </div>

            {/* repo cards list */}
            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono text-xs tracking-widest text-accent-purple uppercase mb-3">
                Featured Repositories
              </div>
              {repoList.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 border border-border-color bg-secondary rounded-xl hover:border-accent-teal/40 hover:translate-x-1.5 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 w-[3px] h-full bg-accent-teal" />
                  <div className="font-mono text-base font-semibold text-accent-teal mb-1.5">{repo.name}</div>
                  <div className="font-mono text-xs md:text-sm text-text-muted leading-relaxed mb-3">{repo.desc}</div>
                  <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: repo.langColor }} />
                    {repo.lang}
                  </div>
                </a>
              ))}
              <a
                href="https://github.com/Sachin-deepak-S"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 border border-dashed border-border-color bg-secondary rounded-xl hover:border-accent-teal/40 transition-all duration-300 text-center font-mono text-sm text-accent-teal"
              >
                View all repositories
                <ArrowRight className="w-4 h-4 inline ml-2 align-middle" />
              </a>
            </div>
          </div>
        </div>

        {/* Medium Articles Section */}
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
          <div className="w-4 h-[1px] bg-accent-gold" />
          Medium Articles
        </div>

        <div className="blog-grid grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {blogArticles.map((article, idx) => (
            <a
              key={idx}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-card border border-border-color bg-tertiary rounded-xl flex flex-col overflow-hidden text-left hover:border-border-color-hover hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className={`h-48 p-8 flex flex-col justify-between relative overflow-hidden ${article.bgClass}`}>
                <div className="w-14 h-14 border border-white/10 bg-black/30 rounded-xl flex items-center justify-center relative z-10 transition-transform duration-300 group-hover:scale-108">
                  {article.icon}
                </div>
                <div className="flex flex-wrap gap-2 relative z-10">
                  {article.tags.map((t) => (
                    <span key={t} className="font-mono text-xs uppercase tracking-wider px-3 py-1 bg-white/10 text-white/85 border border-white/10 rounded-lg">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs text-accent-gold uppercase tracking-wider flex items-center gap-2 font-bold">
                      <BookOpen className="w-4 h-4" /> Medium
                    </span>
                    <span className="font-mono text-xs text-text-muted">{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-semibold leading-snug text-text-primary">
                    {article.title}
                  </h3>
                  <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="blog-arrow pt-5 mt-auto border-t border-border-color font-mono text-xs text-accent-gold uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                  Read Article <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Medium Profile link */}
        <div className="blog-footer flex justify-center">
          <a
            href="https://medium.com/@sachindeepak4181"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary border border-border-color hover:border-accent-gold hover:text-accent-gold py-4 px-8 font-mono text-sm uppercase tracking-wider rounded-xl flex items-center gap-2 transition-all duration-300"
          >
            <BookOpen className="w-4.5 h-4.5" /> All Articles on Medium
          </a>
        </div>
      </div>
    </section>
  );
}
