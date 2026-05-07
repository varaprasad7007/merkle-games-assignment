import { ref, computed } from "vue";
import type { Ref } from "vue";
import type { Game, GameDetailResponse } from "../types";

export class GamesService {
  #games = ref<Game[]>([]);
  #currentGame = ref<Game | null>(null);
  #gameStats = ref<{ average_rating: number; total_reviews: number } | null>(
    null,
  );
  #loading = ref(false);
  #error = ref<any>(null);
  #gamesCache = new Map<number, Game>();
  #statsCache = new Map<
    number,
    { average_rating: number; total_reviews: number }
  >();
  #dateRangeIds = ref<number[]>([]);

  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }
  getGamesRef(): Ref<Game[]> {
    return this.#games;
  }
  getCurrentGameRef(): Ref<Game | null> {
    return this.#currentGame;
  }
  getGameStatsRef(): Ref<{
    average_rating: number;
    total_reviews: number;
  } | null> {
    return this.#gameStats;
  }
  getLoadingRef(): Ref<boolean> {
    return this.#loading;
  }
  getErrorRef(): Ref<any> {
    return this.#error;
  }
  getGamesCount() {
    return computed(() => this.#games.value.length);
  }
  getHasError() {
    return computed(() => !!this.#error.value);
  }
  getIsLoading() {
    return computed(() => this.#loading.value);
  }
  setGames(value: Game[]): void {
    this.#games.value = value;
  }
  setCurrentGame(value: Game | null): void {
    this.#currentGame.value = value;
  }
  setGameStats(
    value: { average_rating: number; total_reviews: number } | null,
  ): void {
    this.#gameStats.value = value;
  }
  async fetchGameIdsByDateRange(from: string, to: string): Promise<number[]> {
    this.#loading.value = true;
    this.#error.value = null;

    try {
      console.debug("Fetching game IDs by date range:", { from, to });
      const response = await $fetch<{ ids: number[] }>(`/games/by-date-range`, {
        baseURL: this.baseURL,
        query: { from, to },
      });

      this.#dateRangeIds.value = response?.ids || [];
      console.debug("Fetched game IDs:", this.#dateRangeIds.value);

      return this.#dateRangeIds.value;
    } catch (err) {
      console.error("Error fetching game IDs by date range:", err);
      this.#error.value = err;
      this.#dateRangeIds.value = [];
      return [];
    } finally {
      this.#loading.value = false;
    }
  }
  async fetchGameById(id: number): Promise<Game | null> {
    if (this.#gamesCache.has(id)) {
      const cachedGame = this.#gamesCache.get(id)!;
      this.#currentGame.value = cachedGame;
      return cachedGame;
    }

    this.#loading.value = true;
    this.#error.value = null;

    try {
      const response = await $fetch<GameDetailResponse>(`/games/${id}`, {
        baseURL: this.baseURL,
      });

      const game = response?.data || null;

      if (game) {
        this.#gamesCache.set(id, game);
        this.#currentGame.value = game;
      }

      return game;
    } catch (err) {
      console.error(" Error fetching game:", err);
      this.#error.value = err;
      return null;
    } finally {
      this.#loading.value = false;
    }
  }
  async fetchGameStats(
    id: number,
  ): Promise<{ average_rating: number; total_reviews: number } | null> {
    if (this.#statsCache.has(id)) {
      const cachedStats = this.#statsCache.get(id)!;
      this.#gameStats.value = cachedStats;
      return cachedStats;
    }

    try {
      console.debug("Fetching game stats:", id);
      const response = await $fetch<{
        data: { average_rating: number; total_reviews: number };
      }>(`/games/${id}/stats`, {
        baseURL: this.baseURL,
      });

      const stats = response?.data || null;

      if (stats) {
        this.#statsCache.set(id, stats);
        this.#gameStats.value = stats;
      }

      return stats;
    } catch (err) {
      console.error("Error fetching game stats:", err);
      this.#error.value = err;
      return null;
    }
  }

  async loadGamesByIds(ids: number[]): Promise<Game[]> {
    if (!ids || ids.length === 0) {
      return [];
    }

    this.#loading.value = true;
    this.#error.value = null;

    try {
      console.debug("Games-Service called with IDs:");

      const gamePromises = ids.map(async (id) => {
        const [game, stats] = await Promise.all([
          this.fetchGameById(id),
          this.fetchGameStats(id),
        ]);

        if (game && stats) {
          return {
            ...game,
            average_rating: stats.average_rating || 0,
            total_reviews: stats.total_reviews || 0,
          } as Game;
        }
        return null;
      });

      const results = await Promise.all(gamePromises);
      const games = results.filter((g): g is Game => g !== null);

      this.#games.value = games;
      console.debug("Games api fetched and structured:");

      return games;
    } catch (err) {
      console.error("games-service Error loading games:", err);
      this.#error.value = err;
      this.#games.value = [];
      return [];
    } finally {
      this.#loading.value = false;
    }
  }
  async fetchGames(
    params: {
      limit?: number;
      page?: number;
      genre?: number;
      platform?: string;
      search?: string;
    } = {},
  ): Promise<Game[]> {
    this.#loading.value = true;
    this.#error.value = null;

    try {
      console.debug("Fetching games with params:", params);

      const response = await $fetch<{ data: Game[] }>(`/games`, {
        baseURL: this.baseURL,
        query: params,
      });

      const games = response?.data || [];
      this.#games.value = games;

      console.debug("Fetched games:", games.length);
      return games;
    } catch (err) {
      console.error("Error fetching games:", err);
      this.#error.value = err;
      this.#games.value = [];
      return [];
    } finally {
      this.#loading.value = false;
    }
  }
  shuffleAndSlice(ids: number[], count: number): number[] {
    return [...ids].sort(() => 0.5 - Math.random()).slice(0, count);
  }
  getFullImageUrl(url: string, apiBaseUrl: string): string {
    if (url.startsWith("/media")) {
      const rootUrl = apiBaseUrl.replace("/api/v1", "");
      console.info(
        apiBaseUrl,
        "getFullImageUrl:",
        `${rootUrl}${url}`,
        "rootUrl",
        rootUrl,
      );
      return `${rootUrl}${url}`;
    }
    return url;
  }
  getHeroImage(game: Game | null): string | undefined {
    if (!game || !game.images) return undefined;

    const artwork = game.images.find((img) => img.image_type === "Artwork");
    const screenshot = game.images.find(
      (img) => img.image_type === "Screenshot",
    );
    const cover = game.images.find((img) => img.image_type === "Cover");

    const selected = artwork || screenshot || cover || game.images[0];
    return selected?.image_url;
  }

  formatDate(dateString: string): string {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
}
export const useGamesService = (): GamesService => {
  const config = useRuntimeConfig();
  const baseURL = config.public.apiBaseUrl as string;
  return new GamesService(baseURL);
};
