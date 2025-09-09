import { Food, FoodSearchQuery } from '@/types';
export declare class FoodModel {
    static findById(id: string): Promise<Food | null>;
    static findByIds(ids: string[]): Promise<Food[]>;
    static search(searchQuery: FoodSearchQuery): Promise<{
        foods: Food[];
        total: number;
    }>;
    static getCategories(): Promise<string[]>;
    static create(foodData: Omit<Food, 'id' | 'created_at' | 'updated_at'>): Promise<Food>;
    static updateById(id: string, updates: Partial<Food>): Promise<Food | null>;
    static deleteById(id: string): Promise<boolean>;
    static getDoshaCompatibleFoods(doshaType: string, limit?: number): Promise<Food[]>;
    static calculateNutrition(foodId: string, quantity: number, unit: string): Promise<any>;
}
//# sourceMappingURL=Food.d.ts.map