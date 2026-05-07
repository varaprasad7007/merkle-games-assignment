// import type { GameDetailResponse, Game } from '../types';

// export const useApi = () => {
//   const config = useRuntimeConfig();
//   const baseURL = config.public.apiBaseUrl as string;

//   const getGameIdsByDateRange = async (from: string, to: string): Promise<number[]> => {
//     try {
//       const response = await $fetch<{ ids: number[] }>(`/games/by-date-range`, {
//         baseURL,
//         query: { from, to }
//       });
//       return response?.ids || [];
//     } catch (e) {
//       console.error(e);
//       return [];
//     }
//   };

//   const getGameById = async (id: number): Promise<Game | null> => {
//     try {
//       const response = await $fetch<GameDetailResponse>(`/games/${id}`, {
//         baseURL
//       });
//       return response?.data || null;
//     } catch (e) {
//       console.error(e);
//       return null;
//     }
//   };

//   const getGameStats = async (id: number): Promise<{ average_rating: number; total_reviews: number } | null> => {
//     try {
//       const response = await $fetch<{ data: { average_rating: number; total_reviews: number } }>(`/games/${id}/stats`, {
//         baseURL
//       });
//       return response?.data || null;
//     } catch (e) {
//       console.error(e);
//       return null;
//     }
//   };

//   const getGames = async (params: { limit?: number; page?: number; genre?: number; platform?: string; search?: string } = {}): Promise<Game[]> => {
//     try {
//       const response = await $fetch<{ data: Game[] }>(`/games`, {
//         baseURL,
//         query: params
//       });
//       return response?.data || [];
//     } catch (e) {
//       console.error(e);
//       return [];
//     }
//   };

//   return {
//     getGameIdsByDateRange,
//     getGameById,
//     getGameStats,
//     getGames
//   };
// };
