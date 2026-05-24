export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      appuntamenti: {
        Row: {
          id: number;
          paziente_id: number;
          data_ora: string;
          creato_il: string | null;
          nome_visita: string | null;
          nome_struttura: string | null;
          indirizzo_struttura: string | null;
          referti_necessari: string | null;
        };
        Insert: {
          id?: number;
          paziente_id: number;
          data_ora: string;
          creato_il?: string | null;
          nome_visita?: string | null;
          nome_struttura?: string | null;
          indirizzo_struttura?: string | null;
          referti_necessari?: string | null;
        };
        Update: {
          id?: number;
          paziente_id?: number;
          data_ora?: string;
          creato_il?: string | null;
          nome_visita?: string | null;
          nome_struttura?: string | null;
          indirizzo_struttura?: string | null;
          referti_necessari?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "appuntamenti_paziente_id_fkey";
            columns: ["paziente_id"];
            referencedRelation: "pazienti";
            referencedColumns: ["id"];
          },
        ];
      };
      pazienti: {
        Row: {
          id: number;
          nome: string;
          cognome: string;
          data_nascita: string | null;
          note_generali: string | null;
          creato_il: string | null;
        };
        Insert: {
          id?: number;
          nome: string;
          cognome: string;
          data_nascita?: string | null;
          note_generali?: string | null;
          creato_il?: string | null;
        };
        Update: {
          id?: number;
          nome?: string;
          cognome?: string;
          data_nascita?: string | null;
          note_generali?: string | null;
          creato_il?: string | null;
        };
        Relationships: [];
      };
      prestazioni: {
        Row: {
          id: number;
          categoria: string | null;
          creato_il: string | null;
        };
        Insert: {
          id?: number;
          categoria?: string | null;
          creato_il?: string | null;
        };
        Update: {
          id?: number;
          categoria?: string | null;
          creato_il?: string | null;
        };
        Relationships: [];
      };
    };
  };
};

export type AppuntamentoRow =
  Database["public"]["Tables"]["appuntamenti"]["Row"];
export type AppuntamentoInsert =
  Database["public"]["Tables"]["appuntamenti"]["Insert"];
