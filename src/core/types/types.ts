export type MediaResponse = {
    id: number;
    overview: string;
    poster_path: string;
    backdrop_path: string;
    total_pages: number;
  
    // movie
    title: string; 
    release_date: string;
  
    // tv
    name: string;
    first_air_date: string;
    number_of_seasons: number;
    number_of_episodes: number;
    
    videos?: {
      results: Array<{
        key: string;
        name: string;
        site: string;
        type: string;
      }>;
    };
    results: Array<{
      id: number;
      original_title: string;
      original_name: string;
      poster_path: string;
    }>;
  };
  
  export type SeasonsResponse = {
    air_date: string;
    season_number: number;
    series_id: number;
    overview: string
    seasons: Array<{
      season_number: number;
      id: number;
      name: string;
      air_date: string;
      poster_path: string;
    }>;
    episodes: Array<{
      id: number;
      air_date: string;
      episode_number: number;
      name: string;
      still_path: string;
    }>;
  }
  
  export type CreditsResponse = {
    cast: Array<{
      id: number;
      name: string;
      profile_path: string | null;
      character: string;
    }>;
    person: Array<{
      person_id: number;
      name: string;
      place_of_birth: string;
      birthday: string;
      biography: string;
      profile_path: string | null;
    }>;
  };
  
  export type ReviewsResponse = {
    results: Array<{
      id: string;
      author: string;
      content: string;
    }>;
  };
  
  export type PersonResponse = {
    person_id: number;
    name: string;
    place_of_birth: string;
    birthday: string;
    biography: string;
    profile_path: string | null;
  
    profiles: Array<{
      file_path: string;
    }>;
  }
  
  export type CareerResponse ={
    cast: Array<{
      id: number,
      poster_path: string | null,
      title: string,
      character: string,
    }>;
  }
  
  export type SearchResponse = {
    results: Array<{
      id: number;
      name: string;
      title: string;
      profile_path: string | null;
      poster_path: string | null;
    }>;
    total_pages: number;
    total_results: number;
  };
  
  export const GENRE_MAP = {
    movie: {
      'action': 28,
      'adventure': 12,
      'animation': 16,
      'crime': 80,
      'family': 10751,
      'fantasy': 14,
      'history': 36,
      'horror': 27,
      'mystery': 9648,
      'sci-fi': 878,
    },
  
    tv: {
      'action': 10759,
      'animation': 16,
      'comedy': 35,
      'crime': 80,
      'documentary': 99,
      'drama': 18,
      'family': 10751,
      'kids': 10762,
      'mystery': 9648,
      'sci-fi': 10765,
    }
  };