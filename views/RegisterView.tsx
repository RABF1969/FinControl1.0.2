
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface RegisterViewProps {
    onLoginClick: () => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({ onLoginClick }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const { signUpWithEmail } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return setError('As senhas não coincidem');
        }

        setLoading(true);
        setError(null);
        try {
            const { error } = await signUpWithEmail(email, password);
            if (error) throw error;
            setSuccess(true);
        } catch (err: any) {
            setError(err.message || 'Falha ao criar conta');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-background-light dark:bg-background-dark">
                <div className="w-full max-w-sm p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl text-center">
                    <div className="flex items-center justify-center w-12 h-12 mx-auto rounded-full bg-green-100 text-green-600 mb-4">
                        <span className="material-symbols-outlined text-3xl">check</span>
                    </div>
                    <h2 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Conta criada!</h2>
                    <p className="text-slate-500 mb-6">Verifique seu email para confirmar o cadastro.</p>
                    <button
                        onClick={onLoginClick}
                        className="w-full py-3 font-bold text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors"
                    >
                        Fazer Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-sm p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl">
                <div className="flex flex-col items-center mb-6">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Criar Conta</h1>
                    <p className="text-sm text-slate-500">Comece a controlar suas finanças hoje</p>
                </div>

                {error && (
                    <div className="p-3 mb-4 text-sm text-red-500 bg-red-100 rounded-lg dark:bg-red-900/20">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                            placeholder="seu@email.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Senha</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                            placeholder="••••••••"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Confirmar Senha</label>
                        <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 mt-2 font-bold text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Cadastrando...' : 'Cadastrar'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                    Já tem uma conta?{' '}
                    <button onClick={onLoginClick} className="font-bold text-primary hover:underline">
                        Entrar
                    </button>
                </div>
            </div>
        </div>
    );
};
