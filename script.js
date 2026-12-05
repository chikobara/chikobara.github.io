const isMobileDevice = window.innerWidth < 768;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const typedText = document.getElementById('typed-text');
if (typedText && !reducedMotion && typeof Typed === 'function') {
    // Initializing Typed.js
    new Typed('#typed-text', {
        strings: ['AI Engineer', 'Deep Learning Enthusiast', 'Open Source Contributor', 'Full Stack Developer'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });
} else if (typedText) {
    typedText.textContent = 'AI Engineer';
}

if (!reducedMotion && typeof THREE !== 'undefined') {
    try {
        // Three.js Background Animation
        const canvas = document.querySelector('#bg-canvas');
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(isMobileDevice ? 1 : Math.min(window.devicePixelRatio, 2)); // Hard cap pixel ratio to 1 on mobile

        // Helper function to create a circular star texture
        function getStarTexture() {
            const canvas = document.createElement('canvas');
            canvas.width = 32;
            canvas.height = 32;
            const ctx = canvas.getContext('2d');

            // Draw a radial gradient (white center to transparent edge)
            const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
            gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 32, 32);

            const texture = new THREE.Texture(canvas);
            texture.needsUpdate = true;
            return texture;
        }

        // Particles (Stars)
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = isMobileDevice ? 400 : 1500; // Further reduce particles on mobile for performance
        const posArray = new Float32Array(particlesCount * 3);

        for(let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 20; // Spread clearer
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        // Material
        const material = new THREE.PointsMaterial({
            size: 0.05, // Slightly larger to be visible as stars
            map: getStarTexture(),
            transparent: true,
            opacity: 0.9,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });

        // Mesh
        const particlesMesh = new THREE.Points(particlesGeometry, material);
        scene.add(particlesMesh);

        camera.position.z = 3;

        // Mouse Interaction
        let mouseX = 0;
        let mouseY = 0;

        if (!isMobileDevice) {
            document.addEventListener('mousemove', (event) => {
                mouseX = event.clientX;
                mouseY = event.clientY;
            });

            // Initialize Hero Card Tilt manually (auto-init disabled in HTML for mobile control)
            const heroCard = document.querySelector('.hero-card');
            if (typeof VanillaTilt !== 'undefined' && heroCard) {
                VanillaTilt.init(heroCard);
            }
        }

        // Animate
        const clock = new THREE.Clock();

        function animate() {
            const elapsedTime = clock.getElapsedTime();

            // Rotate the galaxy slowly
            particlesMesh.rotation.y = elapsedTime * 0.02;
            particlesMesh.rotation.x = elapsedTime * 0.01;

            // Interactive rotation
            particlesMesh.rotation.y += mouseX * 0.00005;
            particlesMesh.rotation.x += mouseY * 0.00005;

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }

        animate();

        // Resizing
        window.addEventListener('resize', () => {
            const isMobileCheck = window.innerWidth < 768;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(isMobileCheck ? 1 : Math.min(window.devicePixelRatio, 2));
        });
    } catch (error) {
        console.warn('The animated background is unavailable:', error);
    }
}

// Scroll Reveal Animation
if (!reducedMotion && typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.hidden').forEach(el => observer.observe(el));
    document.documentElement.classList.add('reveal-enabled');
}

// Dynamic Projects & Star Counts
const githubProjects = document.getElementById('github-projects');
const moreProjects = document.getElementById('more-github-projects');
const extendedProjects = document.getElementById('extended-projects');
const username = 'Chikobara';
const featuredLimit = 7; // Safarti occupies the eighth featured slot.
const priorityNames = new Set(['lumos', 'memoir-app']);
const projectDetails = new Map([
    ['lumos', {
        badge: 'AI Research',
        description: 'Machine learning for exoplanet biosignature classification using noisy synthetic spectra. Ongoing research evaluates model reliability under weak-signal conditions.',
    }],
    ['memoir-app', {
        description: 'Open-source note-taking app with real-time sync and a Gemini-powered chatbot. Contributed full-stack features, reviewed pull requests, and fixed bugs.',
        tags: ['Next.js', 'Electron', 'Convex'],
    }],
    ['dotfiles', {
        badge: 'Linux configuration',
        description: 'Personal Arch Linux configuration for Hyprland, with desktop settings and workflow scripts.',
        tags: ['Arch Linux', 'Hyprland'],
    }],
]);
const starFormat = new Intl.NumberFormat('en');

const projectCardTemplate = document.createElement('template');
projectCardTemplate.innerHTML = [
    '<div class="card-content">',
    '  <div class="card-header-flex">',
    '    <h3></h3>',
    '    <span class="star-count" role="img"><i class="fas fa-star" aria-hidden="true"></i><span></span></span>',
    '  </div>',
    '  <span class="badge"></span>',
    '  <p></p>',
    '  <a target="_blank" rel="noopener" class="glow-btn">View Project</a>',
    '</div>',
].join('');

function renderSkeletons() {
    githubProjects.replaceChildren();
    for (let i = 0; i < featuredLimit; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton-card';
        skeleton.setAttribute('aria-hidden', 'true');
        githubProjects.appendChild(skeleton);
    }
}

async function fetchPublicRepos() {
    const repos = [];
    const pageSize = 100;
    for (let page = 1; ; page++) {
        const url = new URL('https://api.github.com/users/' + username + '/repos');
        url.search = new URLSearchParams({ sort: 'full_name', direction: 'asc', per_page: pageSize, page });
        const response = await fetch(url);
        if (!response.ok) throw new Error('GitHub returned ' + response.status);
        const batch = await response.json();
        if (!Array.isArray(batch)) throw new Error('Unexpected GitHub repository data');
        repos.push(...batch.filter(repo => !repo.private && typeof repo.name === 'string'));
        if (batch.length < pageSize) return repos;
    }
}

function createProjectCard(repo) {
    const card = document.createElement('article');
    card.className = 'glass-card project-card';
    card.appendChild(projectCardTemplate.content.cloneNode(true));

    const name = repo.name;
    const key = name.toLowerCase();
    const details = projectDetails.get(key);
    const language = repo.language || 'Code';
    const stars = starFormat.format(repo.stargazers_count ?? 0);
    card.querySelector('h3').textContent = name;
    card.querySelector('.star-count').setAttribute('aria-label', stars + ' GitHub stars');
    card.querySelector('.star-count span').textContent = stars;
    card.querySelector('.badge').textContent = details?.badge ?? language;
    const description = card.querySelector('p');
    description.textContent = details?.description || repo.description || 'View the repository for project details.';
    if (details?.tags?.length) {
        const tags = document.createElement('div');
        tags.className = 'tech-stack';
        for (const tag of details.tags) {
            const label = document.createElement('span');
            label.textContent = tag;
            tags.appendChild(label);
        }
        description.after(tags);
    }
    const link = card.querySelector('a');
    link.href = 'https://github.com/' + username + '/' + encodeURIComponent(name);
    link.setAttribute('aria-label', 'View ' + name + ' on GitHub');
    return card;
}

function renderFeaturedProjects(repos) {
    githubProjects.replaceChildren();
    repos.forEach((repo, index) => {
        const card = createProjectCard(repo);
        githubProjects.appendChild(card);
        if (!isMobileDevice && !reducedMotion && typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(card, { max: 10, speed: 400, glare: true, 'max-glare': 0.3, gyroscope: false });
        }
        if (reducedMotion) {
            card.classList.add('fade-in');
        } else {
            requestAnimationFrame(() => setTimeout(() => card.classList.add('fade-in'), index * 100));
        }
    });
}

function setupMoreProjects(repos) {
    if (!repos.length) return;
    moreProjects.hidden = false;
    const summary = moreProjects.querySelector('summary');
    function updateDetails() {
        summary.textContent = moreProjects.open
            ? 'Show fewer projects'
            : 'More GitHub projects (' + repos.length + ')';
        if (!moreProjects.open || extendedProjects.childElementCount) return;
        const cards = repos.map(repo => {
            const card = createProjectCard(repo);
            card.classList.add('fade-in');
            return card;
        });
        extendedProjects.replaceChildren(...cards);
    }
    updateDetails();
    moreProjects.addEventListener('toggle', updateDetails);
}

async function fetchGitHubData() {
    renderSkeletons();
    const loadStart = Date.now();

    try {
        const allRepos = await fetchPublicRepos();
        if (!allRepos.length) throw new Error('No public GitHub repositories returned');

        const rankByStars = (a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name);
        const ranked = allRepos.sort(rankByStars);
        const pinned = ranked.filter(repo => priorityNames.has(repo.name.toLowerCase()));
        const candidates = ranked.filter(repo => !priorityNames.has(repo.name.toLowerCase())
            && repo.name.toLowerCase() !== 'chikobara.github.io'
            && (!repo.fork || repo.stargazers_count > 0) && repo.description);
        const featured = [...pinned, ...candidates].slice(0, featuredLimit);
        const featuredNames = new Set(featured.map(repo => repo.name));
        const remaining = ranked.filter(repo => !featuredNames.has(repo.name));

        const delay = reducedMotion ? 0 : Math.max(0, 800 - (Date.now() - loadStart));
        setTimeout(() => {
            renderFeaturedProjects(featured);
            setupMoreProjects(remaining);
        }, delay);
    } catch (error) {
        console.warn('Could not load GitHub projects:', error);
        const message = document.createElement('p');
        message.className = 'projects-unavailable';
        const link = document.createElement('a');
        link.href = 'https://github.com/' + username + '?tab=repositories';
        link.textContent = 'Browse projects on GitHub';
        message.append('GitHub projects are temporarily unavailable. ', link);
        githubProjects.replaceChildren(message);
    }
}

// Mobile Menu Toggle
const burger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');
const burgerIcon = burger ? burger.querySelector('i') : null;

if (burger) {
    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Icon Animation
        if (burgerIcon) {
            burgerIcon.classList.toggle('fa-bars');
            burgerIcon.classList.toggle('fa-times');
        }
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            
            // Reset icon
            if (burgerIcon) {
                burgerIcon.classList.add('fa-bars');
                burgerIcon.classList.remove('fa-times');
            }

            navLinks.forEach((link) => {
                link.style.animation = '';
            });
        });
    });
}

// Initialize Projects
fetchGitHubData();

