export interface MenuItem {
  id: string;
  name: string;
  category: 'breakfast' | 'juice' | 'snack' | 'dessert' | 'main';
  description: string;
  price: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
  ingredients: string[];
  allergens: string[];
  isVegan: boolean;
  isGlutenFree: boolean;
  featured?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Category = 'all' | 'breakfast' | 'juice' | 'snack' | 'dessert' | 'main';
