// Quiz View
window.views.quiz = {
    questions: [
        {
            id: 'q1',
            text: "Which of the following is the most common indicator of a phishing email?",
            options: [
                "It is sent from a known contact's exact email address.",
                "It creates a sense of urgency, pressuring you to act quickly.",
                "It contains a link to internal company resources.",
                "It uses your correct first and last name in the greeting."
            ],
            correctIndex: 1,
            explanation: "Attackers often try to panic victims into ignoring warning signs (like mismatched sender domains or suspicious links) by claiming immediate action is required to avoid a negative consequence."
        },
        {
            id: 'q2',
            text: "What makes a passphrase more secure than a complex 8-character password?",
            options: [
                "It uses more special characters.",
                "It is mathematically harder to guess due to its extended length.",
                "It requires changing less frequently.",
                "It is automatically encrypted by the browser."
            ],
            correctIndex: 1,
            explanation: "Length is generally more important than complexity against brute-force attacks. A 20-character phrase of dictionary words takes exponentially longer to crack than an 8-character string of random symbols."
        },
        {
            id: 'q3',
            text: "What is the primary purpose of Ransomware?",
            options: [
                "To steal credit card numbers silently.",
                "To use your computer to mine cryptocurrency.",
                "To infect web browsers with intrusive advertisements.",
                "To encrypt files and lock access until payment is made."
            ],
            correctIndex: 3,
            explanation: "Ransomware takes a user's files hostage through strong encryption, demanding payment (often cryptocurrency) in exchange for the decryption key."
        },
        {
            id: 'q4',
            text: "Before clicking a link in an email, the best practice is to...",
            options: [
                "Click it while holding the Shift key.",
                "Forward it to an IT person to check.",
                "Hover the mouse over the link to reveal the actual destination URL.",
                "Run an antivirus scan on your computer."
            ],
            correctIndex: 2,
            explanation: "Hovering over a link will display the true destination address in the tooltip or the bottom corner of your browser/email client, allowing you to verify if it matches expectation."
        }
    ],

    state: {
        currentIndex: 0,
        userAnswers: [],
        score: 0,
        isFinished: false
    },

    reset() {
        this.state = {
            currentIndex: 0,
            userAnswers: new Array(this.questions.length).fill(null),
            score: 0,
            isFinished: false
        };
    },

    render(container) {
        if (this.state.isFinished) {
            this.renderResults(container);
            return;
        }

        const q = this.questions[this.state.currentIndex];
        const progress = Math.round((this.state.currentIndex / this.questions.length) * 100);

        // Options HTML
        const optionsHtml = q.options.map((opt, index) => {
            const isSelected = this.state.userAnswers[this.state.currentIndex] === index;
            return `
                <label class="block relative cursor-pointer group mb-4">
                    <input type="radio" name="answer" value="${index}" class="peer sr-only custom-radio" onchange="window.views.quiz.selectAnswer(${index})" ${isSelected ? 'checked' : ''}>
                    
                    <div class="p-5 rounded-2xl border-2 border-slate-700/50 bg-slate-800/30 transition-all
                                group-hover:border-neon-blue group-hover:bg-slate-800/60
                                flex items-center gap-4">
                        
                        <!-- Custom Radio Indicator -->
                        <div class="indicator w-6 h-6 rounded-full border-2 border-slate-500 flex-shrink-0 transition-all flex items-center justify-center">
                            <div class="w-2.5 h-2.5 rounded-full bg-white opacity-0 transition-opacity peer-checked:opacity-100"></div>
                        </div>
                        
                        <span class="text-slate-300 md:text-lg peer-checked:text-white transition-colors flex-1">${opt}</span>
                    </div>
                </label>
            `;
        }).join('');

        const isAnswered = this.state.userAnswers[this.state.currentIndex] !== null;

        const html = `
            <div class="max-w-3xl mx-auto h-full flex flex-col pt-4 pb-12">
                <!-- Header & Progress -->
                <div class="mb-8">
                    <div class="flex justify-between items-end mb-4">
                        <div>
                            <h2 class="text-neon-green font-semibold uppercase tracking-wider text-sm mb-1">Knowledge Check</h2>
                            <h1 class="text-3xl font-heading font-bold text-white">Question ${this.state.currentIndex + 1} of ${this.questions.length}</h1>
                        </div>
                        <span class="text-slate-400 font-medium">${progress}%</span>
                    </div>
                    
                    <!-- Progress Bar -->
                    <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500 ease-out" style="width: ${progress}%"></div>
                    </div>
                </div>

                <!-- Question Card -->
                <div class="glass-panel p-6 md:p-8 rounded-3xl border border-slate-700/50 shadow-2xl flex-1 flex flex-col">
                    <h3 class="text-2xl text-white font-medium mb-8 leading-snug">
                        ${q.text}
                    </h3>
                    
                    <div class="flex-1">
                        ${optionsHtml}
                    </div>

                    <!-- Footer Controls -->
                    <div class="flex justify-between items-center mt-8 pt-6 border-t border-slate-700/50">
                        <button onclick="window.views.quiz.prev()" class="px-5 py-2.5 text-slate-400 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed font-medium flex items-center gap-2" ${this.state.currentIndex === 0 ? 'disabled' : ''}>
                            <i class="fa-solid fa-arrow-left"></i> Previous
                        </button>
                        
                        <button onclick="window.views.quiz.next()" class="px-8 py-3 ${isAnswered ? 'bg-neon-blue hover:bg-blue-600' : 'bg-slate-700 text-slate-400 cursor-not-allowed'} text-white rounded-xl font-medium transition-all flex items-center gap-2" ${!isAnswered ? 'disabled' : ''}>
                            ${this.state.currentIndex === this.questions.length - 1 ? 'Submit Quiz <i class="fa-solid fa-check"></i>' : 'Next Question <i class="fa-solid fa-arrow-right"></i>'}
                        </button>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
    },

    selectAnswer(index) {
        this.state.userAnswers[this.state.currentIndex] = index;
        // Re-render to update selected state and enable next button
        this.render(document.getElementById('view-quiz'));
    },

    prev() {
        if (this.state.currentIndex > 0) {
            this.state.currentIndex--;
            this.render(document.getElementById('view-quiz'));
        }
    },

    next() {
        if (this.state.userAnswers[this.state.currentIndex] === null) return;

        if (this.state.currentIndex < this.questions.length - 1) {
            this.state.currentIndex++;
            this.render(document.getElementById('view-quiz'));
        } else {
            this.finish();
        }
    },

    finish() {
        // Calculate Score
        this.state.score = 0;
        this.state.userAnswers.forEach((ans, idx) => {
            if (ans === this.questions[idx].correctIndex) {
                this.state.score++;
            }
        });

        this.state.isFinished = true;
        this.render(document.getElementById('view-quiz'));
    },

    renderResults(container) {
        const total = this.questions.length;
        const score = this.state.score;
        const percentage = Math.round((score / total) * 100);
        
        let pass = percentage >= 75;
        let pointsEarned = pass ? 200 : 0;
        
        // Define color themes based on pass/fail
        let themeMain = pass ? 'neon-green' : 'neon-red';
        let themeIcon = pass ? 'fa-trophy' : 'fa-triangle-exclamation';
        let themeMsg = pass ? 'Assessment Passed!' : 'Review Required';
        let themeSub = pass ? 'Excellent work analyzing threats.' : 'You missed a few critical concepts.';

        // Process Answers Review
        const reviewHtml = this.questions.map((q, idx) => {
            const uAns = this.state.userAnswers[idx];
            const isCorrect = uAns === q.correctIndex;
            
            return `
                <div class="mb-6 p-6 rounded-2xl ${isCorrect ? 'bg-green-900/10 border-green-500/30' : 'bg-red-900/10 border-red-500/30'} border transition-colors">
                    <p class="text-white font-medium mb-4"><span class="text-slate-400 mr-2">Q${idx + 1}.</span> ${q.text}</p>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                        <div class="p-3 rounded-lg ${isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}">
                            <span class="block text-xs uppercase opacity-70 mb-1">Your Answer</span>
                            ${uAns !== null ? q.options[uAns] : 'Skipped'}
                            <i class="fa-solid ${isCorrect ? 'fa-check' : 'fa-xmark'} float-right mt-1"></i>
                        </div>
                        
                        ${!isCorrect ? `
                        <div class="p-3 rounded-lg bg-green-500/20 text-green-400">
                            <span class="block text-xs uppercase opacity-70 mb-1">Correct Answer</span>
                            ${q.options[q.correctIndex]}
                        </div>` : ''}
                    </div>
                    
                    <div class="p-4 rounded-xl bg-slate-800/80 text-slate-300 text-sm border-l-4 border-neon-blue">
                        <strong>Explanation:</strong> ${q.explanation}
                    </div>
                </div>
            `;
        }).join('');

        const html = `
            <div class="max-w-4xl mx-auto py-8">
                
                <!-- Results Header -->
                <div class="glass-panel p-10 rounded-3xl border border-slate-700/50 shadow-2xl text-center mb-8 relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-b from-${themeMain}/10 to-transparent pointer-events-none"></div>
                    
                    <div class="w-24 h-24 mx-auto bg-${themeMain}/20 rounded-full flex items-center justify-center text-4xl text-${themeMain} mb-6 shadow-lg shadow-${themeMain}/20">
                        <i class="fa-solid ${themeIcon}"></i>
                    </div>
                    
                    <h1 class="text-4xl font-heading font-bold text-white mb-2">${themeMsg}</h1>
                    <p class="text-slate-400 text-lg mb-8">${themeSub}</p>
                    
                    <div class="flex flex-col sm:flex-row justify-center items-center gap-6">
                        <div class="bg-slate-800/80 px-8 py-4 rounded-2xl border border-slate-700">
                            <p class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Final Score</p>
                            <p class="text-3xl font-bold text-white">${percentage}% <span class="text-sm text-slate-500 font-normal">(${score}/${total})</span></p>
                        </div>
                        
                        ${pass ? `
                        <div class="bg-neon-blue/10 px-8 py-4 rounded-2xl border border-neon-blue/30 shadow-neon">
                            <p class="text-xs uppercase tracking-wider text-neon-blue font-semibold mb-1">Reward</p>
                            <p class="text-3xl font-bold text-neon-blue">+${pointsEarned} <span class="text-sm font-normal">pts</span></p>
                        </div>` : ''}
                    </div>
                    
                    <div class="mt-8 flex justify-center gap-4">
                        <button onclick="window.views.quiz.reset(); window.views.quiz.render(document.getElementById('view-quiz'))" class="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors">
                            <i class="fa-solid fa-rotate-right mr-2"></i> Retake Quiz
                        </button>
                        
                        ${pass ? `
                        <button onclick="window.views.quiz.claimReward(); window.app.navigate('dashboard')" class="px-6 py-3 bg-${themeMain} hover:bg-${themeMain.replace('neon-','').replace('green','emerald')}-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-${themeMain}/30">
                            Claim Reward & Continue
                        </button>
                        ` : ''}
                    </div>
                </div>

                <!-- Detailed Review -->
                <h2 class="text-2xl font-bold text-white mb-6">Detailed Review</h2>
                <div class="space-y-4">
                    ${reviewHtml}
                </div>
                
            </div>
        `;

        container.innerHTML = html;
        window.scrollTo({top: 0, behavior: 'smooth'});
    },

    claimReward() {
         const prog = window.app.state.progress;
         // Prevent double claiming
         if (!prog.quizzesPassed.includes('general-q1')) {
            prog.quizzesPassed.push('general-q1');
            window.app.updateRiskScore(10);
            window.app.addPoints(200, 'Quiz Passed');
            this.reset();
         }
    }
};
