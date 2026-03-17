// Dashboard View
window.views.dashboard = {
    render(container) {
        const state = window.app.state;
        const user = state.user;
        const prog = state.progress;

        // Calculate progress metrics
        const totalLessons = 3; // Hardcoded for this demo
        const completedLessons = prog.lessonsCompleted.length;
        const completionRate = Math.round((completedLessons / totalLessons) * 100) || 0;

        // Determine risk level text and color
        let riskColor = 'text-neon-red';
        let riskBg = 'from-red-900/40 to-dark';
        let riskText = 'High Risk';
        let strokeColor = '#ef4444';
        
        if (user.riskScore > 80) {
            riskColor = 'text-neon-green';
            riskBg = 'from-green-900/40 to-dark';
            riskText = 'Secure';
            strokeColor = '#10b981';
        } else if (user.riskScore > 50) {
            riskColor = 'text-yellow-400';
            riskBg = 'from-yellow-900/40 to-dark';
            riskText = 'Moderate Risk';
            strokeColor = '#facc15';
        }

        const html = `
            <div class="max-w-7xl mx-auto space-y-6">
                <!-- Header -->
                <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 class="text-3xl font-heading font-bold text-white mb-2">Welcome back, ${user.name} 👋</h1>
                        <p class="text-slate-400">Here's your current cybersecurity posture and progress.</p>
                    </div>
                    <div class="glass-panel px-6 py-3 rounded-2xl flex items-center gap-4 shadow-lg border border-slate-700/50">
                        <div>
                            <p class="text-xs text-slate-400 uppercase tracking-wider font-semibold">Current Rank</p>
                            <p class="text-lg font-bold text-white flex items-center gap-2">
                                <i class="fa-solid fa-shield-virus text-neon-purple"></i> ${user.rank}
                            </p>
                        </div>
                        <div class="h-10 w-px bg-slate-700"></div>
                        <div>
                            <p class="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Score</p>
                            <p class="text-lg font-bold text-neon-blue flex items-center gap-2">
                                ${user.points} pts
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Main Stats Grid -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <!-- Risk Score Card -->
                    <div class="md:col-span-1 glass-panel rounded-3xl p-6 relative overflow-hidden group hover-card-up flex flex-col items-center justify-center text-center">
                        <div class="absolute inset-0 bg-gradient-to-br ${riskBg} opacity-50 z-0 transition-opacity group-hover:opacity-70"></div>
                        
                        <div class="relative z-10 w-full flex flex-col items-center">
                            <h2 class="text-slate-300 font-medium mb-4">Personal Risk Score</h2>
                            
                            <div class="relative w-40 h-40 mb-4 flex items-center justify-center">
                                <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" stroke-width="8"></circle>
                                    <circle cx="50" cy="50" r="45" fill="none" class="transition-all duration-1000 ease-out"
                                        stroke="${strokeColor}" 
                                        stroke-width="8" 
                                        stroke-dasharray="${2 * Math.PI * 45}" 
                                        stroke-dashoffset="${2 * Math.PI * 45 * (1 - user.riskScore / 100)}"
                                        stroke-linecap="round">
                                    </circle>
                                </svg>
                                <div class="absolute inset-0 flex flex-col items-center justify-center">
                                    <span class="text-4xl font-heading font-bold text-white">${user.riskScore}</span>
                                    <span class="text-xs text-slate-400">/ 100</span>
                                </div>
                            </div>
                            
                            <p class="text-xl font-bold ${riskColor}">${riskText}</p>
                            <p class="text-xs text-slate-400 mt-2">Higher score means better security posture.</p>
                        </div>
                    </div>

                    <!-- Chart Card -->
                    <div class="md:col-span-2 glass-panel rounded-3xl p-6 hover-card-up flex flex-col">
                        <h2 class="text-slate-300 font-medium mb-4 flex items-center justify-between">
                            <span>Threat Detection Progress</span>
                            <i class="fa-solid fa-chart-area text-slate-500"></i>
                        </h2>
                        <div class="flex-1 relative w-full h-48 md:h-full">
                            <canvas id="progressChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Secondary Stats & Next Steps -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    
                    <!-- Quick Stats -->
                    <div class="glass-panel rounded-3xl p-6">
                        <h2 class="text-slate-300 font-medium mb-6">Activity Overview</h2>
                        
                        <div class="space-y-4">
                            <div class="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                                <div class="flex items-center gap-4">
                                    <div class="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple shadow-neon">
                                        <i class="fa-solid fa-graduation-cap"></i>
                                    </div>
                                    <div>
                                        <p class="text-white font-medium">Lessons Completed</p>
                                        <p class="text-xs text-slate-400">Learning modules finished</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-xl font-bold text-white">${completedLessons} <span class="text-sm text-slate-400">/ ${totalLessons}</span></p>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                                <div class="flex items-center gap-4">
                                    <div class="w-10 h-10 rounded-full bg-neon-green/20 flex items-center justify-center text-neon-green shadow-neon-green">
                                        <i class="fa-solid fa-check-double"></i>
                                    </div>
                                    <div>
                                        <p class="text-white font-medium">Quizzes Passed</p>
                                        <p class="text-xs text-slate-400">Knowledge checks cleared</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-xl font-bold text-white">${prog.quizzesPassed.length}</p>
                                </div>
                            </div>

                            <div class="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                                <div class="flex items-center gap-4">
                                    <div class="w-10 h-10 rounded-full bg-neon-red/20 flex items-center justify-center text-neon-red shadow-neon-red">
                                        <i class="fa-solid fa-bug-slash"></i>
                                    </div>
                                    <div>
                                        <p class="text-white font-medium">Phishing Caught</p>
                                        <p class="text-xs text-slate-400">Simulated attacks blocked</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-xl font-bold text-white">${prog.simulationsCaught}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Recommended Action -->
                    <div class="glass-panel rounded-3xl p-6 relative overflow-hidden group hover-card-up">
                        <div class="absolute inset-0 bg-gradient-to-tr from-neon-blue/20 to-transparent opacity-50 transition-opacity group-hover:opacity-100"></div>
                        <div class="relative z-10 flex flex-col h-full justify-between">
                            <div>
                                <span class="inline-block px-3 py-1 bg-neon-blue/20 text-neon-blue rounded-full text-xs font-semibold mb-4 border border-neon-blue/30 shadow-neon">
                                    RECOMMENDED
                                </span>
                                <h2 class="text-2xl font-bold text-white mb-2">Phishing Fundamentals</h2>
                                <p class="text-slate-300 mb-6 text-sm leading-relaxed">
                                    You have a moderate risk associated with email threats. Take our interactive lesson on identifying common phishing tactics to boost your defense score.
                                </p>
                            </div>
                            
                            <button onclick="window.app.navigate('lessons')" class="w-full py-3 px-4 bg-neon-blue hover:bg-blue-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-neon-blue/30 flex items-center justify-center gap-2">
                                Start Lesson <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Initialize Chart after HTML is injected
        setTimeout(() => this.initChart(), 50);
    },

    initChart() {
        const ctx = document.getElementById('progressChart');
        if (!ctx) return;

        // Mock data for the chart
        const state = window.app.state;
        const currentScore = state.user.riskScore;
        const data = [
            Math.max(0, currentScore - 30),
            Math.max(0, currentScore - 20), 
            Math.max(0, currentScore - 15), 
            Math.max(0, currentScore - 5), 
            currentScore
        ];

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Current'],
                datasets: [{
                    label: 'Risk Score Improvement',
                    data: data,
                    borderColor: '#3b82f6', // neon-blue
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    pointBackgroundColor: '#10b981', // neon-green
                    pointBorderColor: '#1e293b',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#94a3b8',
                        borderColor: 'rgba(59, 130, 246, 0.5)',
                        borderWidth: 1,
                        padding: 10,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: { color: '#64748b' }
                    },
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { color: '#64748b' }
                    }
                }
            }
        });
    }
};
