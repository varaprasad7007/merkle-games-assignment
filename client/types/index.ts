export interface Genre {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: number;
  name: string;
  country: string;
  founded_year: number;
  logo: string | null;
  company_type: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImageRelation {
  id: number;
  image_id: number;
  related_type: string;
  related_id: number;
  created_at: string;
  createdAt: string;
  updatedAt: string;
}

export interface GameImage {
  id: number;
  image_url: string;
  image_type: string;
  createdAt: string;
  updatedAt: string;
  relations?: ImageRelation[];
}

export interface User {
  id: number;
  username: string;
}

export interface UserReview {
  id: number;
  game_id: number;
  user_id: number;
  rating: number;
  review_text: string;
  review_date: string | null;
  createdAt: string;
  updatedAt: string;
  user: User;
}

export interface Game {
  id: number;
  title: string;
  description: string;
  genre_id: number;
  platform: string;
  release_date: string;
  developer_id: number;
  publisher_id: number;
  createdAt: string;
  updatedAt: string;
  genre: Genre;
  developer: Company;
  publisher: Company;
  images: GameImage[];
  reviews?: UserReview[];
  average_rating?: number;
  total_reviews?: number;
}

export interface GameListResponse {
  data: Game[];
  _links: any[];
  _metadata: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface GameDetailResponse {
  data: Game;
  _links: any[];
  _embedded: any;
}
