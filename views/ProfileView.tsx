
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface ProfileViewProps {
    onBack: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onBack }) => {
    const { user, signOut } = useAuth();
    const [loading, setLoading] = useState(false);
    const [fullName, setFullName] = useState('');
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (user) {
            setFullName(user.user_metadata?.full_name || '');
            setAvatarUrl(user.user_metadata?.avatar_url || null);
        }
    }, [user]);

    const handleUpdateProfile = async () => {
        try {
            setLoading(true);
            const { error } = await supabase.auth.updateUser({
                data: { full_name: fullName, avatar_url: avatarUrl }
            });

            if (error) throw error;
            alert('Perfil atualizado com sucesso!');
        } catch (error: any) {
            console.error('Error updating profile:', error);
            alert('Erro ao atualizar perfil: ' + error.message);
        } finally {
            setLoading(false);
        }
    };


    const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true);
            if (!event.target.files || event.target.files.length === 0) {
                throw new Error('Você precisa selecionar uma imagem para upload.');
            }

            const file = event.target.files[0];

            // Immediate local preview
            const objectUrl = URL.createObjectURL(file);
            setAvatarUrl(objectUrl); // Show local immediately

            const fileExt = file.name.split('.').pop();
            const fileName = `${user?.id}-${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath);

            setAvatarUrl(publicUrl); // Update with real URL after upload
        } catch (error: any) {
            console.error('Error uploading avatar:', error);
            alert('Erro ao fazer upload da imagem: ' + error.message);
            // Revert to metadata url if failed
            setAvatarUrl(user?.user_metadata?.avatar_url || null);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark overflow-y-auto no-scrollbar">
            <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <button onClick={onBack} className="flex items-center justify-center w-10 h-10 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-50" disabled={loading}>
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold">Meu Perfil</h1>
                <div className="w-10"></div>
            </header>

            <main className="flex-1 p-6 flex flex-col gap-8 items-center">
                {/* Avatar Section */}
                <div className="relative group">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl bg-slate-200 dark:bg-slate-700">
                        {avatarUrl ? (
                            <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <span className="material-symbols-outlined text-6xl">person</span>
                            </div>
                        )}
                    </div>

                    <label className="absolute bottom-0 right-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-blue-600 transition-colors">
                        {uploading ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <span className="material-symbols-outlined text-xl">photo_camera</span>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarUpload}
                            disabled={uploading || loading}
                            className="hidden"
                        />
                    </label>
                </div>

                {/* Form Section */}
                <div className="w-full space-y-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                        <div className="relative flex items-center">
                            <span className="absolute left-4 material-symbols-outlined text-slate-400">mail</span>
                            <input
                                value={user?.email || ''}
                                readOnly
                                disabled
                                className="w-full rounded-xl border-none bg-slate-100 dark:bg-surface-dark/50 py-4 pl-12 pr-4 text-base font-medium text-slate-500 dark:text-slate-400 cursor-not-allowed"
                                type="email"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nome de Exibição</label>
                        <div className="relative flex items-center">
                            <span className="absolute left-4 material-symbols-outlined text-slate-400">badge</span>
                            <input
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                disabled={loading}
                                className="w-full rounded-xl border-none bg-white dark:bg-surface-dark py-4 pl-12 pr-4 text-base font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary/50 shadow-sm"
                                placeholder="Como você quer ser chamado"
                                type="text"
                            />
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="w-full space-y-3 mt-auto pt-8">
                    <button
                        onClick={handleUpdateProfile}
                        disabled={loading || uploading}
                        className="w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-4 px-6 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <span className="material-symbols-outlined">save</span>
                                Salvar Alterações
                            </>
                        )}
                    </button>

                    <button
                        onClick={signOut}
                        disabled={loading || uploading}
                        className="w-full bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-900/10 dark:hover:bg-red-900/20 font-bold text-lg py-4 px-6 rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-red-200 dark:border-red-900/30"
                    >
                        <span className="material-symbols-outlined">logout</span>
                        Sair da Conta
                    </button>
                </div>
            </main>
        </div>
    );
};
