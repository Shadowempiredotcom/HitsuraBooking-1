import { getSupabase, isSupabaseConfigured } from './supabase';
import type { User } from '@shared/schema';

export class AuthService {
  async signUp(email: string, password: string, userData: {
    name: string;
    username: string;
    profession?: string;
    bio?: string;
    location?: string;
  }) {
    if (!isSupabaseConfigured) throw new Error('Auth not available: Supabase not configured');
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: userData.name,
          username: userData.username,
          profession: userData.profession,
          bio: userData.bio,
          location: userData.location,
          role: 'provider'
        }
      }
    });

    if (error) throw error;
    return data;
  }

  async signIn(email: string, password: string) {
    if (!isSupabaseConfigured) throw new Error('Auth not available: Supabase not configured');
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  }

  async signOut() {
    if (!isSupabaseConfigured) return;
    const supabase = getSupabase();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  async getCurrentUser() {
    if (!isSupabaseConfigured) throw new Error('Auth not available: Supabase not configured');
    const supabase = getSupabase();
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  }

  async getSession() {
    if (!isSupabaseConfigured) throw new Error('Auth not available: Supabase not configured');
    const supabase = getSupabase();
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  }
}

export const authService = new AuthService();