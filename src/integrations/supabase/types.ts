export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activite_assignes: {
        Row: {
          activite_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activite_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          activite_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activite_assignes_activite_id_fkey"
            columns: ["activite_id"]
            isOneToOne: false
            referencedRelation: "activites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activite_assignes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      activite_biens: {
        Row: {
          activite_id: string
          bien_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          activite_id: string
          bien_id: string
          created_at?: string
          id?: string
        }
        Update: {
          activite_id?: string
          bien_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activite_biens_activite_id_fkey"
            columns: ["activite_id"]
            isOneToOne: false
            referencedRelation: "activites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activite_biens_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
        ]
      }
      activite_commentaires: {
        Row: {
          activite_id: string
          auteur: string
          contenu: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          activite_id: string
          auteur: string
          contenu: string
          created_at?: string
          id?: string
        }
        Update: {
          activite_id?: string
          auteur?: string
          contenu?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activite_commentaires_activite_id_fkey"
            columns: ["activite_id"]
            isOneToOne: false
            referencedRelation: "activites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activite_commentaires_auteur_fkey"
            columns: ["auteur"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      activites: {
        Row: {
          archive: boolean
          assigne_a: string
          bien_id: string | null
          contact_id: string | null
          contrat_id: string | null
          created_at: string
          created_by: string | null
          date_debut: string | null
          date_fin: string | null
          honoraire_id: string | null
          id: string
          impaye_id: string | null
          impot_foncier_id: string | null
          lieu: string | null
          lot_id: string | null
          notes: string | null
          priorite: string
          recurrence: string
          statut: string
          titre: string
          transaction_id: string | null
          travaux_id: string | null
          type_activite: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive?: boolean
          assigne_a: string
          bien_id?: string | null
          contact_id?: string | null
          contrat_id?: string | null
          created_at?: string
          created_by?: string | null
          date_debut?: string | null
          date_fin?: string | null
          honoraire_id?: string | null
          id?: string
          impaye_id?: string | null
          impot_foncier_id?: string | null
          lieu?: string | null
          lot_id?: string | null
          notes?: string | null
          priorite?: string
          recurrence?: string
          statut?: string
          titre: string
          transaction_id?: string | null
          travaux_id?: string | null
          type_activite?: string
          updated_at?: string
        }
        Update: {
          archive?: boolean
          assigne_a?: string
          bien_id?: string | null
          contact_id?: string | null
          contrat_id?: string | null
          created_at?: string
          created_by?: string | null
          date_debut?: string | null
          date_fin?: string | null
          honoraire_id?: string | null
          id?: string
          impaye_id?: string | null
          impot_foncier_id?: string | null
          lieu?: string | null
          lot_id?: string | null
          notes?: string | null
          priorite?: string
          recurrence?: string
          statut?: string
          titre?: string
          transaction_id?: string | null
          travaux_id?: string | null
          type_activite?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "activites_assigne_a_fkey"
            columns: ["assigne_a"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_honoraire_id_fkey"
            columns: ["honoraire_id"]
            isOneToOne: false
            referencedRelation: "honoraires_fiscaux"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_impaye_id_fkey"
            columns: ["impaye_id"]
            isOneToOne: false
            referencedRelation: "impayes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_impot_foncier_id_fkey"
            columns: ["impot_foncier_id"]
            isOneToOne: false
            referencedRelation: "impots_fonciers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions_commerciales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activites_travaux_id_fkey"
            columns: ["travaux_id"]
            isOneToOne: false
            referencedRelation: "travaux"
            referencedColumns: ["id"]
          },
        ]
      }
      affectations: {
        Row: {
          created_at: string
          created_by: string | null
          echeance_id: string
          id: string
          mode: string
          montant: number
          paiement_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          echeance_id: string
          id?: string
          mode?: string
          montant: number
          paiement_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          echeance_id?: string
          id?: string
          mode?: string
          montant?: number
          paiement_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "affectations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affectations_echeance_id_fkey"
            columns: ["echeance_id"]
            isOneToOne: false
            referencedRelation: "echeances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affectations_echeance_id_fkey"
            columns: ["echeance_id"]
            isOneToOne: false
            referencedRelation: "echeances_actives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affectations_paiement_id_fkey"
            columns: ["paiement_id"]
            isOneToOne: false
            referencedRelation: "paiements"
            referencedColumns: ["id"]
          },
        ]
      }
      affectations_historique: {
        Row: {
          action: string
          affectation_id: string | null
          ancienne_valeur: string | null
          auteur: string | null
          created_at: string
          echeance_id: string | null
          id: string
          nouvelle_valeur: string | null
          paiement_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          affectation_id?: string | null
          ancienne_valeur?: string | null
          auteur?: string | null
          created_at?: string
          echeance_id?: string | null
          id?: string
          nouvelle_valeur?: string | null
          paiement_id?: string | null
        }
        Update: {
          action?: string
          affectation_id?: string | null
          ancienne_valeur?: string | null
          auteur?: string | null
          created_at?: string
          echeance_id?: string | null
          id?: string
          nouvelle_valeur?: string | null
          paiement_id?: string | null
        }
        Relationships: []
      }
      app_config: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      biens: {
        Row: {
          adresse: string | null
          archive: boolean
          bailleur_id: string | null
          created_at: string
          date_fin_gestion: string | null
          gestionnaire_id: string | null
          id: string
          id_externe: string | null
          motif_archivage: string | null
          notes: string | null
          source: string
          statut: string
          surface: number | null
          titre: string
          type_bien: string | null
          type_operation: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          archive?: boolean
          bailleur_id?: string | null
          created_at?: string
          date_fin_gestion?: string | null
          gestionnaire_id?: string | null
          id?: string
          id_externe?: string | null
          motif_archivage?: string | null
          notes?: string | null
          source?: string
          statut?: string
          surface?: number | null
          titre: string
          type_bien?: string | null
          type_operation?: string | null
          updated_at?: string
        }
        Update: {
          adresse?: string | null
          archive?: boolean
          bailleur_id?: string | null
          created_at?: string
          date_fin_gestion?: string | null
          gestionnaire_id?: string | null
          id?: string
          id_externe?: string | null
          motif_archivage?: string | null
          notes?: string | null
          source?: string
          statut?: string
          surface?: number | null
          titre?: string
          type_bien?: string | null
          type_operation?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "biens_bailleur_id_fkey"
            columns: ["bailleur_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "biens_gestionnaire_id_fkey"
            columns: ["gestionnaire_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      charges: {
        Row: {
          bien_id: string
          created_at: string
          date: string
          decompte_mois: string | null
          frequence: string
          id: string
          libelle: string
          mois_rattachement: string
          montant: number
          recurrence_debut: string | null
          recurrence_fin: string | null
          recurrente: boolean
          statut_imputation: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bien_id: string
          created_at?: string
          date: string
          decompte_mois?: string | null
          frequence?: string
          id?: string
          libelle: string
          mois_rattachement?: string
          montant: number
          recurrence_debut?: string | null
          recurrence_fin?: string | null
          recurrente?: boolean
          statut_imputation?: string
          updated_at?: string
        }
        Update: {
          bien_id?: string
          created_at?: string
          date?: string
          decompte_mois?: string | null
          frequence?: string
          id?: string
          libelle?: string
          mois_rattachement?: string
          montant?: number
          recurrence_debut?: string | null
          recurrence_fin?: string | null
          recurrente?: boolean
          statut_imputation?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "charges_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_doublons_ignores: {
        Row: {
          contact_a_id: string
          contact_b_id: string
          created_at: string
          created_by: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          contact_a_id: string
          contact_b_id: string
          created_at?: string
          created_by?: string | null
          id?: string
        }
        Update: {
          contact_a_id?: string
          contact_b_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_doublons_ignores_contact_a_id_fkey"
            columns: ["contact_a_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_doublons_ignores_contact_b_id_fkey"
            columns: ["contact_b_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          archive: boolean
          archive_bien_id: string | null
          created_at: string
          email: string | null
          fusionne_avec_id: string | null
          gestionnaire_id: string | null
          id: string
          id_externe: string | null
          interlocuteur: string | null
          nom: string
          notes: string | null
          prenom: string | null
          source: string
          telephone: string | null
          type_contact: string | null
          type_entite: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive?: boolean
          archive_bien_id?: string | null
          created_at?: string
          email?: string | null
          fusionne_avec_id?: string | null
          gestionnaire_id?: string | null
          id?: string
          id_externe?: string | null
          interlocuteur?: string | null
          nom: string
          notes?: string | null
          prenom?: string | null
          source?: string
          telephone?: string | null
          type_contact?: string | null
          type_entite?: string
          updated_at?: string
        }
        Update: {
          archive?: boolean
          archive_bien_id?: string | null
          created_at?: string
          email?: string | null
          fusionne_avec_id?: string | null
          gestionnaire_id?: string | null
          id?: string
          id_externe?: string | null
          interlocuteur?: string | null
          nom?: string
          notes?: string | null
          prenom?: string | null
          source?: string
          telephone?: string | null
          type_contact?: string | null
          type_entite?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_fusionne_avec_id_fkey"
            columns: ["fusionne_avec_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_gestionnaire_id_fkey"
            columns: ["gestionnaire_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contrat_modifications_proposees: {
        Row: {
          ancienne_valeur: string | null
          champ_modifie: string
          commentaire: string | null
          contrat_id: string
          created_at: string
          id: string
          nouvelle_valeur: string | null
          propose_par: string
          statut: string
          traite_le: string | null
          traite_par: string | null
        }
        ComputedFields: never
        Insert: {
          ancienne_valeur?: string | null
          champ_modifie: string
          commentaire?: string | null
          contrat_id: string
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          propose_par: string
          statut?: string
          traite_le?: string | null
          traite_par?: string | null
        }
        Update: {
          ancienne_valeur?: string | null
          champ_modifie?: string
          commentaire?: string | null
          contrat_id?: string
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          propose_par?: string
          statut?: string
          traite_le?: string | null
          traite_par?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contrat_modifications_proposees_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contrat_modifications_proposees_propose_par_fkey"
            columns: ["propose_par"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contrat_modifications_proposees_traite_par_fkey"
            columns: ["traite_par"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contrats: {
        Row: {
          archive: boolean
          created_at: string
          date_debut: string | null
          date_fin: string | null
          depot_garantie: number | null
          id: string
          locataire_id: string | null
          lot_id: string
          loyer_mensuel: number | null
          notes: string | null
          statut: string
          transaction_origine_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive?: boolean
          created_at?: string
          date_debut?: string | null
          date_fin?: string | null
          depot_garantie?: number | null
          id?: string
          locataire_id?: string | null
          lot_id: string
          loyer_mensuel?: number | null
          notes?: string | null
          statut?: string
          transaction_origine_id?: string | null
          updated_at?: string
        }
        Update: {
          archive?: boolean
          created_at?: string
          date_debut?: string | null
          date_fin?: string | null
          depot_garantie?: number | null
          id?: string
          locataire_id?: string | null
          lot_id?: string
          loyer_mensuel?: number | null
          notes?: string | null
          statut?: string
          transaction_origine_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contrats_locataire_id_fkey"
            columns: ["locataire_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contrats_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contrats_transaction_origine_id_fkey"
            columns: ["transaction_origine_id"]
            isOneToOne: false
            referencedRelation: "transactions_commerciales"
            referencedColumns: ["id"]
          },
        ]
      }
      decompte_sequence: {
        Row: {
          annee: number
          dernier_numero: number
        }
        ComputedFields: never
        Insert: {
          annee: number
          dernier_numero?: number
        }
        Update: {
          annee?: number
          dernier_numero?: number
        }
        Relationships: []
      }
      decomptes: {
        Row: {
          annee: number
          bien_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          donnees: NonNullable<Json>
          id: string
          numero: number
          numero_affiche: string
          pdf_path: string | null
          periode_debut: string
          periodicite: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee: number
          bien_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          donnees: NonNullable<Json>
          id?: string
          numero: number
          numero_affiche: string
          pdf_path?: string | null
          periode_debut: string
          periodicite: string
          updated_at?: string
        }
        Update: {
          annee?: number
          bien_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          donnees?: NonNullable<Json>
          id?: string
          numero?: number
          numero_affiche?: string
          pdf_path?: string | null
          periode_debut?: string
          periodicite?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "decomptes_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "decomptes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      echeances: {
        Row: {
          contrat_id: string
          created_at: string
          created_by: string | null
          date_acte_commissaire: string | null
          date_assignation: string | null
          date_derniere_relance: string | null
          date_echeance: string
          date_mise_en_demeure: string | null
          etape_traitement: string
          id: string
          impaye_origine_id: string | null
          montant_affecte: number
          montant_du: number
          notes: string | null
          periode: string
          service_en_charge: string
          statut: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contrat_id: string
          created_at?: string
          created_by?: string | null
          date_acte_commissaire?: string | null
          date_assignation?: string | null
          date_derniere_relance?: string | null
          date_echeance: string
          date_mise_en_demeure?: string | null
          etape_traitement?: string
          id?: string
          impaye_origine_id?: string | null
          montant_affecte?: number
          montant_du?: number
          notes?: string | null
          periode: string
          service_en_charge?: string
          statut?: string
          updated_at?: string
        }
        Update: {
          contrat_id?: string
          created_at?: string
          created_by?: string | null
          date_acte_commissaire?: string | null
          date_assignation?: string | null
          date_derniere_relance?: string | null
          date_echeance?: string
          date_mise_en_demeure?: string | null
          etape_traitement?: string
          id?: string
          impaye_origine_id?: string | null
          montant_affecte?: number
          montant_du?: number
          notes?: string | null
          periode?: string
          service_en_charge?: string
          statut?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "echeances_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "echeances_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "echeances_impaye_origine_id_fkey"
            columns: ["impaye_origine_id"]
            isOneToOne: false
            referencedRelation: "impayes"
            referencedColumns: ["id"]
          },
        ]
      }
      echeances_historique: {
        Row: {
          ancienne_valeur: string | null
          auteur: string | null
          champ: string
          created_at: string
          echeance_id: string
          id: string
          nouvelle_valeur: string | null
        }
        ComputedFields: never
        Insert: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ: string
          created_at?: string
          echeance_id: string
          id?: string
          nouvelle_valeur?: string | null
        }
        Update: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ?: string
          created_at?: string
          echeance_id?: string
          id?: string
          nouvelle_valeur?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "echeances_historique_echeance_id_fkey"
            columns: ["echeance_id"]
            isOneToOne: false
            referencedRelation: "echeances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "echeances_historique_echeance_id_fkey"
            columns: ["echeance_id"]
            isOneToOne: false
            referencedRelation: "echeances_actives"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      etats_des_lieux: {
        Row: {
          contrat_id: string | null
          created_at: string
          created_by: string | null
          date_realisation: string
          id: string
          lot_id: string
          observations: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          contrat_id?: string | null
          created_at?: string
          created_by?: string | null
          date_realisation: string
          id?: string
          lot_id: string
          observations?: string | null
          type: string
        }
        Update: {
          contrat_id?: string | null
          created_at?: string
          created_by?: string | null
          date_realisation?: string
          id?: string
          lot_id?: string
          observations?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "etats_des_lieux_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "etats_des_lieux_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "lots"
            referencedColumns: ["id"]
          },
        ]
      }
      honoraires_fiscaux: {
        Row: {
          bailleur_id: string
          created_at: string
          created_by: string | null
          id: string
          montant: number
          periode: string | null
          periode_fin: string | null
          statut: string
          type_honoraire: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bailleur_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          montant?: number
          periode?: string | null
          periode_fin?: string | null
          statut?: string
          type_honoraire: string
          updated_at?: string
        }
        Update: {
          bailleur_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          montant?: number
          periode?: string | null
          periode_fin?: string | null
          statut?: string
          type_honoraire?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "honoraires_fiscaux_bailleur_id_fkey"
            columns: ["bailleur_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "honoraires_fiscaux_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      honoraires_historique: {
        Row: {
          ancienne_valeur: string | null
          auteur: string | null
          champ_modifie: string
          created_at: string
          honoraire_id: string
          id: string
          nouvelle_valeur: string | null
        }
        ComputedFields: never
        Insert: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie: string
          created_at?: string
          honoraire_id: string
          id?: string
          nouvelle_valeur?: string | null
        }
        Update: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie?: string
          created_at?: string
          honoraire_id?: string
          id?: string
          nouvelle_valeur?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "honoraires_historique_auteur_fkey"
            columns: ["auteur"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "honoraires_historique_honoraire_id_fkey"
            columns: ["honoraire_id"]
            isOneToOne: false
            referencedRelation: "honoraires_fiscaux"
            referencedColumns: ["id"]
          },
        ]
      }
      impayes: {
        Row: {
          contrat_id: string
          created_at: string
          date_acte_commissaire: string | null
          date_assignation: string | null
          date_dernier_paiement: string | null
          date_derniere_relance: string | null
          date_echeance: string
          date_mise_en_demeure: string | null
          etape_traitement: string
          id: string
          montant_du: number
          montant_paye: number
          notes: string | null
          service_en_charge: string
          statut: string
        }
        ComputedFields: never
        Insert: {
          contrat_id: string
          created_at?: string
          date_acte_commissaire?: string | null
          date_assignation?: string | null
          date_dernier_paiement?: string | null
          date_derniere_relance?: string | null
          date_echeance: string
          date_mise_en_demeure?: string | null
          etape_traitement?: string
          id?: string
          montant_du: number
          montant_paye?: number
          notes?: string | null
          service_en_charge?: string
          statut?: string
        }
        Update: {
          contrat_id?: string
          created_at?: string
          date_acte_commissaire?: string | null
          date_assignation?: string | null
          date_dernier_paiement?: string | null
          date_derniere_relance?: string | null
          date_echeance?: string
          date_mise_en_demeure?: string | null
          etape_traitement?: string
          id?: string
          montant_du?: number
          montant_paye?: number
          notes?: string | null
          service_en_charge?: string
          statut?: string
        }
        Relationships: [
          {
            foreignKeyName: "impayes_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
        ]
      }
      impayes_commentaires: {
        Row: {
          auteur: string
          contenu: string
          created_at: string
          id: string
          impaye_id: string
        }
        ComputedFields: never
        Insert: {
          auteur: string
          contenu: string
          created_at?: string
          id?: string
          impaye_id: string
        }
        Update: {
          auteur?: string
          contenu?: string
          created_at?: string
          id?: string
          impaye_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "impayes_commentaires_impaye_id_fkey"
            columns: ["impaye_id"]
            isOneToOne: false
            referencedRelation: "impayes"
            referencedColumns: ["id"]
          },
        ]
      }
      impayes_historique: {
        Row: {
          ancienne_valeur: string | null
          auteur: string | null
          champ_modifie: string
          created_at: string
          id: string
          impaye_id: string
          nouvelle_valeur: string | null
        }
        ComputedFields: never
        Insert: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie: string
          created_at?: string
          id?: string
          impaye_id: string
          nouvelle_valeur?: string | null
        }
        Update: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie?: string
          created_at?: string
          id?: string
          impaye_id?: string
          nouvelle_valeur?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "impayes_historique_impaye_id_fkey"
            columns: ["impaye_id"]
            isOneToOne: false
            referencedRelation: "impayes"
            referencedColumns: ["id"]
          },
        ]
      }
      impayes_statut_historique: {
        Row: {
          ancien_statut: string | null
          changed_at: string
          changed_by: string | null
          id: string
          impaye_id: string
          nouveau_statut: string
        }
        ComputedFields: never
        Insert: {
          ancien_statut?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: string
          impaye_id: string
          nouveau_statut: string
        }
        Update: {
          ancien_statut?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: string
          impaye_id?: string
          nouveau_statut?: string
        }
        Relationships: [
          {
            foreignKeyName: "impayes_statut_historique_impaye_id_fkey"
            columns: ["impaye_id"]
            isOneToOne: false
            referencedRelation: "impayes"
            referencedColumns: ["id"]
          },
        ]
      }
      imports: {
        Row: {
          created_at: string
          id: string
          importe_par: string | null
          nom_fichier: string
          nombre_erreurs: number
          nombre_lignes: number
          nombre_succes: number
          type_import: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          importe_par?: string | null
          nom_fichier: string
          nombre_erreurs?: number
          nombre_lignes?: number
          nombre_succes?: number
          type_import: string
        }
        Update: {
          created_at?: string
          id?: string
          importe_par?: string | null
          nom_fichier?: string
          nombre_erreurs?: number
          nombre_lignes?: number
          nombre_succes?: number
          type_import?: string
        }
        Relationships: [
          {
            foreignKeyName: "imports_importe_par_fkey"
            columns: ["importe_par"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      impots_fonciers: {
        Row: {
          annee_fiscale: number
          bailleur_id: string
          bien_id: string
          created_at: string
          created_by: string | null
          date_echeance: string
          date_paiement: string | null
          date_recuperation_recu: string | null
          id: string
          montant: number | null
          montant_annuel_total: number | null
          montant_penalite: number | null
          motif_penalite: string | null
          reference_cheque: string | null
          statut: string
          trimestre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee_fiscale: number
          bailleur_id: string
          bien_id: string
          created_at?: string
          created_by?: string | null
          date_echeance: string
          date_paiement?: string | null
          date_recuperation_recu?: string | null
          id?: string
          montant?: number | null
          montant_annuel_total?: number | null
          montant_penalite?: number | null
          motif_penalite?: string | null
          reference_cheque?: string | null
          statut?: string
          trimestre: string
          updated_at?: string
        }
        Update: {
          annee_fiscale?: number
          bailleur_id?: string
          bien_id?: string
          created_at?: string
          created_by?: string | null
          date_echeance?: string
          date_paiement?: string | null
          date_recuperation_recu?: string | null
          id?: string
          montant?: number | null
          montant_annuel_total?: number | null
          montant_penalite?: number | null
          motif_penalite?: string | null
          reference_cheque?: string | null
          statut?: string
          trimestre?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "impots_fonciers_bailleur_id_fkey"
            columns: ["bailleur_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "impots_fonciers_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "impots_fonciers_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      impots_fonciers_historique: {
        Row: {
          ancienne_valeur: string | null
          auteur: string | null
          champ_modifie: string
          created_at: string
          id: string
          impot_foncier_id: string
          nouvelle_valeur: string | null
        }
        ComputedFields: never
        Insert: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie: string
          created_at?: string
          id?: string
          impot_foncier_id: string
          nouvelle_valeur?: string | null
        }
        Update: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie?: string
          created_at?: string
          id?: string
          impot_foncier_id?: string
          nouvelle_valeur?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "impots_fonciers_historique_auteur_fkey"
            columns: ["auteur"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "impots_fonciers_historique_impot_foncier_id_fkey"
            columns: ["impot_foncier_id"]
            isOneToOne: false
            referencedRelation: "impots_fonciers"
            referencedColumns: ["id"]
          },
        ]
      }
      lots: {
        Row: {
          bien_id: string
          created_at: string
          id: string
          label: string
          notes: string | null
          statut: string
          surface: number | null
          type_lot: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bien_id: string
          created_at?: string
          id?: string
          label: string
          notes?: string | null
          statut?: string
          surface?: number | null
          type_lot?: string | null
          updated_at?: string
        }
        Update: {
          bien_id?: string
          created_at?: string
          id?: string
          label?: string
          notes?: string | null
          statut?: string
          surface?: number | null
          type_lot?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lots_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
        ]
      }
      module_access: {
        Row: {
          level: string
          module: string
          role: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          level: string
          module: string
          role: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          level?: string
          module?: string
          role?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "module_access_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          link: string | null
          message: string | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          link?: string | null
          message?: string | null
          read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          link?: string | null
          message?: string | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      paiements: {
        Row: {
          contrat_id: string
          created_at: string
          created_by: string | null
          date_paiement: string
          id: string
          montant: number
          moyen_paiement: string
          notes: string | null
          reference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contrat_id: string
          created_at?: string
          created_by?: string | null
          date_paiement?: string
          id?: string
          montant: number
          moyen_paiement?: string
          notes?: string | null
          reference?: string | null
          updated_at?: string
        }
        Update: {
          contrat_id?: string
          created_at?: string
          created_by?: string | null
          date_paiement?: string
          id?: string
          montant?: number
          moyen_paiement?: string
          notes?: string | null
          reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "paiements_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paiements_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      permissions_overrides: {
        Row: {
          action_key: string
          level: string
          role: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          action_key: string
          level: string
          role: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          action_key?: string
          level?: string
          role?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "permissions_overrides_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
          last_sign_in_at: string | null
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id: string
          last_sign_in_at?: string | null
          role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          last_sign_in_at?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      quittance_sequence: {
        Row: {
          annee: number
          dernier_numero: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee: number
          dernier_numero?: number
          updated_at?: string
        }
        Update: {
          annee?: number
          dernier_numero?: number
          updated_at?: string
        }
        Relationships: []
      }
      quittances: {
        Row: {
          annee: number
          bien: string | null
          contrat_id: string
          created_at: string
          date_reglement: string
          echeance_id: string
          emise_par: string | null
          id: string
          locataire: string | null
          lot: string | null
          mode_reglement: string | null
          montant: number
          numero: number
          numero_affiche: string
          periode: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee: number
          bien?: string | null
          contrat_id: string
          created_at?: string
          date_reglement: string
          echeance_id: string
          emise_par?: string | null
          id?: string
          locataire?: string | null
          lot?: string | null
          mode_reglement?: string | null
          montant: number
          numero: number
          numero_affiche: string
          periode: string
          updated_at?: string
        }
        Update: {
          annee?: number
          bien?: string | null
          contrat_id?: string
          created_at?: string
          date_reglement?: string
          echeance_id?: string
          emise_par?: string | null
          id?: string
          locataire?: string | null
          lot?: string | null
          mode_reglement?: string | null
          montant?: number
          numero?: number
          numero_affiche?: string
          periode?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quittances_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quittances_echeance_id_fkey"
            columns: ["echeance_id"]
            isOneToOne: true
            referencedRelation: "echeances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quittances_echeance_id_fkey"
            columns: ["echeance_id"]
            isOneToOne: true
            referencedRelation: "echeances_actives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quittances_emise_par_fkey"
            columns: ["emise_par"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reclamations: {
        Row: {
          assigne_a: string | null
          bien_id: string
          categorie: string | null
          created_at: string
          created_by: string | null
          date_incident: string | null
          date_limite: string | null
          date_resolution: string | null
          description: string | null
          id: string
          locataire_id: string | null
          overdue_flagged: boolean
          prestataire_contacte: boolean
          prestataire_id: string | null
          priorite: string
          reference: string | null
          solution: string | null
          statut: string
          temps_traitement: number | null
          titre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigne_a?: string | null
          bien_id: string
          categorie?: string | null
          created_at?: string
          created_by?: string | null
          date_incident?: string | null
          date_limite?: string | null
          date_resolution?: string | null
          description?: string | null
          id?: string
          locataire_id?: string | null
          overdue_flagged?: boolean
          prestataire_contacte?: boolean
          prestataire_id?: string | null
          priorite?: string
          reference?: string | null
          solution?: string | null
          statut?: string
          temps_traitement?: number | null
          titre: string
          updated_at?: string
        }
        Update: {
          assigne_a?: string | null
          bien_id?: string
          categorie?: string | null
          created_at?: string
          created_by?: string | null
          date_incident?: string | null
          date_limite?: string | null
          date_resolution?: string | null
          description?: string | null
          id?: string
          locataire_id?: string | null
          overdue_flagged?: boolean
          prestataire_contacte?: boolean
          prestataire_id?: string | null
          priorite?: string
          reference?: string | null
          solution?: string | null
          statut?: string
          temps_traitement?: number | null
          titre?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reclamations_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reclamations_locataire_id_fkey"
            columns: ["locataire_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reclamations_prestataire_id_fkey"
            columns: ["prestataire_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      reclamations_commentaires: {
        Row: {
          auteur: string
          contenu: string
          created_at: string
          id: string
          reclamation_id: string
        }
        ComputedFields: never
        Insert: {
          auteur: string
          contenu: string
          created_at?: string
          id?: string
          reclamation_id: string
        }
        Update: {
          auteur?: string
          contenu?: string
          created_at?: string
          id?: string
          reclamation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reclamations_commentaires_reclamation_id_fkey"
            columns: ["reclamation_id"]
            isOneToOne: false
            referencedRelation: "reclamations"
            referencedColumns: ["id"]
          },
        ]
      }
      reclamations_historique: {
        Row: {
          ancienne_valeur: string | null
          auteur: string | null
          champ_modifie: string
          created_at: string
          id: string
          nouvelle_valeur: string | null
          reclamation_id: string
        }
        ComputedFields: never
        Insert: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie: string
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          reclamation_id: string
        }
        Update: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie?: string
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          reclamation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reclamations_historique_reclamation_id_fkey"
            columns: ["reclamation_id"]
            isOneToOne: false
            referencedRelation: "reclamations"
            referencedColumns: ["id"]
          },
        ]
      }
      reglages_fin_bail: {
        Row: {
          finance_user_id: string | null
          id: number
          technique_user_id: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          finance_user_id?: string | null
          id?: number
          technique_user_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          finance_user_id?: string | null
          id?: number
          technique_user_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reglages_fin_bail_finance_user_id_fkey"
            columns: ["finance_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reglages_fin_bail_technique_user_id_fkey"
            columns: ["technique_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      transactions_commerciales: {
        Row: {
          bien_id: string | null
          contact_id: string
          created_at: string
          date_cloture_prevue: string | null
          date_debut_mandat: string | null
          date_fin_mandat: string | null
          date_visite: string | null
          duree_indeterminee: boolean
          exclusivite: string | null
          gestionnaire_id: string | null
          id: string
          montant_estime: number | null
          motif_perdu: string | null
          notes: string | null
          statut_opportunite: string
          type_transaction: string
        }
        ComputedFields: never
        Insert: {
          bien_id?: string | null
          contact_id: string
          created_at?: string
          date_cloture_prevue?: string | null
          date_debut_mandat?: string | null
          date_fin_mandat?: string | null
          date_visite?: string | null
          duree_indeterminee?: boolean
          exclusivite?: string | null
          gestionnaire_id?: string | null
          id?: string
          montant_estime?: number | null
          motif_perdu?: string | null
          notes?: string | null
          statut_opportunite?: string
          type_transaction: string
        }
        Update: {
          bien_id?: string | null
          contact_id?: string
          created_at?: string
          date_cloture_prevue?: string | null
          date_debut_mandat?: string | null
          date_fin_mandat?: string | null
          date_visite?: string | null
          duree_indeterminee?: boolean
          exclusivite?: string | null
          gestionnaire_id?: string | null
          id?: string
          montant_estime?: number | null
          motif_perdu?: string | null
          notes?: string | null
          statut_opportunite?: string
          type_transaction?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_commerciales_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_commerciales_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_commerciales_gestionnaire_id_fkey"
            columns: ["gestionnaire_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      travaux: {
        Row: {
          assigne_a: string | null
          bien_id: string
          budget_depense: number
          budget_prevu: number | null
          categorie: string | null
          charge_financiere: string | null
          commentaire_intervention: string | null
          created_at: string
          created_by: string | null
          date_debut: string | null
          date_echeance: string | null
          date_fin: string | null
          date_intervention_prevue: string | null
          date_intervention_reelle: string | null
          date_reelle: string | null
          description: string | null
          etat_des_lieux_id: string | null
          heure_intervention: string | null
          id: string
          lot_id: string | null
          motif_refus: string | null
          notes: string | null
          origine: string | null
          priorite: string
          reclamation_id: string | null
          reference: string | null
          reference_cheque: string | null
          statut: string
          titre: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigne_a?: string | null
          bien_id: string
          budget_depense?: number
          budget_prevu?: number | null
          categorie?: string | null
          charge_financiere?: string | null
          commentaire_intervention?: string | null
          created_at?: string
          created_by?: string | null
          date_debut?: string | null
          date_echeance?: string | null
          date_fin?: string | null
          date_intervention_prevue?: string | null
          date_intervention_reelle?: string | null
          date_reelle?: string | null
          description?: string | null
          etat_des_lieux_id?: string | null
          heure_intervention?: string | null
          id?: string
          lot_id?: string | null
          motif_refus?: string | null
          notes?: string | null
          origine?: string | null
          priorite?: string
          reclamation_id?: string | null
          reference?: string | null
          reference_cheque?: string | null
          statut?: string
          titre: string
          updated_at?: string
        }
        Update: {
          assigne_a?: string | null
          bien_id?: string
          budget_depense?: number
          budget_prevu?: number | null
          categorie?: string | null
          charge_financiere?: string | null
          commentaire_intervention?: string | null
          created_at?: string
          created_by?: string | null
          date_debut?: string | null
          date_echeance?: string | null
          date_fin?: string | null
          date_intervention_prevue?: string | null
          date_intervention_reelle?: string | null
          date_reelle?: string | null
          description?: string | null
          etat_des_lieux_id?: string | null
          heure_intervention?: string | null
          id?: string
          lot_id?: string | null
          motif_refus?: string | null
          notes?: string | null
          origine?: string | null
          priorite?: string
          reclamation_id?: string | null
          reference?: string | null
          reference_cheque?: string | null
          statut?: string
          titre?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "travaux_bien_id_fkey"
            columns: ["bien_id"]
            isOneToOne: false
            referencedRelation: "biens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "travaux_etat_des_lieux_id_fkey"
            columns: ["etat_des_lieux_id"]
            isOneToOne: false
            referencedRelation: "etats_des_lieux"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "travaux_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "travaux_reclamation_id_fkey"
            columns: ["reclamation_id"]
            isOneToOne: false
            referencedRelation: "reclamations"
            referencedColumns: ["id"]
          },
        ]
      }
      travaux_commentaires: {
        Row: {
          auteur: string
          contenu: string
          created_at: string
          id: string
          travaux_id: string
        }
        ComputedFields: never
        Insert: {
          auteur: string
          contenu: string
          created_at?: string
          id?: string
          travaux_id: string
        }
        Update: {
          auteur?: string
          contenu?: string
          created_at?: string
          id?: string
          travaux_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "travaux_commentaires_travaux_id_fkey"
            columns: ["travaux_id"]
            isOneToOne: false
            referencedRelation: "travaux"
            referencedColumns: ["id"]
          },
        ]
      }
      travaux_devis_complementaires: {
        Row: {
          created_at: string
          created_by: string | null
          date_realisation: string | null
          id: string
          libelle: string
          montant: number
          travaux_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          date_realisation?: string | null
          id?: string
          libelle: string
          montant?: number
          travaux_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          date_realisation?: string | null
          id?: string
          libelle?: string
          montant?: number
          travaux_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "travaux_devis_complementaires_travaux_id_fkey"
            columns: ["travaux_id"]
            isOneToOne: false
            referencedRelation: "travaux"
            referencedColumns: ["id"]
          },
        ]
      }
      travaux_historique: {
        Row: {
          ancienne_valeur: string | null
          auteur: string | null
          champ_modifie: string
          created_at: string
          id: string
          nouvelle_valeur: string | null
          travaux_id: string
        }
        ComputedFields: never
        Insert: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie: string
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          travaux_id: string
        }
        Update: {
          ancienne_valeur?: string | null
          auteur?: string | null
          champ_modifie?: string
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          travaux_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "travaux_historique_travaux_id_fkey"
            columns: ["travaux_id"]
            isOneToOne: false
            referencedRelation: "travaux"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      echeances_actives: {
        Row: {
          contrat_id: string | null
          created_at: string | null
          created_by: string | null
          date_acte_commissaire: string | null
          date_assignation: string | null
          date_derniere_relance: string | null
          date_echeance: string | null
          date_mise_en_demeure: string | null
          etape_traitement: string | null
          id: string | null
          impaye_origine_id: string | null
          montant_affecte: number | null
          montant_du: number | null
          notes: string | null
          periode: string | null
          service_en_charge: string | null
          statut: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "echeances_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "echeances_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "echeances_impaye_origine_id_fkey"
            columns: ["impaye_origine_id"]
            isOneToOne: false
            referencedRelation: "impayes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      affecter_paiement_fifo: {
        Args: { _paiement_id: string }
        Returns: number
      }
      archiver_bien: {
        Args: { _bien_id: string; _date: string; _motif: string }
        Returns: number
      }
      attacher_pdf_decompte: {
        Args: { _decompte_id: string; _path: string }
        Returns: undefined
      }
      can_access_activite: {
        Args: { _activite_id: string; _user_id: string }
        Returns: boolean
      }
      creer_contrat_atomique: { Args: { _payload: Json }; Returns: string }
      decider_travaux: {
        Args: { _decision: string; _motif: string; _travaux_id: string }
        Returns: undefined
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      detect_overdue_reclamations: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      dispatch_notification: {
        Args: {
          _entity_id: string
          _entity_type: string
          _link: string
          _message: string
          _title: string
          _type: string
          _user_id: string
        }
        Returns: undefined
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      emettre_quittance: {
        Args: {
          _bien: string
          _date_reglement: string
          _echeance_id: string
          _locataire: string
          _lot: string
          _mode_reglement: string
        }
        Returns: {
          annee: number
          bien: string | null
          contrat_id: string
          created_at: string
          date_reglement: string
          echeance_id: string
          emise_par: string | null
          id: string
          locataire: string | null
          lot: string | null
          mode_reglement: string | null
          montant: number
          numero: number
          numero_affiche: string
          periode: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "quittances"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      enregistrer_decompte: {
        Args: {
          _bien_id: string
          _charge_ids: string[]
          _donnees: Json
          _periode_debut: string
          _periodicite: string
        }
        Returns: {
          annee: number
          bien_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          donnees: NonNullable<Json>
          id: string
          numero: number
          numero_affiche: string
          pdf_path: string | null
          periode_debut: string
          periodicite: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "decomptes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      enregistrer_paiement_atomique: {
        Args: { _payload: Json }
        Returns: string
      }
      generate_honoraires_reminders: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      generate_quarterly_if_tasks: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      generer_quittances_atomique: { Args: { _payload: Json }; Returns: Json }
      get_juridique_assignee: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      is_christelle_kouassi: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_staff_actif: { Args: Record<PropertyKey, never>; Returns: boolean }
      log_impaye_cloture: {
        Args: { _from_etape: string; _impaye_id: string; _note: string }
        Returns: undefined
      }
      maj_dates_juridiques: {
        Args: {
          _acte: string
          _assignation: string
          _echeance_id: string
          _mise_en_demeure: string
        }
        Returns: undefined
      }
      module_level: { Args: { _module: string }; Returns: string }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      notif_display_name: { Args: { _user_id: string }; Returns: string }
      notify_mention: {
        Args: {
          _entity_id: string
          _entity_type: string
          _link: string
          _message: string
          _title: string
          _user_id: string
        }
        Returns: undefined
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      reaffecter_paiement_atomique: { Args: { _payload: Json }; Returns: Json }
      recompute_echeance: { Args: { _echeance_id: string }; Returns: undefined }
      restaurer_bien: { Args: { _bien_id: string }; Returns: undefined }
      soumettre_travaux_validation: {
        Args: { _travaux_id: string }
        Returns: undefined
      }
      terminer_bail_atomique: { Args: { _payload: Json }; Returns: Json }
      transferer_echeance_juridique: {
        Args: { _echeance_id: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
