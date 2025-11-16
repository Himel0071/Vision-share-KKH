export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
}

export interface User {
  id: string;
  name: string;
  password?: string; // Optional for client-side representation
}

export type HistoryAction = 'upload' | 'view';

export interface HistoryItem {
    id: string;
    userId: string;
    mediaId: string;
    mediaTitle: string;
    action: HistoryAction;
    timestamp: string; // ISO 8601 date string
}

export type View = 'GALLERY' | 'PROFILE';

export interface MediaItem {
  id: string;
  userId: string;
  name: string; // Keep original filename for download
  title: string;
  description: string;
  type: MediaType;
  url: string;
}