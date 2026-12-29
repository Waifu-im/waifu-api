import { useLocation } from 'react-router-dom';
import { getEnv } from '../utils/env';
import { MetaTags } from '../hooks/useMetaTags';

const Login = () => {
    const location = useLocation();

    const handleOAuthLogin = (provider: 'discord' | 'fluxer') => {
        const from = location.state?.from?.pathname || '/';
        localStorage.setItem('auth_redirect', from);

        const clientId = getEnv(provider === 'discord' ? 'VITE_DISCORD_CLIENT_ID' : 'VITE_FLUXER_CLIENT_ID');
        const redirectUri = getEnv(provider === 'discord' ? 'VITE_DISCORD_REDIRECT_URI' : 'VITE_FLUXER_REDIRECT_URI');

        if (!clientId || !redirectUri) {
            console.error(`${provider} Client ID or Redirect URI is missing in configuration.`);
            alert("Login configuration is missing. Please contact the administrator.");
            return;
        }

        const encodedRedirectUri = encodeURIComponent(redirectUri);
        const scope = encodeURIComponent('identify');

        if (provider === 'discord') {
            const url = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodedRedirectUri}&response_type=code&scope=${scope}`;
            window.location.href = url;
        } else {
            const url = `https://fluxer.app/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodedRedirectUri}&response_type=code&scope=${scope}`;
            window.location.href = url;
        }
    };

    const discordClientId = getEnv('VITE_DISCORD_CLIENT_ID');
    const discordRedirectUri = getEnv('VITE_DISCORD_REDIRECT_URI');
    const fluxerClientId = getEnv('VITE_FLUXER_CLIENT_ID');
    const fluxerRedirectUri = getEnv('VITE_FLUXER_REDIRECT_URI');

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <MetaTags
                title="Sign in"
                description="Sign in with Discord or Fluxer to manage your uploads, albums and API keys."
                noindex
            />
            <div className="w-full max-w-sm bg-card p-8 rounded-2xl border border-border shadow-2xl text-center">
                <h1 className="text-3xl font-black mb-2">Welcome Back</h1>
                <p className="text-muted-foreground mb-8">Access your collection and manage your uploads.</p>

                <button
                    onClick={() => handleOAuthLogin('discord')}
                    disabled={!discordClientId || !discordRedirectUri}
                    className="w-full py-3.5 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/20 flex items-center justify-center gap-3 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
                    </svg>
                    Continue with Discord
                </button>

                {fluxerClientId && fluxerRedirectUri && (
                    <button
                        onClick={() => handleOAuthLogin('fluxer')}
                        className="w-full py-3.5 mt-3 bg-[#00ADD8] hover:bg-[#008FA1] text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-cyan-500/20 flex items-center justify-center gap-3 transform active:scale-95"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                        </svg>
                        Continue with Fluxer
                    </button>
                )}
            </div>
        </div>
    )
}

export default Login;
