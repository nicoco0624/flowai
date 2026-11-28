-- Migration: ajoute greeting_message à la table agents
-- À exécuter dans Supabase SQL Editor

ALTER TABLE agents ADD COLUMN IF NOT EXISTS greeting_message TEXT;
