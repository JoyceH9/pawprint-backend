export interface User {
  id: number;
  email: string;
  created_at: string;
}

export interface Pet {
  id: number;
  name: string;
  breed?: string;
  age?: number;
  weight?: number;
  bio?: string;
  photo_url?: string;
  health_status?: string;
  owner_id: number;
}

export interface Vaccination {
  id: number;
  pet_id: number;
  vaccine_name: string;
  administered_date: string;
  clinic?: string;
  notes?: string;
  next_due_date?: string;
}

export interface Deworming {
  id: number;
  pet_id: number;
  medication_name: string;
  administered_date: string;
  weight_at_time?: number;
  next_due_date?: string;
}

export interface VetVisit {
  id: number;
  pet_id: number;
  visit_date: string;
  reason: string;
  notes?: string;
  vet_name?: string;
  status?: string;
}

export interface Activity {
  id: number;
  log_id: number;
  type: string;
  description: string;
  time?: string;
}

export interface DailyLog {
  id: number;
  pet_id: number;
  date: string;
  hydration_percent?: number;
  activity_percent?: number;
  photo_url?: string;
  notes?: string;
  activities: Activity[];
}

export interface Reminder {
  id: number;
  pet_id: number;
  title: string;
  description?: string;
  reminder_type: string;
  scheduled_time: string;
  recurrence?: string;
  is_enabled: boolean;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: 'cat_food' | 'cat_treats';
  image_url?: string;
  description?: string;
  weight_spec?: string;
  price_range?: string;
  ingredients_raw?: string;
  protein_percent?: number;
  fat_percent?: number;
  fiber_percent?: number;
  moisture_percent?: number;
  ash_percent?: number;
  function_tags_list: string[];
  ingredient_tags_list: string[];
  avg_rating: number;
  review_count: number;
  created_at: string;
}

export interface ProductListItem {
  id: number;
  name: string;
  brand: string;
  category: 'cat_food' | 'cat_treats';
  image_url?: string;
  avg_rating: number;
  review_count: number;
  function_tags_list: string[];
  ingredient_tags_list: string[];
}

export interface ProductReview {
  id: number;
  product_id: number;
  user_id: number;
  user_email: string;
  rating: number;
  title?: string;
  content?: string;
  created_at: string;
}
