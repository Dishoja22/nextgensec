// Lessons View
window.views.lessons = {
    data: [
        {
            id: 'phishing-101',
            title: 'Phishing Fundamentals',
            icon: 'fa-fish',
            color: 'text-neon-red',
            bg: 'bg-red-900/20',
            duration: '5 min',
            points: 50,
            desc: 'Learn how to identify malicious emails masquerading as legitimate communication.',
            content: `
                <h3>What is Phishing?</h3>
                <p>Phishing is a cyber attack that uses disguised email as a weapon. The goal is to trick the email recipient into believing that the message is something they want or need — a request from their bank, for instance, or a note from someone in their company — and to click a link or download an attachment.</p>
                
                <h3>Top Indicators of Phishing:</h3>
                <ul>
                    <li><strong>Urgency or Threats:</strong> "Your account will be suspended if you don't act now!"</li>
                    <li><strong>Suspicious Sender Address:</strong> Looks like a real company but with slight typos (e.g., support@paypa1.com).</li>
                    <li><strong>Generic Greetings:</strong> "Dear Customer" instead of your actual name.</li>
                    <li><strong>Unexpected Attachments:</strong> Especially .zip, .exe, or heavily macro-enabled documents.</li>
                    <li><strong>Mismatched URLs:</strong> Hover over a link before clicking — does the destination match what the text says?</li>
                </ul>
            `
        },
        {
            id: 'passwords-201',
            title: 'Password Security',
            icon: 'fa-key',
            color: 'text-neon-purple',
            bg: 'bg-purple-900/20',
            duration: '7 min',
            points: 100,
            desc: 'Master the art of creating strong passwords and using multi-factor authentication.',
            content: `
                <h3>The Issue with Weak Passwords</h3>
                <p>Simple passwords like 'password123' or 'qwerty' can be cracked in milliseconds. Password reuse across different sites is even more dangerous: if one site is breached, attackers will try that same password everywhere else.</p>

                <h3>Best Practices</h3>
                <ul>
                    <li><strong>Use Passphrases:</strong> Long strings of mostly unrelated words (e.g., <em>"CorrectHorseBatteryStaple"</em>). They are easy to remember but mathematically hard to crack.</li>
                    <li><strong>Use a Password Manager:</strong> Don't try to remember everything. Let a vault generate and store complex passwords for you.</li>
                    <li><strong>Enable Multi-Factor Authentication (MFA):</strong> Always require a second form of verification (like an authenticator app code) when logging in to critical accounts.</li>
                </ul>
            `
        },
        {
            id: 'malware-301',
            title: 'Malware & Ransomware',
            icon: 'fa-bug',
            color: 'text-neon-green',
            bg: 'bg-green-900/20',
            duration: '10 min',
            points: 150,
            desc: 'Understand destructive software and how to protect your devices from infection.',
            content: `
                <h3>Understanding Malware</h3>
                <p>Malware (malicious software) is any software intentionally designed to cause damage to a computer, server, client, or network. Ransomware is a specific type that encrypts your files and demands payment for the decryption key.</p>

                <h3>How Infections Happen</h3>
                <p>Most malware enters systems through user action, such as clicking a malicious link in an email, downloading pirated software, or plugging in an unknown USB drive.</p>
                
                <h3>Defensive Measures</h3>
                <ul>
                    <li>Keep your operating system and applications fully updated to patch vulnerabilities.</li>
                    <li>Use reputable endpoint protection (antivirus) software.</li>
                    <li>Never disable security features to install unauthorized software.</li>
                    <li>Maintain off-site, offline backups of your critical data to recover from ransomware without paying.</li>
                </ul>
            `
        }
    ],

    render(container, lessonId = null) {
        // If a specific lesson is requested, render that
        if (lessonId) {
            this.renderLesson(container, lessonId);
            return;
        }

        // Keep normal rendering of list
        const prog = window.app.state.progress;
        
        // Build cards
        const cardsHtml = this.data.map(lesson => {
            const isCompleted = prog.lessonsCompleted.includes(lesson.id);
            const statusBadge = isCompleted 
                ? `<span class="px-2 py-1 bg-neon-green/20 text-neon-green rounded text-xs font-semibold uppercase"><i class="fa-solid fa-check mr-1"></i> Completed</span>`
                : `<span class="px-2 py-1 bg-slate-700/50 text-slate-300 rounded text-xs font-semibold uppercase"><i class="fa-solid fa-lock-open mr-1"></i> Available</span>`;
            
            return `
                <div class="glass-panel p-6 rounded-3xl hover-card-up flex flex-col h-full cursor-pointer transition-all border border-slate-700/50 hover:border-${lesson.color.split('-')[1]}-500" onclick="window.views.lessons.render(document.getElementById('view-lessons'), '${lesson.id}')">
                    <div class="flex justify-between items-start mb-6">
                        <div class="h-14 w-14 rounded-2xl ${lesson.bg} ${lesson.color} flex items-center justify-center text-2xl shadow-lg border border-slate-700/50">
                            <i class="fa-solid ${lesson.icon}"></i>
                        </div>
                        ${statusBadge}
                    </div>
                    
                    <h3 class="text-xl font-bold text-white mb-2 font-heading">${lesson.title}</h3>
                    <p class="text-slate-400 text-sm mb-6 flex-1">${lesson.desc}</p>
                    
                    <div class="flex items-center justify-between text-xs font-medium border-t border-slate-700/50 pt-4 mt-auto">
                        <span class="text-slate-500"><i class="fa-regular fa-clock mr-1"></i> ${lesson.duration}</span>
                        <span class="text-neon-blue"><i class="fa-solid fa-star mr-1"></i> +${lesson.points} pts</span>
                    </div>
                </div>
            `;
        }).join('');

        const html = `
            <div class="max-w-7xl mx-auto">
                <div class="mb-8">
                    <h1 class="text-3xl font-heading font-bold text-white mb-2">Training Modules</h1>
                    <p class="text-slate-400">Expand your knowledge and earn points by completing interactive lessons.</p>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${cardsHtml}
                </div>
            </div>
        `;
        
        container.innerHTML = html;
        window.scrollTo({top: 0, behavior: 'smooth'});
    },

    // Render a specific lesson
    renderLesson(container, lessonId) {
        const lesson = this.data.find(l => l.id === lessonId);
        if (!lesson) return;

        const isCompleted = window.app.state.progress.lessonsCompleted.includes(lesson.id);
        
        const html = `
            <div class="max-w-4xl mx-auto pb-12">
                <!-- Back Button -->
                <button onclick="window.views.lessons.render(document.getElementById('view-lessons'))" class="text-slate-400 hover:text-white mb-6 flex items-center gap-2 transition-colors">
                    <i class="fa-solid fa-arrow-left"></i> Back to Modules
                </button>
                
                <!-- Lesson Header -->
                <div class="glass-panel p-8 rounded-t-3xl border-b border-slate-700">
                    <div class="flex flex-col md:flex-row gap-6 items-start md:items-center">
                        <div class="h-20 w-20 flex-shrink-0 rounded-3xl ${lesson.bg} ${lesson.color} flex items-center justify-center text-4xl shadow-lg border border-slate-700/50">
                            <i class="fa-solid ${lesson.icon}"></i>
                        </div>
                        <div class="flex-1">
                            <div class="flex gap-2 mb-2">
                                <span class="px-2 py-1 bg-slate-800 rounded text-xs font-semibold text-slate-300 uppercase"><i class="fa-regular fa-clock mr-1"></i> ${lesson.duration}</span>
                                <span class="px-2 py-1 bg-neon-blue/20 rounded text-xs font-semibold text-neon-blue uppercase"><i class="fa-solid fa-star mr-1"></i> ${lesson.points} pts</span>
                            </div>
                            <h1 class="text-3xl lg:text-4xl font-heading font-bold text-white mb-2">${lesson.title}</h1>
                            <p class="text-slate-400 text-lg">${lesson.desc}</p>
                        </div>
                    </div>
                </div>
                
                <!-- Lesson Content -->
                <div class="glass-panel p-8 rounded-b-3xl prose prose-invert prose-slate max-w-none 
                    prose-headings:font-heading prose-headings:text-white prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                    prose-p:text-slate-300 prose-p:leading-relaxed prose-p:mb-6
                    prose-strong:text-white prose-strong:font-semibold
                    prose-ul:text-slate-300 prose-ul:space-y-2 prose-li:marker:text-neon-blue
                    border-x border-b border-slate-700/50">
                    ${lesson.content}
                </div>
                
                <!-- Action Footer -->
                <div class="mt-8 flex justify-end gap-4">
                    ${!isCompleted ? `
                        <button onclick="window.views.lessons.completeLesson('${lesson.id}', ${lesson.points})" class="px-6 py-3 bg-neon-green hover:bg-green-600 text-white rounded-xl font-medium transition-all shadow-lg shadow-neon-green/30 flex items-center gap-2">
                            <i class="fa-solid fa-check"></i> Mark Complete (+${lesson.points} pts)
                        </button>
                    ` : `
                        <div class="px-6 py-3 bg-slate-800 text-neon-green rounded-xl font-medium flex items-center gap-2 border border-neon-green/30">
                            <i class="fa-solid fa-check-double"></i> Completed
                        </div>
                    `}
                    
                    <button onclick="window.app.navigate('quiz')" class="px-6 py-3 bg-neon-blue hover:bg-blue-600 text-white rounded-xl font-medium transition-all shadow-lg shadow-neon-blue/30 flex items-center gap-2">
                        Take Quiz <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
        window.scrollTo({top: 0, behavior: 'smooth'});
    },

    // Mark completion
    completeLesson(lessonId, points) {
        const prog = window.app.state.progress;
        if (!prog.lessonsCompleted.includes(lessonId)) {
            prog.lessonsCompleted.push(lessonId);
            window.app.updateRiskScore(5); // Increase risk score
            window.app.addPoints(points, 'Lesson Completed');
            
            // Re-render
            this.renderLesson(document.getElementById('view-lessons'), lessonId);
        }
    }
};
