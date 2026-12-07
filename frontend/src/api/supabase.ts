import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "";
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? "";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn(
    "[Supabase] Variables VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY manquantes dans .env.",
  );
}

export const supabase = createClient(
  SUPABASE_URL || "https://placeholder.supabase.co",
  SUPABASE_ANON_KEY || "placeholder-anon-key",
);

export interface ProfilUtilisateur {
  id: string;
  nom_utilisateur: string;
  avatar_url: string;
  consentement_ai_act: boolean;
}

export interface StatistiquesJoueur {
  joueur_id: string;
  parties_jouees: number;
  parties_gagnees: number;
  parties_perdues: number;
  victoires_citoyens: number;
  victoires_creatures: number;
  temps_de_jeu_total_secondes: number;
}

export interface SuccesInfo {
  id: string;
  code: string;
  titre: string;
  description: string;
  icone_badge: string;
  points: number;
  debloque?: boolean;
  debloque_le?: string;
}

