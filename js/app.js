// Core Application Logic
window.app = {
    state: {
        user: {
            name: 'User Demo',
            points: 0,
            riskScore: 65, // 0-100, higher is better
            rank: 'Novice',
        },
        progress: {
            lessonsCompleted: [], // IDs of completed lessons
            quizzesPassed: [], // IDs of passed quizzes
            simulationsCaught: 0,
            simulationsFailed: 0
        },
        currentRoute: 'dashboard',
        session: null // Supabase session
    },

    // Initialize application
    async init() {
        this.setupNavigation();
        this.setupMobileMenu();
        
        // Check for existing Supabase session
        if (window.api && window.api.getSession) {
            this.state.session = await window.api.getSession();
        }
        
        if (this.state.session) {
            await this.loadState();
            this.updatePointsDisplay();
            
            // Only go to dashboard if we are on landing or auth
            if (this.state.currentRoute === 'landing' || this.state.currentRoute === 'auth' || !this.state.currentRoute) {
                this.navigate('dashboard');
            } else {
                this.navigate(this.state.currentRoute);
            }
        } else {
            // No session, show landing page
            this.navigate('landing'); 
        }
    },

    // Load state from Supabase
    async loadState() {
        if (!this.state.session || !window.api) return;
        
        try {
            const userId = this.state.session.user.id;
            const data = await window.api.getUserProfile(userId);
            
            if (data && data.user) {
                this.state.user = {
                    name: data.user.name || 'User Demo',
                    points: data.user.points || 0,
                    riskScore: data.user.risk_score || 65,
                    rank: data.user.rank || 'Novice',
                };
            }
            
            if (data && data.progress) {
                this.state.progress = {
                    lessonsCompleted: data.progress.lessons_completed || [],
                    quizzesPassed: data.progress.quizzes_passed || [],
                    simulationsCaught: data.progress.simulations_caught || 0,
                    simulationsFailed: data.progress.simulations_failed || 0
                };
            }
        } catch (e) {
            console.error('Failed to load state from Supabase', e);
            this.showToast('Failed to sync data with server. Using local version.', 'error');
        }
    },

    // Save state to Supabase
    async saveState() {
        if (!this.state.session || !window.api) return;
        
        try {
            const userId = this.state.session.user.id;
            
            // Fire both save calls simultaneously without awaiting if not strictly necessary, 
            // but awaiting ensures consistency before UI updates finish
            await Promise.all([
                window.api.saveUserStats(
                    userId, 
                    this.state.user.points, 
                    this.state.user.rank, 
                    this.state.user.riskScore
                ),
                window.api.saveProgress(userId, {
                    lessonsCompleted: this.state.progress.lessonsCompleted,
                    quizzesPassed: this.state.progress.quizzesPassed,
                    simulationsCaught: this.state.progress.simulationsCaught,
                    simulationsFailed: this.state.progress.simulationsFailed
                })
            ]);
        } catch (e) {
            console.error('Failed to save state to Supabase', e);
            this.showToast('Failed to save to server.', 'error');
        }
    },

    // Setup navigation listeners
    setupNavigation() {
        const links = document.querySelectorAll('.nav-link[data-route]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = link.getAttribute('data-route');
                this.navigate(route);
                
                // Close mobile menu if open
                const sidebar = document.querySelector('aside');
                if (window.innerWidth < 768) {
                    sidebar.classList.add('hidden');
                }
            });
        });
    },

    // Handle mobile menu toggle
    setupMobileMenu() {
        const btn = document.getElementById('mobile-menu-btn');
        const sidebar = document.querySelector('aside');
        
        if (btn && sidebar) {
            btn.addEventListener('click', () => {
                sidebar.classList.toggle('hidden');
                sidebar.classList.toggle('absolute');
                sidebar.classList.toggle('inset-y-0');
                sidebar.classList.toggle('left-0');
                sidebar.classList.toggle('z-40');
                sidebar.classList.toggle('shadow-2xl');
            });
        }
    },

    // Navigate to a specific view
    navigate(route) {
        if (!route) return;
        this.state.currentRoute = route;
        
        // Handle structural elements visibility
        const sidebar = document.getElementById('sidebar');
        const mobileHeader = document.getElementById('mobile-header');
        const chatbotFab = document.getElementById('chatbot-fab');
        const viewContainer = document.getElementById('view-container');
        
        if (route === 'landing' || route === 'auth') {
            if (sidebar) sidebar.style.display = 'none';
            if (mobileHeader) mobileHeader.style.display = 'none';
            if (chatbotFab) chatbotFab.style.display = 'none';
            if (viewContainer) viewContainer.classList.remove('p-4', 'md:p-8');
        } else {
            if (sidebar) sidebar.style.display = '';
            if (mobileHeader) mobileHeader.style.display = '';
            if (chatbotFab) chatbotFab.style.display = '';
            if (viewContainer) viewContainer.classList.add('p-4', 'md:p-8');
        }

        // Update nav styling
        document.querySelectorAll('.nav-link').forEach(link => {
            const linkRoute = link.getAttribute('data-route');
            if (linkRoute === route) {
                link.classList.remove('text-slate-400');
                link.classList.add('text-white', 'bg-slate-800/50');
                
                // Keep icon color active
                const icon = link.querySelector('i');
                if (icon) {
                    if (route === 'dashboard') icon.classList.add('text-neon-blue');
                    else if (route === 'lessons') icon.classList.add('text-neon-purple');
                    else if (route === 'simulation') icon.classList.add('text-neon-red');
                    else if (route === 'quiz') icon.classList.add('text-neon-green');
                    else if (route === 'leaderboard') icon.classList.add('text-yellow-400');
                }
            } else {
                link.classList.add('text-slate-400');
                link.classList.remove('text-white', 'bg-slate-800/50');
                
                // Reset icon colors to default (handled by group-hover in CSS, but remove active classes)
                const icon = link.querySelector('i');
                if (icon) {
                    icon.classList.remove('text-neon-blue', 'text-neon-purple', 'text-neon-red', 'text-neon-green', 'text-yellow-400');
                }
            }
        });

        // Hide all views
        document.querySelectorAll('.view-section').forEach(view => {
            view.classList.remove('active');
            view.classList.add('hidden');
        });

        // Show target view
        const targetView = document.getElementById(`view-${route}`);
        if (targetView) {
            targetView.classList.remove('hidden');
            // Small delay to allow display:block to apply before adding class for animation
            setTimeout(() => {
                targetView.classList.add('active');
            }, 10);
            
            // Trigger view-specific render function if it exists
            if (window.views && window.views[route] && typeof window.views[route].render === 'function') {
                window.views[route].render(targetView);
            }
        }
    },

    // Add gamification points
    async addPoints(points, reason) {
        this.state.user.points += points;
        
        // Update rank based on points
        this.updateRank();
        
        // Save
        await this.saveState();
        
        // Update UI
        this.updatePointsDisplay();
        
        // Show toast
        this.showToast(`+${points} Points: ${reason}`, 'success');
        
        // Trigger leaderboard update if active
        if (this.state.currentRoute === 'leaderboard' && window.views.leaderboard.render) {
            window.views.leaderboard.render(document.getElementById('view-leaderboard'));
        }
    },
    
    // Update risk score
    async updateRiskScore(change) {
        this.state.user.riskScore = Math.max(0, Math.min(100, this.state.user.riskScore + change));
        await this.saveState();
        
        // Let dashboard know if active
        if (this.state.currentRoute === 'dashboard' && window.views.dashboard.render) {
            window.views.dashboard.render(document.getElementById('view-dashboard'));
        }
    },

    // Calculate rank
    updateRank() {
        const pts = this.state.user.points;
        let newRank = 'Novice';
        
        if (pts >= 1000) newRank = 'Cyber Ninja';
        else if (pts >= 500) newRank = 'Security Pro';
        else if (pts >= 250) newRank = 'Defender';
        
        if (newRank !== this.state.user.rank) {
            this.state.user.rank = newRank;
            this.showToast(`Rank Up! You are now a ${newRank}`, 'info');
        }
    },

    // Update Points in Sidebar & Navbar
    updatePointsDisplay() {
        // Update name
        const nameEls = document.querySelectorAll('.user-name-display');
        nameEls.forEach(el => el.innerText = this.state.user.name);
        
        // Get initials
        const parts = this.state.user.name.split(' ');
        const initials = parts.length > 1 ? parts[0][0] + parts[1][0] : this.state.user.name.substring(0,2).toUpperCase();
        
        const avatarEls = document.querySelectorAll('.user-initials-display');
        avatarEls.forEach(el => el.innerText = initials);
        
        // Update Points
        const pointsEl = document.getElementById('nav-points');
        if (pointsEl) {
            // Animate number
            const target = this.state.user.points;
            const current = parseInt(pointsEl.innerText) || 0;
            if (current !== target) {
                pointsEl.innerText = target;
                pointsEl.classList.add('animate-pulse', 'text-neon-blue');
                setTimeout(() => {
                    pointsEl.classList.remove('animate-pulse', 'text-neon-blue');
                }, 1000);
            }
        }
    },

    // Show a toast notification
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        
        let icon = 'fa-info-circle';
        let colorClass = 'border-neon-blue text-neon-blue';
        let bgClass = 'bg-blue-900/30';
        
        if (type === 'success') {
            icon = 'fa-check-circle';
            colorClass = 'border-neon-green text-neon-green';
            bgClass = 'bg-green-900/30';
        } else if (type === 'error' || type === 'danger') {
            icon = 'fa-exclamation-triangle';
            colorClass = 'border-neon-red text-neon-red';
            bgClass = 'bg-red-900/30';
        } else if (type === 'warning') {
            icon = 'fa-exclamation-circle';
            colorClass = 'border-yellow-400 text-yellow-400';
            bgClass = 'bg-yellow-900/30';
        }
        
        toast.className = `flex items-center gap-3 p-4 rounded-xl border ${bgClass} ${colorClass} backdrop-blur-md shadow-lg transform translate-x-full opacity-0 transition-all duration-300`;
        
        toast.innerHTML = `
            <i class="fa-solid ${icon} text-lg"></i>
            <span class="font-medium text-white">${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Animate in
        requestAnimationFrame(() => {
            toast.classList.remove('translate-x-full', 'opacity-0');
        });
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.add('translate-x-full', 'opacity-0');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// Global views registry
window.views = {};
