// Simulation View
window.views.simulation = {
    emails: [
        {
            id: 'sim1',
            sender: {
                name: 'IT Support Team',
                email: 'admin@company-it-desk.net', // Suspicious domain
                avatar: 'fa-user-gear',
                color: 'bg-blue-500'
            },
            date: 'Today, 09:42 AM',
            subject: 'URGENT: Password Expiry Notification',
            body: `
                <p>Dear User,</p>
                <p>Your network password is set to expire in exactly 2 hours.</p>
                <p>If you do not update your password immediately, your account will be locked and you will lose access to all company systems.</p>
                <p>Please click the button below to retain your current password or set a new one:</p>
                
                <div class="my-6 text-center">
                    <a href="#" class="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium phishing-link" data-url="http://login-update-portal-secure.com/auth">Update Password Now</a>
                </div>
                
                <p>Thank you,</p>
                <p>IT Helpdesk</p>
            `,
            isPhishing: true,
            threatType: 'Credential Harvesting',
            indicators: [
                'Sense of extreme urgency ("lock your account in 2 hours").',
                'Generic greeting ("Dear User") instead of your name.',
                'The sender domain ("company-it-desk.net") is unusual and not the standard company domain.',
                'The button links to a suspicious external URL ("login-update-portal-secure.com") instead of an internal server.'
            ]
        },
        {
            id: 'sim2',
            sender: {
                name: 'HR Department',
                email: 'hr@yourcompany.com', // Legitimate domain concept
                avatar: 'fa-users',
                color: 'bg-emerald-500'
            },
            date: 'Yesterday, 14:15 PM',
            subject: 'Updated Holiday Schedule 2026',
            body: `
                <p>Hi Team,</p>
                <p>We've updated the corporate holiday calendar for the remainder of 2026. Please review the attached schedule to plan your PTO accordingly.</p>
                <p>If you have any questions regarding rollover days, please reach out to your direct manager.</p>
                
                <div class="my-6 p-4 border border-slate-700 rounded-lg flex items-center gap-4 bg-slate-800/50 hover:bg-slate-800">
                    <div class="h-10 w-10 bg-slate-700 text-slate-300 flex items-center justify-center rounded">
                        <i class="fa-solid fa-file-pdf"></i>
                    </div>
                    <div>
                        <p class="font-medium text-white">Holiday-Schedule-2026.pdf</p>
                        <p class="text-xs text-slate-400">1.2 MB</p>
                    </div>
                    <button class="ml-auto text-slate-400 hover:text-white safe-link">
                        <i class="fa-solid fa-download"></i>
                    </button>
                </div>
                
                <p>Best regards,</p>
                <p>Sarah Jenkins<br>Human Resources Director</p>
            `,
            isPhishing: false,
            threatType: 'None',
            indicators: [
                'Sender address matches the company domain.',
                'Tone is professional and not overly urgent.',
                'Attachment is a standard PDF without executable code.',
                'The context makes sense for general HR communication.'
            ]
        }
    ],

    state: {
        currentIndex: 0,
        completed: false
    },

    render(container) {
        if (this.state.completed) {
            this.renderIntro(container);
            return;
        }

        const email = this.emails[this.state.currentIndex];

        const html = `
            <div class="max-w-5xl mx-auto h-full flex flex-col pt-4 pb-8">
                
                <!-- Header -->
                <div class="mb-6 flex justify-between items-center">
                    <div>
                        <h1 class="text-3xl font-heading font-bold text-white flex items-center gap-3">
                            <i class="fa-solid fa-envelope-open-text text-neon-red"></i> Inbox Simulation
                        </h1>
                        <p class="text-slate-400">Analyze the email below. Is it safe or phishing?</p>
                    </div>
                    
                    <div class="hidden md:flex gap-2">
                        <span class="px-3 py-1 bg-slate-800 rounded-full text-xs font-semibold text-slate-300">Email ${this.state.currentIndex + 1} of ${this.emails.length}</span>
                    </div>
                </div>

                <!-- Simulation Interface -->
                <div class="rounded-3xl border border-slate-700/50 shadow-2xl flex-1 flex flex-col overflow-hidden bg-dark-lighter">
                    
                    <!-- Toolbar (Mock Email Client) -->
                    <div class="h-14 border-b border-slate-700/50 bg-slate-800 flex items-center justify-between px-4">
                        <div class="flex gap-4 text-slate-400">
                            <button class="hover:text-white transition-colors" title="Reply"><i class="fa-solid fa-reply"></i></button>
                            <button class="hover:text-white transition-colors" title="Forward"><i class="fa-solid fa-share"></i></button>
                            <button class="hover:text-neon-red transition-colors" title="Delete"><i class="fa-solid fa-trash-can"></i></button>
                        </div>
                        <div class="text-xs text-slate-500 font-medium">
                            <i class="fa-solid fa-lock text-green-500 mr-1"></i> Secure Connection
                        </div>
                    </div>

                    <!-- Email Header -->
                    <div class="p-6 border-b border-slate-700/50 bg-dark-lighter/50 relative">
                        <h2 class="text-2xl text-white font-medium mb-4">${email.subject}</h2>
                        
                        <div class="flex items-center gap-4">
                            <div class="h-12 w-12 rounded-full ${email.sender.color} flex items-center justify-center text-white text-xl">
                                <i class="fa-solid ${email.sender.avatar}"></i>
                            </div>
                            <div class="flex-1">
                                <p class="text-white font-medium flex items-center gap-2">
                                    ${email.sender.name}
                                    <span class="text-xs text-slate-400 font-normal">&lt;${email.sender.email}&gt;</span>
                                </p>
                                <p class="text-xs text-slate-500">To: you@company.com <span class="mx-2">•</span> ${email.date}</p>
                            </div>
                        </div>
                        
                        <!-- Tooltip mechanism for URLs -->
                        <div id="url-tooltip" class="absolute bottom-2 left-6 bg-slate-900 border border-slate-700 text-slate-300 text-xs py-1 px-2 rounded opacity-0 transition-opacity pointer-events-none z-10 w-auto max-w-sm truncate">
                            url
                        </div>
                    </div>

                    <!-- Email Body -->
                    <div class="p-6 md:p-8 flex-1 overflow-y-auto custom-scrollbar bg-white text-slate-800">
                        <div class="prose max-w-none text-slate-800 p-body-content">
                            ${email.body}
                        </div>
                    </div>

                    <!-- Action Bar -->
                    <div class="p-6 border-t border-slate-700/50 bg-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p class="text-slate-300 font-medium font-heading">Make your decision:</p>
                        
                        <div class="flex gap-4 w-full sm:w-auto">
                            <button onclick="window.views.simulation.submitDecision(true)" class="flex-1 sm:flex-none px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/50 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                <i class="fa-solid fa-burst"></i> Report Phishing
                            </button>
                            
                            <button onclick="window.views.simulation.submitDecision(false)" class="flex-1 sm:flex-none px-6 py-3 bg-green-500/10 hover:bg-green-500/20 text-green-500 border border-green-500/50 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                <i class="fa-solid fa-shield-check"></i> Mark as Safe
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Analysis Modal (Hidden by default) -->
            <div id="analysis-modal" class="fixed inset-0 bg-dark/90 backdrop-blur-sm z-50 hidden flex items-center justify-center p-4">
                <div class="glass-panel w-full max-w-2xl rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden transform scale-95 opacity-0 transition-all duration-300" id="analysis-content">
                    <!-- Injected by JS -->
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Setup Link Hover Interaction for testing URLs
        setTimeout(() => this.setupLinkHovers(), 100);
    },

    setupLinkHovers() {
        const links = document.querySelectorAll('.phishing-link, .safe-link');
        const tooltip = document.getElementById('url-tooltip');
        
        links.forEach(link => {
            link.addEventListener('mouseenter', (e) => {
                const url = e.target.getAttribute('data-url') || e.target.href;
                if(tooltip) {
                    tooltip.textContent = `Url points to: ${url}`;
                    tooltip.style.opacity = '1';
                }
            });
            
            link.addEventListener('mouseleave', () => {
                if(tooltip) tooltip.style.opacity = '0';
            });
            
            link.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent actually navigating away
                window.app.showToast("In the real world, clicking this could compromise your system!", "warning");
            });
        });
    },

    submitDecision(reportedPhishing) {
        const email = this.emails[this.state.currentIndex];
        const isCorrect = reportedPhishing === email.isPhishing;
        const prog = window.app.state.progress;
        
        // Update stats
        if (isCorrect && reportedPhishing) {
            prog.simulationsCaught++;
            window.app.addPoints(100, 'Caught Phishing Email');
            window.app.updateRiskScore(5);
        } else if (!isCorrect && reportedPhishing) {
            // False positive
            window.app.showToast("False Alarm. That email was actually safe.", "info");
        } else if (!isCorrect && !reportedPhishing) {
            // Missed phishing
            prog.simulationsFailed++;
            window.app.updateRiskScore(-10);
            window.app.showToast("You missed a threat! Your risk score dropped.", "error");
        } else if (isCorrect && !reportedPhishing) {
            // Correctly identified safe
            window.app.addPoints(10, 'Verified Safe Email');
        }
        
        this.showAnalysis(isCorrect, email);
    },

    showAnalysis(isCorrect, email) {
        const modal = document.getElementById('analysis-modal');
        const content = document.getElementById('analysis-content');
        
        let headerColor = isCorrect ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30';
        let icon = isCorrect ? 'fa-check-circle' : 'fa-triangle-exclamation';
        let title = isCorrect ? 'Correct Analysis!' : 'Incorrect Analysis';
        let msg = isCorrect 
            ? 'Great job. You correctly identified the nature of this email.' 
            : `You made a mistake. This email was actually <strong>${email.isPhishing ? 'a phishing attack' : 'safe'}</strong>.`;

        const indicatorsList = email.indicators.map(ind => `
            <li class="flex items-start gap-3 mb-3">
                <i class="fa-solid fa-magnifying-glass text-neon-blue mt-1"></i>
                <span class="text-slate-300 text-sm">${ind}</span>
            </li>
        `).join('');

        content.innerHTML = `
            <div class="p-6 border-b ${headerColor} border">
                <div class="flex items-center gap-4">
                    <i class="fa-solid ${icon} text-3xl"></i>
                    <div>
                        <h3 class="text-2xl font-bold font-heading text-white">${title}</h3>
                        <p class="text-sm opacity-90">${msg}</p>
                    </div>
                </div>
            </div>
            
            <div class="p-8 bg-dark/95">
                <h4 class="text-white font-medium mb-4 uppercase tracking-wider text-sm text-slate-400">Threat Analysis: ${email.threatType}</h4>
                <ul class="space-y-2 mb-8 pl-0">
                    ${indicatorsList}
                </ul>
                
                <div class="flex justify-end pt-4 border-t border-slate-700/50">
                    <button onclick="window.views.simulation.next()" class="px-6 py-3 bg-neon-blue hover:bg-blue-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-neon-blue/30">
                        ${this.state.currentIndex === this.emails.length - 1 ? 'Finish Simulation' : 'Next Scenario'} <i class="fa-solid fa-arrow-right ml-2"></i>
                    </button>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        // Trigger animation
        requestAnimationFrame(() => {
            content.classList.remove('scale-95', 'opacity-0');
            content.classList.add('scale-100', 'opacity-100');
        });
    },

    next() {
        // Hide modal
        const modal = document.getElementById('analysis-modal');
        const content = document.getElementById('analysis-content');
        content.classList.remove('scale-100', 'opacity-100');
        content.classList.add('scale-95', 'opacity-0');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            
            if (this.state.currentIndex < this.emails.length - 1) {
                this.state.currentIndex++;
                this.render(document.getElementById('view-simulation'));
            } else {
                this.state.completed = true;
                this.render(document.getElementById('view-simulation'));
                window.app.navigate('dashboard'); // Redirect to dashboard on complete
            }
        }, 300);
    }
};
