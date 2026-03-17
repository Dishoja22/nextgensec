// Supabase Setup
const SUPABASE_URL = 'https://vqcsnqufxbtovcbkhhos.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_8-Q_1MrQ_L2Nayxaub9rkg_7hCIOcBI';

window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

window.api = {
    // ---- Auth ----
    async signUp(email, password, name) {
        const { data, error } = await window.supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: { name: name }
            }
        });
        if (error) throw error;
        return data;
    },

    async signIn(email, password) {
        const { data, error } = await window.supabaseClient.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
        return data;
    },

    async signOut() {
        const { error } = await window.supabaseClient.auth.signOut();
        if (error) throw error;
    },

    async getSession() {
        const { data: { session }, error } = await window.supabaseClient.auth.getSession();
        if (error) console.error("Error getting session:", error);
        return session;
    },
    
    // ---- Database Data Syncing ----
    
    // Get full user profile (users table + progress table)
    async getUserProfile(userId) {
        // Run both queries in parallel
        const [userResponse, progressResponse] = await Promise.all([
            window.supabaseClient.from('users').select('*').eq('id', userId).single(),
            window.supabaseClient.from('user_progress').select('*').eq('user_id', userId).single()
        ]);
        
        if (userResponse.error) throw userResponse.error;
        if (progressResponse.error && progressResponse.error.code !== 'PGRST116') { // Ignore not found
            throw progressResponse.error;
        }

        return {
            user: userResponse.data,
            progress: progressResponse.data || {
                lessons_completed: [],
                quizzes_passed: [],
                simulations_caught: 0,
                simulations_failed: 0
            }
        };
    },

    // Save points and risk score
    async saveUserStats(userId, points, rank, riskScore) {
        const { error } = await window.supabaseClient
            .from('users')
            .update({ 
                points: points, 
                rank: rank,
                risk_score: riskScore 
            })
            .eq('id', userId);
            
        if (error) throw error;
    },

    // Save progress arrays
    async saveProgress(userId, progressData) {
        const { error } = await window.supabaseClient
            .from('user_progress')
            .upsert({ 
                user_id: userId,
                lessons_completed: progressData.lessonsCompleted || [],
                quizzes_passed: progressData.quizzesPassed || [],
                simulations_caught: progressData.simulationsCaught || 0,
                simulations_failed: progressData.simulationsFailed || 0
            });
            
        if (error) throw error;
    },
    
    // Get global leaderboard
    async getLeaderboard() {
        const { data, error } = await window.supabaseClient
            .from('users')
            .select('id, name, points, rank')
            .order('points', { ascending: false })
            .limit(50);
            
        if (error) throw error;
        return data;
    }
};
