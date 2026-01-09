export type Role = 'reader' | 'reporter' | 'editor' ;

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface Article {
  id: number;
  title: string;
  description?: string;
  image?: string;
  approved: boolean;
  createdAt?: string;
  authorId?: number;
}

export interface News {
  id: number;
  title: string;
  content?: string;
  image?: string;
  approved?: boolean;
}


