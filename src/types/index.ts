export interface NewsItem {
  id: string;
  title: string;
  hot?: string | number;
  url?: string;
  source: string;
  rank?: number;
  time?: string;
  extra?: Record<string, unknown>;
}

export interface Platform {
  id: string;
  name: string;
  icon: string;
  color: string;
  apiPath: string;
}

export interface NewsGroup {
  platform: Platform;
  items: NewsItem[];
  updatedAt: Date;
}
