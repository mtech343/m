/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  comment: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'strength' | 'weights' | 'cardio' | 'training';
  imageUrl: string;
}

export type Category = 'all' | 'strength' | 'weights' | 'cardio' | 'training';
