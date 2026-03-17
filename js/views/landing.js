// Landing View
window.views.landing = {
    render(container) {
        const html = `
            <div class="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-dark">
                
                <!-- Animated Background Elements -->
                <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
                <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" style="animation-delay: 1.5s;"></div>
                <div class="absolute top-[40%] left-[60%] w-[20%] h-[20%] bg-neon-green/10 rounded-full blur-[80px] pointer-events-none animate-float"></div>

                <!-- Navigation Bar -->
                <nav class="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-shield-halved text-neon-blue text-3xl shadow-neon"></i>
                        <span class="font-heading font-bold text-2xl text-white tracking-wider">PhishShield<span class="text-neon-blue">AI</span></span>
                    </div>
                </nav>

                <!-- Hero Section -->
                <div class="relative z-10 w-full max-w-6xl mx-auto px-6 pt-20 pb-16 text-center flex flex-col items-center">
                    
                    <div class="inline-block px-4 py-1.5 rounded-full border border-slate-700/50 bg-slate-800/50 backdrop-blur-md mb-8 animate-fade-in shadow-lg">
                        <span class="text-neon-green font-semibold text-sm flex items-center gap-2">
                            <span class="relative flex h-2.5 w-2.5">
                              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-green"></span>
                            </span>
                            Version 1.0 Live Now
                        </span>
                    </div>

                    <h1 class="text-5xl md:text-7xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 mb-6 drop-shadow-sm leading-tight max-w-4xl animate-fade-in animate-delay-100">
                        Master Cybersecurity with <br class="hidden md:block" /> 
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple shadow-neon">AI-Powered Training</span>
                    </h1>
                    
                    <p class="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 animate-fade-in animate-delay-200 leading-relaxed text-center">
                        Step entirely into the shoes of a cyber defender. Analyze real-world phishing simulations, complete interactive lessons, and compete on the global leaderboard.
                    </p>
                    
                    <div class="flex flex-col sm:flex-row gap-6 items-center animate-fade-in animate-delay-300">
                        <button onclick="window.app.navigate('dashboard')" class="px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple hover:scale-105 text-white rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg shadow-neon-blue/30 flex items-center gap-3 w-full sm:w-auto justify-center group relative overflow-hidden">
                            <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <span class="relative z-10">Launch Platform</span>
                            <i class="fa-solid fa-rocket relative z-10 group-hover:translate-x-1 transition-transform"></i>
                        </button>
                    </div>
                </div>

                <!-- Features Grid -->
                <div class="relative z-10 w-full max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in" style="animation-delay: 400ms;">
                    
                    <!-- Feature 1 -->
                    <div class="glass-panel p-8 rounded-3xl border border-slate-700/50 hover-card-up text-left group">
                        <div class="h-14 w-14 rounded-2xl bg-blue-900/30 text-neon-blue flex items-center justify-center text-2xl mb-6 shadow-neon border border-blue-500/30 group-hover:bg-neon-blue/20 transition-colors">
                            <i class="fa-solid fa-envelope-circle-check"></i>
                        </div>
                        <h3 class="text-xl font-bold text-white mb-3 font-heading">Phishing Simulation</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">Analyze highly realistic mock-emails to detect credential harvesting and malicious attachments in a safe environment.</p>
                    </div>

                    <!-- Feature 2 -->
                    <div class="glass-panel p-8 rounded-3xl border border-slate-700/50 hover-card-up text-left group">
                        <div class="h-14 w-14 rounded-2xl bg-purple-900/30 text-neon-purple flex items-center justify-center text-2xl mb-6 shadow-lg shadow-neon-purple/20 border border-purple-500/30 group-hover:bg-neon-purple/20 transition-colors">
                            <i class="fa-solid fa-robot"></i>
                        </div>
                        <h3 class="text-xl font-bold text-white mb-3 font-heading">AI Security Assistant</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">Stuck on a concept? Our integrated Gemini-powered AI chatbot provides instant, context-aware cybersecurity guidance.</p>
                    </div>

                    <!-- Feature 3 -->
                    <div class="glass-panel p-8 rounded-3xl border border-slate-700/50 hover-card-up text-left group">
                        <div class="h-14 w-14 rounded-2xl bg-green-900/30 text-neon-green flex items-center justify-center text-2xl mb-6 shadow-neon-green border border-green-500/30 group-hover:bg-neon-green/20 transition-colors">
                            <i class="fa-solid fa-trophy"></i>
                        </div>
                        <h3 class="text-xl font-bold text-white mb-3 font-heading">Gamified Learning</h3>
                        <p class="text-slate-400 text-sm leading-relaxed">Earn points, unlock badges, and climb the global leaderboard to officially certify yourself as a Cyber Ninja.</p>
                    </div>

                </div>
            </div>
        `;

        container.innerHTML = html;
        window.scrollTo({top: 0, behavior: 'smooth'});
    }
};
