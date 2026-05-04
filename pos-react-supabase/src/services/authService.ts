import { supabase } from './supabaseClient';

export const login = async (email: string, password: string) => {
    const { user, error } = await supabase.auth.signIn({
        email,
        password,
    });
    if (error) throw error;
    return user;
};

export const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
};

export const getUser = () => {
    return supabase.auth.user();
};