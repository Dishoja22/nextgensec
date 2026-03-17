// Leaderboard View
window.views.leaderboard = {
    async render(container) {
        const state = window.app.state;
        const curUser = state.user;

        // Show loading state
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center p-12">
                <i class="fa-solid fa-circle-notch fa-spin text-4xl text-neon-blue mb-4"></i>
                <p class="text-slate-400 font-medium animate-pulse">Syncing with global network...</p>
            </div>
        `;

        try {
            // Fetch real data from Supabase
            let allUsers = [];
            if (window.api && window.app.state.session) {
                allUsers = await window.api.getLeaderboard();
            } else {
                // Fallback / Logged out state
                allUsers = [
                    { name: 'Alex Security', points: 1250, rank: 'Cyber Ninja' },
                    { name: 'Sarah Firewall', points: 980, rank: 'Security Pro' },
                    { name: 'Marcus Defender', points: 750, rank: 'Security Pro' }
                ];
            }

            // Decorate users with avatars and colors
            const colors = ['bg-emerald-500', 'bg-blue-500', 'bg-purple-500', 'bg-rose-500', 'bg-amber-500', 'bg-teal-500'];
            
            allUsers = allUsers.map((u, i) => {
                const isCurrent = window.app.state.session && u.id === window.app.state.session.user.id;
                
                // Get initials
                const parts = u.name.split(' ');
                const initials = parts.length > 1 ? parts[0][0] + parts[1][0] : u.name.substring(0,2).toUpperCase();
                
                return {
                    ...u,
                    name: isCurrent ? u.name + ' (You)' : u.name,
                    avatar: initials,
                    color: isCurrent ? 'bg-gradient-to-tr from-neon-purple to-neon-blue' : colors[i % colors.length],
                    isCurrent: isCurrent
                };
            });

            // If current user is logged in but not in the top 50 strictly by DB, they might be missing. 
            // In a real app we'd fetch their exact rank. For now, ensure they are in the list if they have points.
            const hasCurrentUser = allUsers.some(u => u.isCurrent);
            if (window.app.state.session && !hasCurrentUser && curUser.points > 0) {
                 const parts = curUser.name.split(' ');
                 const initials = parts.length > 1 ? parts[0][0] + parts[1][0] : curUser.name.substring(0,2).toUpperCase();
                 
                 allUsers.push({
                     id: window.app.state.session.user.id,
                     name: curUser.name + ' (You)',
                     points: curUser.points,
                     rank: curUser.rank,
                     avatar: initials,
                     color: 'bg-gradient-to-tr from-neon-purple to-neon-blue',
                     isCurrent: true
                 });
                 
                 // Resort
                 allUsers.sort((a, b) => b.points - a.points);
            }

            // Find user's new rank position
            const userPosition = window.app.state.session ? (allUsers.findIndex(u => u.isCurrent) + 1) : '-';

            // Generate Rows
        const rowsHtml = allUsers.map((u, index) => {
            const isTop3 = index < 3;
            let rankBadge = `<span class="text-slate-500 font-bold w-6 text-center">${index + 1}</span>`;
            
            if (index === 0) rankBadge = `<div class="w-8 h-8 rounded-full bg-yellow-400/20 text-yellow-400 flex items-center justify-center shadow-lg shadow-yellow-400/20 border border-yellow-400/30"><i class="fa-solid fa-trophy text-sm"></i></div>`;
            else if (index === 1) rankBadge = `<div class="w-8 h-8 rounded-full bg-slate-300/20 text-slate-300 flex items-center justify-center border border-slate-300/30"><i class="fa-solid fa-medal text-sm"></i></div>`;
            else if (index === 2) rankBadge = `<div class="w-8 h-8 rounded-full bg-orange-700/20 text-orange-400 flex items-center justify-center border border-orange-700/30"><i class="fa-solid fa-award text-sm"></i></div>`;

            const highlightClass = u.isCurrent ? 'bg-slate-800/80 border-neon-blue shadow-lg shadow-neon-blue/10 transform scale-[1.02] z-10' : 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50';

            return `
                <div class="flex items-center gap-4 p-4 rounded-2xl border ${highlightClass} transition-all duration-300 relative">
                    ${u.isCurrent ? '<div class="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-neon-blue rounded-r-full"></div>' : ''}
                    
                    <div class="w-10 flex justify-center shrink-0">
                        ${rankBadge}
                    </div>
                    
                    <div class="h-12 w-12 rounded-full ${u.color} flex items-center justify-center text-white font-bold text-lg shrink-0 border border-white/10 shadow-inner">
                        ${u.avatar}
                    </div>
                    
                    <div class="flex-1 min-w-0">
                        <p class="text-white font-bold truncate text-lg ${u.isCurrent ? 'text-neon-blue' : ''}">${u.name}</p>
                        <p class="text-xs text-slate-400 flex items-center gap-1">
                            <i class="fa-solid fa-shield-virus opacity-70"></i> ${u.rank}
                        </p>
                    </div>
                    
                    <div class="text-right shrink-0">
                        <p class="text-2xl font-bold font-heading text-white">${u.points}</p>
                        <p class="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Points</p>
                    </div>
                </div>
            `;
        }).join('');

        const html = `
            <div class="max-w-4xl mx-auto h-full flex flex-col pt-4 pb-12">
                
                <!-- Header Component -->
                <div class="glass-panel p-8 rounded-3xl border border-slate-700/50 mb-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                    <div class="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-transparent pointer-events-none"></div>
                    
                    <div class="relative z-10 text-center md:text-left">
                        <h1 class="text-4xl font-heading font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-3">
                            <i class="fa-solid fa-ranking-star text-yellow-500"></i> Global Rankings
                        </h1>
                        <p class="text-slate-400">Compete with your peers to become a Cyber Ninja.</p>
                    </div>
                    
                    <div class="relative z-10 flex gap-4 bg-dark/50 p-4 rounded-2xl border border-slate-700/50">
                        <div class="text-center px-4">
                            <p class="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">Your Rank</p>
                            <p class="text-3xl font-bold text-white">#${userPosition}</p>
                        </div>
                        <div class="w-px bg-slate-700"></div>
                        <div class="text-center px-4">
                            <p class="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">Your Points</p>
                            <p class="text-3xl font-bold text-neon-blue">${curUser.points}</p>
                        </div>
                    </div>
                </div>

                <!-- Leaderboard List -->
                <div class="glass-panel p-6 rounded-3xl border border-slate-700/50 flex-1">
                    <div class="flex justify-between items-center mb-6 px-2">
                        <h3 class="text-slate-300 font-medium uppercase tracking-wider text-sm">Top Defenders</h3>
                        <div class="flex gap-2">
                            <button class="px-3 py-1 bg-slate-700 text-white rounded-md text-xs font-semibold">Global</button>
                            <button class="px-3 py-1 text-slate-400 hover:text-white rounded-md text-xs font-semibold transition-colors">Department</button>
                        </div>
                    </div>
                    
                    <div class="space-y-3">
                        ${rowsHtml}
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        window.scrollTo({top: 0, behavior: 'smooth'});
        
        } catch (error) {
            console.error('Error rendering leaderboard', error);
            container.innerHTML = `
                <div class="h-full flex flex-col items-center justify-center p-12 text-center text-red-400">
                    <i class="fa-solid fa-triangle-exclamation text-4xl mb-4"></i>
                    <p>Failed to connect to the global network.</p>
                </div>
            `;
        }
    }
};
