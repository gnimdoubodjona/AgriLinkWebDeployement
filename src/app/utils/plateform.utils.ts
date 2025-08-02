// Tu dois protéger les appels à localStorage pour qu’ils ne soient faits que côté client, pas lors du rendu côté serveur.

export function isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
  