export interface ApiParam {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default?: string;
}

export interface ApiEndpoint {
  id: string;
  name: string;
  category: string;
  categoryName: string;
  description: string;
  method: 'GET' | 'POST';
  path: string;
  params?: ApiParam[];
  responseExample?: object;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}
