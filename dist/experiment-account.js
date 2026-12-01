import { projectUrl, publicKey } from './supabase-config.js';

export async function createExperimentAccount() {
  if (!projectUrl || !publicKey) return null;
  const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
  return createClient(projectUrl, publicKey);
}
