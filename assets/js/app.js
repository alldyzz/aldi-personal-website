// Main Application Logic for Aldi Firmansyah Ibrahim's Portfolio

(function () {
  const data = window.portfolioData;

  // Typewriter effect state
  let typewriterTimeout = null;
  let currentProjectFilter = 'all';
  let projectsVisibleLimit = 4;
  let isShowingAllProjects = false;

  // View Templates
  const views = {
    // 1. HOME VIEW
    home: function () {
      return `
        <div class="flex flex-col w-full relative overflow-hidden">
          <!-- Ambient Background Glows -->
          <div class="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] -z-10 mix-blend-screen pointer-events-none"></div>
          <div class="absolute top-1/3 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none"></div>

          <!-- Hero Section -->
          <section class="w-full max-w-container-max mx-auto px-margin-mobile pt-32 pb-16 lg:pb-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
            <!-- Text Content -->
            <div class="flex-1 flex flex-col items-start gap-6 lg:gap-8 max-w-3xl">
              <!-- Badge -->
              <div class="inline-flex items-center gap-2 bg-surface-container-high/60 backdrop-blur-sm border border-outline-variant/30 rounded-full px-4 py-1.5 shadow-sm">
                <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span class="font-mono text-label-sm text-on-surface-variant tracking-wider uppercase">${data.personal.title}</span>
              </div>

              <!-- Main Headline with Dynamic Typewriter -->
              <h1 class="font-display-lg-mobile lg:font-display-lg text-on-surface leading-tight">
                Crafting scalable, <br class="hidden lg:block"/>high-performance <br class="hidden lg:block"/>
                <span class="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">digital experiences</span> <br class="hidden lg:block"/>
                with precision and speed.
              </h1>

              <!-- Typewriter Subtitle -->
              <div class="flex items-center gap-2 font-mono text-body-lg text-on-surface-variant/90 min-h-[32px]">
                <span class="text-primary font-semibold">&gt;</span>
                <span id="typewriter-text" class="text-on-surface font-medium"></span>
                <span class="typewriter-cursor"></span>
              </div>

              <!-- Subheadline -->
              <p class="font-body-lg text-body-lg text-on-surface-variant/80 max-w-2xl">
                ${data.personal.bio}
              </p>

              <!-- Actions -->
              <div class="flex flex-wrap items-center gap-4 mt-2">
                <a href="#/projects" class="group relative inline-flex items-center justify-center bg-primary text-on-primary font-label-sm text-label-sm px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_24px_rgba(76,215,246,0.35)] hover:-translate-y-0.5 font-semibold">
                  Explore Featured Work
                  <span class="material-symbols-outlined ml-2 text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </a>
                <a href="#/contact" class="inline-flex items-center justify-center bg-transparent border border-outline-variant/50 text-on-surface font-label-sm text-label-sm px-6 py-3.5 rounded-full hover:bg-surface-container-high hover:border-outline-variant transition-all duration-300">
                  Get in Touch
                </a>
                <button onclick="window.openResumeModal()" class="inline-flex items-center justify-center gap-2 bg-surface-container-high/60 border border-outline-variant/40 text-on-surface font-label-sm text-label-sm px-5 py-3.5 rounded-full hover:bg-primary/20 hover:border-primary/50 transition-all duration-300">
                  <span class="material-symbols-outlined text-[18px] text-primary">description</span>
                  View CV
                </button>
              </div>

              <!-- Social Pills -->
              <div class="flex flex-wrap items-center gap-3 mt-4 pt-6 border-t border-outline-variant/20 w-full max-w-lg">
                <a href="${data.personal.socialLinks.linkedin}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container/50 border border-outline-variant/30 hover:bg-surface-container-high hover:border-primary/40 transition-colors text-on-surface-variant hover:text-primary">
                  <span class="material-symbols-outlined text-[16px]">link</span>
                  <span class="font-mono text-[12px]">LinkedIn</span>
                </a>
                <a href="${data.personal.socialLinks.github}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container/50 border border-outline-variant/30 hover:bg-surface-container-high hover:border-primary/40 transition-colors text-on-surface-variant hover:text-primary">
                  <span class="material-symbols-outlined text-[16px]">code</span>
                  <span class="font-mono text-[12px]">GitHub</span>
                </a>
                <button onclick="window.copyEmail()" class="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container/50 border border-outline-variant/30 hover:bg-surface-container-high hover:border-primary/40 transition-colors text-on-surface-variant hover:text-primary">
                  <span class="material-symbols-outlined text-[16px]">mail</span>
                  <span class="font-mono text-[12px]">aldifirmansyah.ibrahim@gmail.com</span>
                </button>
              </div>
            </div>

            <!-- Visual / Image Interactive Card -->
            <div class="w-full lg:w-[460px] shrink-0 relative group perspective-container">
              <!-- Ambient Glow behind image -->
              <div class="absolute inset-0 bg-primary/20 blur-[60px] rounded-full scale-90 group-hover:scale-105 transition-transform duration-700"></div>
              
              <div class="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl bg-surface-container-low tilt-card">
                <img src="${data.personal.images.avatar}" alt="${data.personal.name} Professional Headshot" class="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 opacity-95 hover:opacity-100" />
                
                <!-- Overlay Elements -->
                <div class="absolute top-4 right-4 bg-surface/85 backdrop-blur-md border border-outline-variant/50 rounded-full px-3 py-1 flex items-center gap-2 shadow-lg">
                  <span class="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                  <span class="font-mono text-[11px] text-on-surface">Available for Hire</span>
                </div>

                <div class="absolute bottom-4 left-4 right-4 bg-surface/85 backdrop-blur-md border border-outline-variant/50 rounded-xl p-4 flex items-center justify-between gap-4 shadow-xl">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                      <span class="material-symbols-outlined text-[20px]">terminal</span>
                    </div>
                    <div>
                      <p class="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">System Status</p>
                      <p class="font-label-sm text-label-sm text-on-surface flex items-center gap-2 font-bold">${data.personal.systemStatus} <span class="w-2 h-2 rounded-full bg-green-500"></span></p>
                    </div>
                  </div>
                  <a href="#/about" class="text-primary text-xs font-mono hover:underline flex items-center">
                    About me <span class="material-symbols-outlined text-sm ml-0.5">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <!-- Quick Metrics Bento Grid -->
          <section class="w-full max-w-container-max mx-auto px-margin-mobile py-12 border-t border-outline-variant/10">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              ${data.personal.stats.map(s => `
                <div class="glass-panel rounded-2xl p-6 flex flex-col items-center text-center justify-center hover:bg-surface-container-high/60 transition-all duration-300">
                  <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-3">
                    <span class="material-symbols-outlined text-[22px]">${s.icon}</span>
                  </div>
                  <span class="font-headline-xl text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">${s.value}</span>
                  <span class="font-mono text-[12px] text-on-surface-variant uppercase tracking-wider mt-1">${s.label}</span>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Featured Works Preview Section -->
          <section class="w-full max-w-container-max mx-auto px-margin-mobile py-16 border-t border-outline-variant/10">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
              <div>
                <h2 class="font-mono text-label-sm text-primary uppercase tracking-widest">Selected Works</h2>
                <h3 class="font-headline-xl text-headline-xl text-on-surface">Digital Engineering</h3>
              </div>
              <a href="#/projects" class="inline-flex items-center gap-2 text-primary hover:text-primary-fixed transition-colors font-label-sm font-semibold">
                Explore All Projects <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              ${data.projects.slice(0, 2).map(p => `
                <div class="group flex flex-col bg-surface-container/30 border border-outline-variant/20 rounded-2xl overflow-hidden hover:bg-surface-container/50 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10">
                  <div class="w-full h-64 bg-surface-container-high relative overflow-hidden cursor-pointer" onclick="window.openProjectModal('${p.id}')">
                    <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div class="absolute inset-0 bg-gradient-to-t from-surface-container-highest via-surface-container-highest/40 to-transparent opacity-80"></div>
                    <div class="absolute top-4 left-4">
                      <span class="px-3 py-1 bg-surface/80 backdrop-blur-md rounded-full font-mono text-[11px] text-primary border border-primary/20">${p.category}</span>
                    </div>
                  </div>
                  <div class="p-8 flex flex-col flex-1">
                    <div class="flex justify-between items-start mb-4">
                      <h4 class="font-headline-md text-[24px] text-on-surface group-hover:text-primary transition-colors cursor-pointer" onclick="window.openProjectModal('${p.id}')">${p.title}</h4>
                      <span class="font-mono text-[12px] text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">${p.year}</span>
                    </div>
                    <p class="font-body-md text-on-surface-variant mb-6 flex-1">${p.description}</p>
                    <div class="flex flex-col gap-4">
                      <div class="flex items-center gap-2 font-mono text-[12px] text-tertiary-fixed">
                        <span class="material-symbols-outlined text-[16px]">trending_up</span>
                        Impact: ${p.impact}
                      </div>
                      <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/20">
                        <div class="flex flex-wrap gap-2">
                          ${p.tags.map(t => `<span class="px-2.5 py-1 bg-surface-container-highest rounded-lg text-on-surface-variant font-mono text-[11px]">${t}</span>`).join('')}
                        </div>
                        <div class="flex items-center gap-3">
                          <a href="${p.links.github}" target="_blank" rel="noopener noreferrer" class="p-2 rounded-full bg-surface-container-high hover:bg-primary/20 text-on-surface-variant hover:text-primary transition-colors" title="Source Code">
                            <span class="material-symbols-outlined text-[18px]">code</span>
                          </a>
                          <button onclick="window.openProjectModal('${p.id}')" class="text-primary font-mono text-xs hover:underline flex items-center">
                            Details <span class="material-symbols-outlined text-sm ml-1">open_in_new</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    },

    // 2. ABOUT VIEW
    about: function () {
      return `
        <div class="w-full max-w-container-max mx-auto px-margin-mobile pt-32 pb-24 relative z-10">
          <div class="flex flex-col gap-2 mb-12">
            <h2 class="font-mono text-label-sm text-primary uppercase tracking-widest">Profile & Background</h2>
            <h3 class="font-headline-xl text-headline-xl text-on-surface">About Me</h3>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Left Bio Column -->
            <div class="lg:col-span-7 flex flex-col gap-6">
              <div class="glass-panel rounded-2xl p-8 flex flex-col gap-6">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span class="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <h4 class="font-headline-md text-xl text-on-surface">Aldi Firmansyah Ibrahim</h4>
                    <p class="font-mono text-xs text-primary">${data.personal.title}</p>
                  </div>
                </div>

                <div class="prose text-on-surface-variant leading-relaxed space-y-4">
                  <p>
                    Hello! I'm a developer and tech professional driven by building elegant, scalable software solutions that solve real operational bottlenecks. With a background blending front-end web development and data-driven workflow automation, I thrive at the intersection of clean user experience and robust technical architectures.
                  </p>
                  <p>
                    Over the years, I've developed internal tooling, enterprise dashboards, and automation pipelines that cut down manual operational hours by up to 15 hours weekly and improved system retrieval performance by 40%.
                  </p>
                  <p>
                    Whether working with modern JavaScript/React component ecosystems or orchestrating backend endpoints and spreadsheet automation, my focus remains constant: precision, reliability, and human-centric engineering.
                  </p>
                </div>

                <!-- Core Strengths -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant/20">
                  <div class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-primary mt-1">speed</span>
                    <div>
                      <h5 class="text-sm font-semibold text-on-surface">Performance-Driven</h5>
                      <p class="text-xs text-on-surface-variant">Clean, optimized code and fast response times.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-secondary mt-1">hub</span>
                    <div>
                      <h5 class="text-sm font-semibold text-on-surface">Automation Mindset</h5>
                      <p class="text-xs text-on-surface-variant">Streamlining workflows and eliminating manual churn.</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Quick Facts Card -->
              <div class="glass-panel rounded-2xl p-8 flex flex-col gap-4">
                <h4 class="font-headline-md text-lg text-on-surface">Quick Information</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div class="flex items-center justify-between p-3 rounded-xl bg-surface-container-high/40">
                    <span class="text-on-surface-variant font-mono text-xs">Location:</span>
                    <span class="text-on-surface font-semibold">${data.personal.location}</span>
                  </div>
                  <div class="flex items-center justify-between p-3 rounded-xl bg-surface-container-high/40">
                    <span class="text-on-surface-variant font-mono text-xs">Status:</span>
                    <span class="text-green-400 font-semibold font-mono text-xs">Open for Opportunities</span>
                  </div>
                  <div class="flex items-center justify-between p-3 rounded-xl bg-surface-container-high/40">
                    <span class="text-on-surface-variant font-mono text-xs">Primary Stack:</span>
                    <span class="text-on-surface font-semibold">React, Next.js, Node.js</span>
                  </div>
                  <div class="flex items-center justify-between p-3 rounded-xl bg-surface-container-high/40">
                    <span class="text-on-surface-variant font-mono text-xs">Focus:</span>
                    <span class="text-on-surface font-semibold">Web & Automation</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Image & Actions Column -->
            <div class="lg:col-span-5 flex flex-col gap-6">
              <div class="glass-panel rounded-2xl p-6 overflow-hidden">
                <div class="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-6 border border-outline-variant/30">
                  <img src="${data.personal.images.avatar}" alt="${data.personal.name}" class="w-full h-full object-cover" />
                  <div class="absolute bottom-3 left-3 right-3 bg-surface/80 backdrop-blur-md rounded-lg p-3 border border-outline-variant/40 text-center">
                    <p class="font-mono text-xs text-primary font-bold">Aldi Firmansyah Ibrahim</p>
                    <p class="text-[11px] text-on-surface-variant">Crafting digital experiences</p>
                  </div>
                </div>

                <div class="flex flex-col gap-3">
                  <button onclick="window.openResumeModal()" class="w-full bg-primary text-on-primary font-label-sm text-label-sm py-3 rounded-full hover:shadow-[0_0_20px_rgba(76,215,246,0.4)] transition-all flex items-center justify-center gap-2 font-semibold">
                    <span class="material-symbols-outlined text-[18px]">download</span>
                    Download Resume / CV
                  </button>
                  <a href="#/contact" class="w-full text-center border border-outline-variant/40 hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm py-3 rounded-full transition-all">
                    Send a Message
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 3. SKILLS VIEW
    skills: function () {
      return `
        <div class="w-full max-w-container-max mx-auto px-margin-mobile pt-32 pb-24 relative z-10">
          <div class="flex flex-col gap-2 mb-12">
            <h2 class="font-mono text-label-sm text-primary uppercase tracking-widest">Technical Arsenal</h2>
            <h3 class="font-headline-xl text-headline-xl text-on-surface">Skills & Technologies</h3>
            <p class="font-body-md text-on-surface-variant max-w-2xl">
              I love learning new paradigms and experimenting with modern tech. Here is an overview of the languages, frameworks, operational tools, and platforms I work with.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            ${data.skills.map((cat, idx) => `
              <div class="glass-panel rounded-2xl p-8 flex flex-col justify-between hover:border-primary/40 transition-all duration-300 group">
                <div>
                  <div class="flex justify-between items-start mb-6">
                    <div class="flex items-center gap-4">
                      <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 group-hover:scale-110 transition-transform">
                        <span class="material-symbols-outlined text-[24px]">${cat.icon}</span>
                      </div>
                      <div>
                        <h4 class="font-headline-md text-xl text-on-surface">${cat.category}</h4>
                        <p class="text-xs text-on-surface-variant">${cat.description}</p>
                      </div>
                    </div>
                    <span class="font-mono text-[12px] text-on-surface-variant px-3 py-1 bg-surface-container-highest rounded-full">0${idx + 1}</span>
                  </div>

                  <div class="flex flex-wrap gap-2.5 mt-6">
                    ${cat.skills.map(s => `
                      <div class="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-container-high/60 border border-outline-variant/30 text-on-surface hover:border-primary/40 transition-colors">
                        <span class="material-symbols-outlined text-[16px] text-primary">${s.icon}</span>
                        <span class="font-label-sm text-[13px] font-medium">${s.name}</span>
                        <span class="font-mono text-[10px] text-on-surface-variant/70 bg-surface/50 px-1.5 py-0.5 rounded">${s.level}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Code Block Visual / Architecture Card -->
          <div class="mt-8 glass-panel rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-3">
                <span class="material-symbols-outlined text-primary text-[24px]">terminal</span>
                <h4 class="font-headline-md text-xl text-on-surface">Config & Developer Workflow</h4>
              </div>
              <p class="font-body-md text-on-surface-variant text-sm max-w-lg mb-4">
                Structured coding practices, git workflows, automated CI testing, and modular architecture ensure resilient releases with zero downtime.
              </p>
              <div class="flex flex-wrap gap-2">
                <span class="font-mono text-xs px-2.5 py-1 rounded bg-surface-container-highest text-primary">#CleanCode</span>
                <span class="font-mono text-xs px-2.5 py-1 rounded bg-surface-container-highest text-secondary">#Automation</span>
                <span class="font-mono text-xs px-2.5 py-1 rounded bg-surface-container-highest text-tertiary">#HighPerformance</span>
              </div>
            </div>

            <!-- Code Window Visual -->
            <div class="w-full lg:w-[460px] code-window rounded-xl overflow-hidden shadow-2xl">
              <div class="flex items-center px-4 py-2.5 bg-surface-container-high/80 border-b border-outline-variant/20 gap-2">
                <div class="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div class="w-3 h-3 rounded-full bg-green-500/80"></div>
                <span class="ml-3 font-mono text-[11px] text-on-surface-variant">developer.config.ts</span>
              </div>
              <div class="p-4 font-mono text-[13px] text-on-surface/90 overflow-x-auto">
                <div><span class="text-secondary">export const</span> <span class="text-primary">developer</span> = {</div>
                <div class="pl-4">name: <span class="text-tertiary-fixed">'${data.personal.name}'</span>,</div>
                <div class="pl-4">role: <span class="text-tertiary-fixed">'Software Engineer'</span>,</div>
                <div class="pl-4">skills: [<span class="text-primary">'React'</span>, <span class="text-primary">'Next.js'</span>, <span class="text-primary">'Tailwind'</span>, <span class="text-primary">'Automation'</span>],</div>
                <div class="pl-4">readyToDeploy: <span class="text-green-400">true</span></div>
                <div>};</div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 4. EDUCATION VIEW
    education: function () {
      return `
        <div class="w-full max-w-container-max mx-auto px-margin-mobile pt-32 pb-24 relative z-10">
          <div class="flex flex-col gap-2 mb-12">
            <h2 class="font-mono text-label-sm text-primary uppercase tracking-widest">Academic Background</h2>
            <h3 class="font-headline-xl text-headline-xl text-on-surface">Education & Qualifications</h3>
          </div>

          <div class="flex flex-col gap-8 max-w-4xl">
            ${data.education.map(edu => `
              <div class="glass-panel rounded-2xl p-8 flex flex-col md:flex-row gap-6 justify-between items-start hover:border-primary/40 transition-all duration-300">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shrink-0 mt-1">
                    <span class="material-symbols-outlined text-[24px]">school</span>
                  </div>
                  <div class="flex flex-col gap-2">
                    <div class="flex flex-wrap items-center gap-3">
                      <h4 class="font-headline-md text-xl text-on-surface font-bold">${edu.degree}</h4>
                      <span class="font-mono text-xs px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25">${edu.grade}</span>
                    </div>
                    <p class="font-mono text-sm text-secondary font-medium">${edu.institution} <span class="text-on-surface-variant font-normal">• ${edu.location}</span></p>
                    <p class="font-body-md text-sm text-on-surface-variant/85 mt-2 leading-relaxed">${edu.description}</p>
                    
                    <div class="flex flex-wrap gap-2 mt-3">
                      ${edu.courses.map(c => `<span class="px-2.5 py-1 bg-surface-container-highest rounded text-on-surface-variant font-mono text-[11px]">${c}</span>`).join('')}
                    </div>
                  </div>
                </div>

                <div class="shrink-0 self-start md:self-auto">
                  <span class="font-mono text-xs text-on-surface-variant px-3 py-1.5 rounded-full bg-surface-container-highest border border-outline-variant/30">${edu.period}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    // 5. EXPERIENCE VIEW
    experience: function () {
      return `
        <div class="w-full max-w-container-max mx-auto px-margin-mobile pt-32 pb-24 relative z-10">
          <div class="flex flex-col gap-2 mb-12">
            <h2 class="font-mono text-label-sm text-primary uppercase tracking-widest">Career History</h2>
            <h3 class="font-headline-xl text-headline-xl text-on-surface">Work Experience</h3>
          </div>

          <div class="relative border-l-2 border-outline-variant/30 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
            ${data.experiences.map((exp, idx) => `
              <div class="relative group">
                <!-- Timeline Dot Indicator -->
                <div class="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-surface border-2 ${idx === 0 ? 'border-primary' : 'border-outline-variant'} flex items-center justify-center group-hover:scale-125 transition-transform">
                  <div class="w-2 h-2 rounded-full ${idx === 0 ? 'bg-primary animate-ping' : 'bg-outline-variant'}"></div>
                </div>

                <div class="glass-panel rounded-2xl p-8 hover:border-primary/40 transition-all duration-300">
                  <div class="flex flex-col md:flex-row justify-between md:items-center gap-2 mb-4">
                    <div>
                      <div class="flex flex-wrap items-center gap-3">
                        <h4 class="font-headline-md text-xl text-on-surface font-bold">${exp.role}</h4>
                        <span class="font-mono text-xs px-2.5 py-0.5 rounded-full ${idx === 0 ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-surface-container-highest text-on-surface-variant'}">${exp.badge}</span>
                      </div>
                      <p class="font-mono text-sm text-primary-fixed mt-1 font-medium">${exp.company} <span class="text-on-surface-variant font-normal">• ${exp.location}</span></p>
                    </div>
                    <span class="font-mono text-xs text-on-surface-variant self-start md:self-auto bg-surface-container-highest px-3 py-1.5 rounded-full border border-outline-variant/20">${exp.period}</span>
                  </div>

                  <ul class="space-y-2.5 my-4">
                    ${exp.highlights.map(h => `
                      <li class="flex items-start gap-2.5 text-sm text-on-surface-variant">
                        <span class="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">check_circle</span>
                        <span>${h}</span>
                      </li>
                    `).join('')}
                  </ul>

                  <div class="flex flex-wrap gap-2 pt-4 border-t border-outline-variant/20 mt-4">
                    ${exp.tags.map(t => `<span class="px-2.5 py-1 bg-surface-container-highest rounded text-on-surface-variant font-mono text-[11px]">${t}</span>`).join('')}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    // 6. PROJECTS VIEW
    projects: function () {
      const filtered = window.getFilteredProjects();
      const visibleProjects = isShowingAllProjects ? filtered : filtered.slice(0, projectsVisibleLimit);

      return `
        <div class="w-full max-w-container-max mx-auto px-margin-mobile pt-32 pb-24 relative z-10">
          <div class="flex flex-col gap-2 mb-8">
            <h2 class="font-mono text-label-sm text-primary uppercase tracking-widest">Portfolio Showcase</h2>
            <h3 class="font-headline-xl text-headline-xl text-on-surface">Projects & Creations</h3>
            <p class="font-body-md text-on-surface-variant max-w-2xl">
              A curated collection of web applications, automation engines, and internal tools built with high attention to performance and user experience.
            </p>
          </div>

          <!-- Filter Tabs & Search Bar -->
          <div class="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-10 pb-6 border-b border-outline-variant/20">
            <!-- Category Tabs -->
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="window.filterProjects('all')" class="project-tab px-4 py-2 rounded-full text-xs font-mono transition-all ${currentProjectFilter === 'all' ? 'tab-active' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'}">
                All Projects (${data.projects.length})
              </button>
              <button onclick="window.filterProjects('Full-Stack')" class="project-tab px-4 py-2 rounded-full text-xs font-mono transition-all ${currentProjectFilter === 'Full-Stack' ? 'tab-active' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'}">
                Full-Stack
              </button>
              <button onclick="window.filterProjects('Frontend')" class="project-tab px-4 py-2 rounded-full text-xs font-mono transition-all ${currentProjectFilter === 'Frontend' ? 'tab-active' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'}">
                Frontend
              </button>
              <button onclick="window.filterProjects('Automation & Logistics')" class="project-tab px-4 py-2 rounded-full text-xs font-mono transition-all ${currentProjectFilter === 'Automation & Logistics' ? 'tab-active' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'}">
                Automation
              </button>
            </div>

            <!-- Search input -->
            <div class="relative min-w-[240px]">
              <input id="project-search" type="text" placeholder="Search tech or project..." oninput="window.onProjectSearch(this.value)" class="w-full bg-surface-container-high/60 border border-outline-variant/40 rounded-full px-4 py-2 pl-9 text-xs text-on-surface placeholder-on-surface-variant/60 focus:outline-none focus:border-primary transition-colors" />
              <span class="material-symbols-outlined absolute left-3 top-2.5 text-[16px] text-on-surface-variant">search</span>
            </div>
          </div>

          <!-- Projects Grid -->
          <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-2 gap-8">
            ${visibleProjects.map(p => `
              <div class="group flex flex-col bg-surface-container/30 border border-outline-variant/20 rounded-2xl overflow-hidden hover:bg-surface-container/50 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10">
                <div class="w-full h-64 bg-surface-container-high relative overflow-hidden cursor-pointer" onclick="window.openProjectModal('${p.id}')">
                  <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div class="absolute inset-0 bg-gradient-to-t from-surface-container-highest via-surface-container-highest/30 to-transparent opacity-85"></div>
                  <div class="absolute top-4 left-4">
                    <span class="px-3 py-1 bg-surface/85 backdrop-blur-md rounded-full font-mono text-[11px] text-primary border border-primary/20">${p.category}</span>
                  </div>
                </div>
                <div class="p-8 flex flex-col flex-1">
                  <div class="flex justify-between items-start mb-4">
                    <h4 class="font-headline-md text-[22px] text-on-surface group-hover:text-primary transition-colors cursor-pointer" onclick="window.openProjectModal('${p.id}')">${p.title}</h4>
                    <span class="font-mono text-[12px] text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">${p.year}</span>
                  </div>
                  <p class="font-body-md text-on-surface-variant text-sm mb-6 flex-1">${p.description}</p>
                  <div class="flex flex-col gap-4">
                    <div class="flex items-center gap-2 font-mono text-[12px] text-tertiary-fixed">
                      <span class="material-symbols-outlined text-[16px]">trending_up</span>
                      Impact: ${p.impact}
                    </div>
                    <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/20">
                      <div class="flex flex-wrap gap-1.5">
                        ${p.tags.map(t => `<span class="px-2 py-0.5 bg-surface-container-highest rounded text-on-surface-variant font-mono text-[10px]">${t}</span>`).join('')}
                      </div>
                      <div class="flex items-center gap-2">
                        <a href="${p.links.github}" target="_blank" rel="noopener noreferrer" class="p-2 rounded-full bg-surface-container-high hover:bg-primary/20 text-on-surface-variant hover:text-primary transition-colors" title="GitHub Repo">
                          <span class="material-symbols-outlined text-[18px]">code</span>
                        </a>
                        <button onclick="window.openProjectModal('${p.id}')" class="px-3 py-1.5 rounded-full bg-primary/15 text-primary text-xs font-mono hover:bg-primary hover:text-on-primary transition-all flex items-center gap-1 font-semibold">
                          Details <span class="material-symbols-outlined text-xs">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Dynamic Show More / Show Less Button (Matches Reference Site!) -->
          ${filtered.length > projectsVisibleLimit ? `
            <div class="flex justify-center mt-12">
              <button id="toggle-projects-btn" onclick="window.toggleProjectsVisibility()" class="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-primary hover:bg-primary/10 font-mono text-sm transition-all duration-300 shadow-lg">
                <span>${isShowingAllProjects ? 'Show Less' : 'Show More Projects (' + (filtered.length - projectsVisibleLimit) + ' more)'}</span>
                <span class="material-symbols-outlined text-lg">${isShowingAllProjects ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}</span>
              </button>
            </div>
          ` : ''}
        </div>
      `;
    },

    // 7. CONTACT VIEW
    contact: function () {
      return `
        <div class="w-full max-w-container-max mx-auto px-margin-mobile pt-32 pb-24 relative z-10">
          <div class="flex flex-col gap-2 mb-12">
            <h2 class="font-mono text-label-sm text-primary uppercase tracking-widest">Connect</h2>
            <h3 class="font-headline-xl text-headline-xl text-on-surface">Get in Touch</h3>
            <p class="font-body-md text-on-surface-variant max-w-xl">
              Have a project in mind, want to discuss software engineering opportunities, or just say hi? Drop me a message!
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Contact Info Cards -->
            <div class="lg:col-span-5 flex flex-col gap-4">
              <div class="glass-panel rounded-2xl p-6 flex items-center gap-4 hover:border-primary/40 transition-colors">
                <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span class="material-symbols-outlined">email</span>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-mono text-xs text-on-surface-variant">Email</p>
                  <p class="text-sm font-semibold text-on-surface truncate">${data.personal.email}</p>
                </div>
                <button onclick="window.copyEmail()" class="p-2 rounded-lg bg-surface-container hover:bg-primary/20 text-primary transition-colors" title="Copy to clipboard">
                  <span class="material-symbols-outlined text-[18px]">content_copy</span>
                </button>
              </div>

              <div class="glass-panel rounded-2xl p-6 flex items-center gap-4 hover:border-primary/40 transition-colors">
                <div class="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <span class="material-symbols-outlined">link</span>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-mono text-xs text-on-surface-variant">LinkedIn</p>
                  <a href="${data.personal.socialLinks.linkedin}" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-primary hover:underline truncate block">
                    linkedin.com/in/aldi-firmansyah
                  </a>
                </div>
              </div>

              <div class="glass-panel rounded-2xl p-6 flex items-center gap-4 hover:border-primary/40 transition-colors">
                <div class="w-12 h-12 rounded-xl bg-tertiary-container/10 flex items-center justify-center text-tertiary shrink-0">
                  <span class="material-symbols-outlined">code</span>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-mono text-xs text-on-surface-variant">GitHub</p>
                  <a href="${data.personal.socialLinks.github}" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-primary hover:underline truncate block">
                    github.com/alldyzz
                  </a>
                </div>
              </div>

              <div class="glass-panel rounded-2xl p-6 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                  <span class="material-symbols-outlined">location_on</span>
                </div>
                <div class="flex-1">
                  <p class="font-mono text-xs text-on-surface-variant">Location & Availability</p>
                  <p class="text-sm font-semibold text-on-surface">${data.personal.location} (Remote & Relocation ready)</p>
                </div>
              </div>
            </div>

            <!-- Contact Form -->
            <div class="lg:col-span-7 glass-panel rounded-2xl p-8">
              <form id="contact-form" onsubmit="window.handleContactSubmit(event)" class="flex flex-col gap-6">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="flex flex-col gap-2">
                    <label class="font-mono text-xs text-on-surface-variant">Your Name *</label>
                    <input required type="text" id="contact-name" placeholder="John Doe" class="w-full bg-surface-container-high/60 border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div class="flex flex-col gap-2">
                    <label class="font-mono text-xs text-on-surface-variant">Your Email *</label>
                    <input required type="email" id="contact-email" placeholder="john@example.com" class="w-full bg-surface-container-high/60 border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>

                <div class="flex flex-col gap-2">
                  <label class="font-mono text-xs text-on-surface-variant">Subject</label>
                  <input type="text" id="contact-subject" placeholder="Project Inquiry / Job Opportunity" class="w-full bg-surface-container-high/60 border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors" />
                </div>

                <div class="flex flex-col gap-2">
                  <label class="font-mono text-xs text-on-surface-variant">Message *</label>
                  <textarea required id="contact-message" rows="5" placeholder="Hi Aldi, I'd like to talk about..." class="w-full bg-surface-container-high/60 border border-outline-variant/40 rounded-xl p-4 text-sm text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                </div>

                <button type="submit" class="w-full bg-primary text-on-primary font-label-sm text-label-sm py-4 rounded-xl hover:shadow-[0_0_25px_rgba(76,215,246,0.4)] transition-all flex items-center justify-center gap-2 font-bold">
                  <span class="material-symbols-outlined text-[20px]">send</span>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      `;
    }
  };

  // Helper: Filtered Projects
  window.getFilteredProjects = function () {
    let list = data.projects;
    if (currentProjectFilter !== 'all') {
      list = list.filter(p => p.category === currentProjectFilter);
    }
    const searchInput = document.getElementById('project-search');
    if (searchInput && searchInput.value.trim()) {
      const q = searchInput.value.toLowerCase().trim();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return list;
  };

  window.filterProjects = function (category) {
    currentProjectFilter = category;
    isShowingAllProjects = false;
    router.navigateTo('projects');
  };

  window.toggleProjectsVisibility = function () {
    isShowingAllProjects = !isShowingAllProjects;
    router.navigateTo('projects');
  };

  window.onProjectSearch = function (query) {
    const mainContainer = document.getElementById('main-content');
    if (mainContainer && router.currentRoute === 'projects') {
      mainContainer.innerHTML = views.projects();
      const input = document.getElementById('project-search');
      if (input) {
        input.value = query;
        input.focus();
        // Place cursor at end of input
        input.setSelectionRange(query.length, query.length);
      }
    }
  };

  // Typewriter Animation Logic
  function startTypewriter() {
    const element = document.getElementById('typewriter-text');
    if (!element) return;

    if (typewriterTimeout) clearTimeout(typewriterTimeout);

    const roles = data.personal.subtitleRole;
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        element.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        element.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === currentRole.length) {
        speed = 2200; // Pause at full text
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400; // Pause before typing next word
      }

      typewriterTimeout = setTimeout(type, speed);
    }

    type();
  }

  // Project Modal
  window.openProjectModal = function (projectId) {
    const project = data.projects.find(p => p.id === projectId);
    if (!project) return;

    const modalContainer = document.getElementById('project-modal-container');
    const modalContent = document.getElementById('project-modal-content');
    
    if (modalContainer && modalContent) {
      modalContent.innerHTML = `
        <div class="relative w-full max-h-[85vh] overflow-y-auto bg-surface-container-low border border-outline-variant/40 rounded-2xl shadow-2xl p-6 md:p-8">
          <button onclick="window.closeProjectModal()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors z-20">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div class="w-full h-72 rounded-xl overflow-hidden mb-6 relative border border-outline-variant/30">
            <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
            <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span class="px-3 py-1 bg-surface/85 backdrop-blur-md rounded-full font-mono text-xs text-primary border border-primary/20">${project.category}</span>
              <span class="font-mono text-xs text-on-surface bg-surface-container-highest/90 px-3 py-1 rounded-full">${project.year}</span>
            </div>
          </div>

          <h3 class="font-headline-md text-2xl text-on-surface font-bold mb-3">${project.title}</h3>
          
          <div class="flex items-center gap-2 font-mono text-xs text-tertiary-fixed mb-4">
            <span class="material-symbols-outlined text-[18px]">verified</span>
            Key Metric: ${project.impact}
          </div>

          <p class="font-body-md text-on-surface-variant text-sm mb-6 leading-relaxed">
            ${project.longDescription || project.description}
          </p>

          <div class="mb-6">
            <h4 class="font-mono text-xs text-on-surface-variant uppercase tracking-wider mb-2">Technologies Used</h4>
            <div class="flex flex-wrap gap-2">
              ${project.tags.map(t => `<span class="px-3 py-1 bg-surface-container-highest rounded-lg text-primary font-mono text-xs">${t}</span>`).join('')}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-4 pt-6 border-t border-outline-variant/20">
            <a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-2 bg-surface-container-high hover:bg-primary/20 text-on-surface hover:text-primary font-mono text-xs py-3 rounded-xl border border-outline-variant/40 transition-colors">
              <span class="material-symbols-outlined text-[18px]">code</span>
              View Repository
            </a>
            <a href="${project.links.live}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-mono text-xs py-3 rounded-xl hover:shadow-[0_0_20px_rgba(76,215,246,0.4)] transition-all font-semibold">
              <span class="material-symbols-outlined text-[18px]">launch</span>
              Live Demo
            </a>
          </div>
        </div>
      `;
      modalContainer.classList.remove('hidden');
      modalContainer.classList.add('flex');
    }
  };

  window.closeProjectModal = function () {
    const modalContainer = document.getElementById('project-modal-container');
    if (modalContainer) {
      modalContainer.classList.add('hidden');
      modalContainer.classList.remove('flex');
    }
  };

  // Resume Modal
  window.openResumeModal = function () {
    const modalContainer = document.getElementById('resume-modal-container');
    if (modalContainer) {
      modalContainer.classList.remove('hidden');
      modalContainer.classList.add('flex');
    }
  };

  window.closeResumeModal = function () {
    const modalContainer = document.getElementById('resume-modal-container');
    if (modalContainer) {
      modalContainer.classList.add('hidden');
      modalContainer.classList.remove('flex');
    }
  };

  window.downloadCV = function () {
    window.showToast("Resume download initialized! (Aldi_Firmansyah_Ibrahim_CV.pdf)", "download");
    // Trigger printable version or file download
    setTimeout(() => {
      window.closeResumeModal();
    }, 1500);
  };

  // Toast Notification System
  window.showToast = function (message, icon = "info") {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="material-symbols-outlined text-primary text-[20px]">${icon}</span>
      <span class="text-xs font-mono">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-exit');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  };

  window.copyEmail = function () {
    navigator.clipboard.writeText(data.personal.email).then(() => {
      window.showToast("Email address copied to clipboard!", "content_copy");
    }).catch(() => {
      window.showToast("Email: " + data.personal.email, "mail");
    });
  };

  // Contact Form Handler
  window.handleContactSubmit = function (e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;

    if (!name || !email || !message) {
      window.showToast("Please fill in all required fields.", "error");
      return;
    }

    // Simulate sending message
    window.showToast(`Thank you, ${name}! Your message has been received.`, "mark_email_read");
    document.getElementById('contact-form').reset();
  };

  // Theme Toggler
  window.toggleTheme = function () {
    const html = document.documentElement;
    const isLight = html.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    updateThemeIcon(isLight);
  };

  function updateThemeIcon(isLight) {
    const themeIcon = document.getElementById('theme-toggle-icon');
    if (themeIcon) {
      themeIcon.textContent = isLight ? 'dark_mode' : 'light_mode';
    }
  }

  // Mobile menu toggle
  window.toggleMobileMenu = function () {
    const drawer = document.getElementById('mobile-drawer');
    if (drawer) {
      drawer.classList.toggle('hidden');
    }
  };

  // Post view render callback
  window.onViewRendered = function (route) {
    if (route === 'home') {
      startTypewriter();
    }
  };

  // Keyboard shortcut for modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeProjectModal();
      window.closeResumeModal();
    }
  });

  // Init Router & Theme
  const router = new PortfolioRouter(views, 'home');
  window.router = router;

  // Initialize theme from storage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light');
    updateThemeIcon(true);
  } else {
    updateThemeIcon(false);
  }

})();
