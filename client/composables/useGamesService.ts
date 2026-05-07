import { inject } from 'vue';
import type { GamesService } from '../services/games-services';
export const useGamesServiceInjection = (): GamesService => {
  const gamesService = inject<GamesService>('gamesService');
  
  if (!gamesService) {
    throw new Error(
      'GamesService is not provided...'
    );
  }
  
  return gamesService;
};
export const useGamesService = useGamesServiceInjection;
