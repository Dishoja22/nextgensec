// Auth View
window.views.auth = {
    state: {
        mode: 'login', // 'login' or 'register'
        isLoading: false
    },

    render(container) {
        const isLogin = this.state.mode === 'login';
        
        const html = `
            <div class="min-h-screen w-full flex items-center justify-center relative bg-dark p-6">
                <!-- Background Elements -->
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-dark to-dark -z-10"></div>
                
                <div class="w-full max-w-md animate-fade-in relative z-10">
                    <!-- Logo -->
                    <div class="flex justify-center items-center gap-2 mb-8">
                        <i class="fa-solid fa-shield-halved text-neon-blue text-4xl shadow-neon"></i>
                        <span class="font-heading font-bold text-3xl text-white tracking-wider">PhishShield<span class="text-neon-blue">AI</span></span>
                    </div>
                    
                    <!-- Auth Card -->
                    <div class="glass-panel p-8 rounded-3xl border border-slate-700/50 shadow-2xl relative overflow-hidden">
                        <!-- Top glow -->
                        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue"></div>
                        
                        <h2 class="text-2xl font-bold text-white mb-2 font-heading text-center">
                            ${isLogin ? 'Welcome Back' : 'Create Account'}
                        </h2>
                        <p class="text-slate-400 text-sm text-center mb-8">
                            ${isLogin ? 'Enter your credentials to access the platform.' : 'Join the cybersecurity training program.'}
                        </p>
                        
                        <form id="auth-form" onsubmit="window.views.auth.handleSubmit(event)">
                            
                            ${!isLogin ? `
                            <div class="mb-4">
                                <label class="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Full Name</label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                                        <i class="fa-solid fa-user text-sm"></i>
                                    </div>
                                    <input type="text" id="auth-name" required class="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors" placeholder="Alex Security">
                                </div>
                            </div>
                            ` : ''}

                            <div class="mb-4">
                                <label class="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Email Address</label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                                        <i class="fa-solid fa-envelope text-sm"></i>
                                    </div>
                                    <input type="email" id="auth-email" required class="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors" placeholder="you@company.com">
                                </div>
                            </div>
                            
                            <div class="mb-8">
                                <label class="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Password</label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                                        <i class="fa-solid fa-lock text-sm"></i>
                                    </div>
                                    <input type="password" id="auth-password" required minlength="6" class="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors" placeholder="••••••••">
                                </div>
                                ${!isLogin ? '<p class="text-xs text-slate-500 mt-2">Must be at least 6 characters.</p>' : ''}
                            </div>
                            
                            <button type="submit" id="auth-submit" class="w-full py-3.5 bg-neon-blue hover:bg-blue-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-neon-blue/30 flex items-center justify-center gap-2 group">
                                ${this.state.isLoading ? '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...' : `<span>${isLogin ? 'Sign In' : 'Register'}</span><i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>`}
                            </button>
                        </form>
                        
                        <div class="mt-6 text-center text-sm border-t border-slate-700/50 pt-6">
                            <span class="text-slate-400">${isLogin ? "Don't have an account?" : "Already have an account?"}</span>
                            <button onclick="window.views.auth.toggleMode()" class="text-neon-blue font-semibold hover:text-blue-400 ml-1 transition-colors">
                                ${isLogin ? 'Register now' : 'Sign in'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
        
        // Setup landing page button to point here instead of straight to dashboard
        this.updateLandingButton();
    },

    toggleMode() {
        this.state.mode = this.state.mode === 'login' ? 'register' : 'login';
        this.render(document.getElementById('view-auth'));
    },
    
    updateLandingButton() {
        // Change the "Launch Platform" button on the landing page to route to Auth 
        // if user is not logged in.
        const landingView = document.getElementById('view-landing');
        if(landingView) {
            const btn = landingView.querySelector('button');
            if(btn && !window.app.state.session) {
                btn.setAttribute('onclick', "window.app.navigate('auth')");
                btn.querySelector('span').innerText = "Sign In to Start";
            } else if (btn) {
                btn.setAttribute('onclick', "window.app.navigate('dashboard')");
                btn.querySelector('span').innerText = "Go to Dashboard";
            }
        }
    },

    setLoading(loading) {
        this.state.isLoading = loading;
        const btn = document.getElementById('auth-submit');
        if (btn) {
            btn.disabled = loading;
            if (loading) {
                btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
                btn.classList.add('opacity-70');
            } else {
                const isLogin = this.state.mode === 'login';
                btn.innerHTML = `<span>${isLogin ? 'Sign In' : 'Register'}</span><i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>`;
                btn.classList.remove('opacity-70');
            }
        }
    },

    async handleSubmit(e) {
        e.preventDefault();
        
        const email = document.getElementById('auth-email').value.trim();
        const password = document.getElementById('auth-password').value;
        const nameField = document.getElementById('auth-name');
        
        if (!email || !password) return;
        
        this.setLoading(true);
        
        try {
            if (this.state.mode === 'login') {
                const data = await window.api.signIn(email, password);
                window.app.state.session = data.session;
                window.app.showToast('Successfully signed in!', 'success');
                
            } else {
                const name = nameField ? nameField.value.trim() : 'New User';
                const data = await window.api.signUp(email, password, name);
                
                if (data.session) {
                    window.app.state.session = data.session;
                    window.app.showToast('Account created successfully!', 'success');
                } else {
                    window.app.showToast('Please check your email to verify your account.', 'info');
                    this.setLoading(false);
                    return; // Don't redirect yet
                }
            }
            
            // Re-initialize app state with the new active session
            await window.app.init();
            
        } catch (error) {
            window.app.showToast(error.message || 'Authentication failed.', 'error');
            console.error('Auth Error:', error);
            this.setLoading(false);
        }
    },
    
    async handleLogout() {
        try {
            await window.api.signOut();
            window.app.state.session = null;
            
            // Reset state logically
            window.app.state.user = {
                name: 'User Demo',
                points: 0,
                riskScore: 65,
                rank: 'Novice'
            };
            window.app.state.progress = {
                lessonsCompleted: [],
                quizzesPassed: [],
                simulationsCaught: 0,
                simulationsFailed: 0
            };
            
            window.app.showToast('Signed out successfully.', 'info');
            window.app.navigate('landing');
            
        } catch(e) {
             window.app.showToast('Failed to sign out.', 'error');
        }
    }
};
