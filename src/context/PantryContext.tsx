import React, { createContext, useContext, useState, ReactNode } from 'react';
import { PantryItem, Recipe, RecipeIngredient, ShoppingItem } from '../types';

const INITIAL_PANTRY: PantryItem[] = [
  { id: '1', name: 'Tavuk Göğsü', amount: '500g', category: 'Et & Tavuk', addedAt: '2026-11-20' },
  { id: '2', name: 'Makarna', amount: '1 Paket', category: 'Kuru Gıda', addedAt: '2026-11-21' },
  { id: '3', name: 'Sarımsak', amount: '3 Diş', category: 'Sebze', addedAt: '2026-11-22' },
  { id: '4', name: 'Soya Sosu', amount: '1 Şişe', category: 'Soslar', addedAt: '2026-11-19' },
  { id: '5', name: 'Kırmızı Mercimek', amount: '1 Su Bardağı', category: 'Kuru Gıda', addedAt: '2026-11-23' },
  { id: '6', name: 'Yumurta', amount: '6 Adet', category: 'Kahvaltılık', addedAt: '2026-12-07' },
];

const INITIAL_SHOPPING_LIST: ShoppingItem[] = [
  { id: '1', name: 'Biber', measure: '2 adet', isCompleted: false, recipeSource: 'Teriyaki Tavuk' },
  { id: '2', name: 'Susam Yağı', measure: '1 çay kaşığı', isCompleted: false, recipeSource: 'Teriyaki Tavuk' },
  { id: '3', name: 'Havuç', measure: '1 adet', isCompleted: true, recipeSource: 'Mercimek Çorbası' },
];

const INITIAL_RECIPES: Recipe[] = [
  {
    id: '52772',
    title: 'Teriyaki Tavuk & Sebze',
    category: 'Tavuk',
    area: 'Japon',
    instructions:
      '1. Tavuk göğsünü kuşbaşı doğrayıp derin bir kaseye alın.\n\n2. Sarımsak ve soya sosu ile 15 dakika marine edin.\n\n3. Yüksek ateşte soteleyip biberleri ekleyin, 5 dakika daha pişirip servis edin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
    ingredients: [
      { name: 'Tavuk Göğsü', measure: '500g' },
      { name: 'Soya Sosu', measure: '3 yemek kaşığı' },
      { name: 'Sarımsak', measure: '2 diş' },
      { name: 'Biber', measure: '2 adet' },
      { name: 'Susam Yağı', measure: '1 çay kaşığı' },
    ],
    preparationTimeMinutes: 15,
    cookingTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
  },
  {
    id: '52804',
    title: 'Kremalı Mantarlı Makarna',
    category: 'Makarna',
    area: 'İtalyan',
    instructions:
      '1. Tuzlu kaynar suda makarnayı haşlayın.\n\n2. Mantarları tereyağında soteleyin.\n\n3. Krema ve kaşar peynirini ekleyip sosu bağlayın, makarnayla harmanlayın.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
    ingredients: [
      { name: 'Makarna', measure: '1 paket' },
      { name: 'Mantar', measure: '300g' },
      { name: 'Krema', measure: '200ml' },
      { name: 'Kaşar Peyniri', measure: '100g' },
    ],
    preparationTimeMinutes: 10,
    cookingTimeMinutes: 15,
    servings: 3,
    difficulty: 'Kolay',
  },
  {
    id: '52977',
    title: 'Geleneksel Mercimek Çorbası',
    category: 'Çorba',
    area: 'Türk',
    instructions:
      '1. Yıkanmış mercimek, doğranmış soğan ve havucu tencereye alın.\n\n2. Sıcak su ekleyip sebzeler yumuşayana kadar 25 dakika kaynatın.\n\n3. Blenderdan geçirip tereyağlı nane sosuyla servis yapın.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/7n8su21699013057.jpg',
    ingredients: [
      { name: 'Kırmızı Mercimek', measure: '1 su bardağı' },
      { name: 'Soğan', measure: '1 adet' },
      { name: 'Havuç', measure: '1 adet' },
      { name: 'Tereyağı', measure: '1 yemek kaşığı' },
    ],
    preparationTimeMinutes: 10,
    cookingTimeMinutes: 25,
    servings: 6,
    difficulty: 'Kolay',
  },
  {
    id: '53001',
    title: 'Menemen (Klasik Türk Kahvaltısı)',
    category: 'Kahvaltı',
    area: 'Türk',
    instructions:
      '1. Biberleri doğrayıp tereyağında yumuşayana kadar kavurun.\n\n2. Küp doğranmış domatesleri ekleyip suyunu çekene kadar pişirin.\n\n3. Yumurtaları kırıp hafifçe karıştırarak sıcak servis edin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/1548772327.jpg',
    ingredients: [
      { name: 'Yumurta', measure: '3 adet' },
      { name: 'Domates', measure: '3 adet' },
      { name: 'Biber', measure: '2 adet' },
      { name: 'Tereyağı', measure: '1 yemek kaşığı' },
    ],
    preparationTimeMinutes: 5,
    cookingTimeMinutes: 12,
    servings: 2,
    difficulty: 'Kolay',
  },
  {
    id: '53002',
    title: 'Kaşarlı Puf Omlet',
    category: 'Kahvaltı',
    area: 'Türk',
    instructions:
      '1. Yumurta ve sütü bir kasede çırpın.\n\n2. Tereyağını tavada eritin ve karışımı dökün.\n\n3. Üzerine kaşar peyniri serpip katlayarak sıcak servis edin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg',
    ingredients: [
      { name: 'Yumurta', measure: '3 adet' },
      { name: 'Kaşar Peyniri', measure: '80g' },
      { name: 'Süt', measure: '2 yemek kaşığı' },
      { name: 'Tereyağı', measure: '1 tatlı kaşığı' },
    ],
    preparationTimeMinutes: 5,
    cookingTimeMinutes: 7,
    servings: 1,
    difficulty: 'Kolay',
  },
  {
    id: '53003',
    title: 'Fırında Sebzeli Tavuk Sote',
    category: 'Tavuk',
    area: 'Türk',
    instructions:
      '1. Tavuk göğsü, biber, domates ve soğanı kuşbaşı doğrayın.\n\n2. Sarımsak ve salça ile harmanlayıp fırın kabına alın.\n\n3. 200°C fırında üzeri kızarana kadar 30 dakika pişirin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg',
    ingredients: [
      { name: 'Tavuk Göğsü', measure: '500g' },
      { name: 'Domates', measure: '2 adet' },
      { name: 'Biber', measure: '2 adet' },
      { name: 'Sarımsak', measure: '3 diş' },
      { name: 'Salça', measure: '1 yemek kaşığı' },
    ],
    preparationTimeMinutes: 15,
    cookingTimeMinutes: 30,
    servings: 4,
    difficulty: 'Kolay',
  },
  {
    id: '53004',
    title: 'Domates Soslu Fesleğenli Makarna',
    category: 'Makarna',
    area: 'İtalyan',
    instructions:
      '1. Makarnayı tuzlu suda haşlayın.\n\n2. Zeytinyağında sarımsak ve domatesi salça ile kavurun.\n\n3. Haşlanan makarnayı sosla birleştirip sıcak servis yapın.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg',
    ingredients: [
      { name: 'Makarna', measure: '1 paket' },
      { name: 'Domates', measure: '4 adet' },
      { name: 'Sarımsak', measure: '2 diş' },
      { name: 'Salça', measure: '1 yemek kaşığı' },
    ],
    preparationTimeMinutes: 10,
    cookingTimeMinutes: 15,
    servings: 3,
    difficulty: 'Kolay',
  },
  {
    id: '53005',
    title: 'Kremalı Domates Çorbası',
    category: 'Çorba',
    area: 'Türk',
    instructions:
      '1. Tereyağında unu kokusu çıkana kadar kavurun.\n\n2. Rendelenmiş domates ve suyu ekleyip 15 dakika kaynatın.\n\n3. Sütü ekleyip blenderdan geçirin, üzerine kaşar peyniri serperek servis edin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/rtwwsx1511798718.jpg',
    ingredients: [
      { name: 'Domates', measure: '4 adet' },
      { name: 'Süt', measure: '1 su bardağı' },
      { name: 'Un', measure: '2 yemek kaşığı' },
      { name: 'Tereyağı', measure: '1 yemek kaşığı' },
      { name: 'Kaşar Peyniri', measure: '50g' },
    ],
    preparationTimeMinutes: 10,
    cookingTimeMinutes: 20,
    servings: 4,
    difficulty: 'Orta',
  },
  {
    id: '52855',
    title: 'Fırında Beşamel Soslu Patates',
    category: 'Sebze',
    area: 'Türk',
    instructions:
      '1. Patatesleri ince halka şeklinde dilimleyip fırın kabına dizin.\n\n2. Un ve sütü çırparak pürüzsüz beşamel sos hazırlayın.\n\n3. Sosu patateslerin üzerine döküp 190°C fırında üzeri kızarana dek pişirin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/wqqvyv1511179730.jpg',
    ingredients: [
      { name: 'Patates', measure: '3 adet' },
      { name: 'Süt', measure: '2 bardak' },
      { name: 'Un', measure: '2 yemek kaşığı' },
      { name: 'Kaşar Peyniri', measure: '100g' },
    ],
    preparationTimeMinutes: 20,
    cookingTimeMinutes: 35,
    servings: 4,
    difficulty: 'Orta',
  },
  {
    id: '53006',
    title: 'Zeytinyağlı Biber Dolması',
    category: 'Sebze',
    area: 'Türk',
    instructions:
      '1. Soğanı yemeklik doğrayıp pirinç, domates ve salça ile iç harcı hazırlayın.\n\n2. Biberlerin içini doldurup tencereye dizin.\n\n3. Kısık ateşte 35 dakika pişirip ılık veya soğuk servis edin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg',
    ingredients: [
      { name: 'Biber', measure: '8 adet' },
      { name: 'Pirinç', measure: '1 su bardağı' },
      { name: 'Soğan', measure: '2 adet' },
      { name: 'Domates', measure: '2 adet' },
      { name: 'Salça', measure: '1 yemek kaşığı' },
    ],
    preparationTimeMinutes: 25,
    cookingTimeMinutes: 35,
    servings: 4,
    difficulty: 'Zor',
  },
  {
    id: '53007',
    title: 'Fırında Sütlaç',
    category: 'Tatlı',
    area: 'Türk',
    instructions:
      '1. Pirinci suyla yumuşayana kadar haşlayın.\n\n2. Süt ve şekeri ekleyip kıvam alana dek karıştırarak pişirin.\n\n3. Güveç kaplarına bölüştürüp fırının üst ızgarasında üzeri kızarana kadar pişirin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/xvsurr1511719182.jpg',
    ingredients: [
      { name: 'Süt', measure: '1 litre' },
      { name: 'Pirinç', measure: '1 çay bardağı' },
      { name: 'Şeker', measure: '1 su bardağı' },
    ],
    preparationTimeMinutes: 15,
    cookingTimeMinutes: 30,
    servings: 6,
    difficulty: 'Orta',
  },
  {
    id: '53008',
    title: 'Altın Pankek',
    category: 'Tatlı',
    area: 'Dünya',
    instructions:
      '1. Yumurta ve şekeri köpürene kadar çırpın.\n\n2. Süt ve unu ekleyip akışkan bir hamur elde edin.\n\n3. Yağsız kızgın tavada iki tarafını altın sarısı olana dek pişirin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg',
    ingredients: [
      { name: 'Yumurta', measure: '2 adet' },
      { name: 'Süt', measure: '1 su bardağı' },
      { name: 'Un', measure: '1.5 su bardağı' },
      { name: 'Şeker', measure: '2 yemek kaşığı' },
    ],
    preparationTimeMinutes: 10,
    cookingTimeMinutes: 12,
    servings: 3,
    difficulty: 'Kolay',
  },
];

export interface NewRecipeInput {
  title: string;
  category: string;
  area: string;
  difficulty: 'Kolay' | 'Orta' | 'Zor';
  prepMinutes: number;
  servings: number;
  ingredientsText: string;
  instructions: string;
}

interface PantryContextType {
  pantryItems: PantryItem[];
  shoppingItems: ShoppingItem[];
  recipes: Recipe[];
  favoriteRecipeIds: string[];
  addPantryItem: (name: string, amount: string, category?: string) => void;
  deletePantryItem: (id: string) => void;
  isInPantry: (ingredientName: string) => boolean;
  enrichRecipeWithMatch: (recipe: Recipe) => Recipe;
  getSortedRecipes: () => Recipe[];
  getRecipeById: (recipeId: string) => Recipe | undefined;
  addCustomRecipe: (input: NewRecipeInput) => Recipe;
  addShoppingItem: (name: string, measure?: string, recipeSource?: string) => void;
  addMissingIngredients: (ingredients: RecipeIngredient[], recipeTitle: string) => number;
  toggleShoppingItem: (id: string) => void;
  deleteShoppingItem: (id: string) => void;
  clearCompletedShopping: () => void;
  toggleFavoriteRecipe: (recipeId: string) => void;
}

const PantryContext = createContext<PantryContextType | undefined>(undefined);

const normalizeText = (value: string): string =>
  value.trim().toLocaleLowerCase('tr-TR');

export const PantryProvider = ({ children }: { children: ReactNode }) => {
  const [pantryItems, setPantryItems] = useState<PantryItem[]>(INITIAL_PANTRY);
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>(INITIAL_SHOPPING_LIST);
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [favoriteRecipeIds, setFavoriteRecipeIds] = useState<string[]>(['52772', '52804', '53001']);

  const addPantryItem = (name: string, amount: string, category = 'Genel') => {
    const newItem: PantryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      amount: amount.trim() || '1 Adet',
      category,
      addedAt: new Date().toISOString().split('T')[0],
    };
    setPantryItems((prev) => [newItem, ...prev]);
  };

  const deletePantryItem = (id: string) => {
    setPantryItems((prev) => prev.filter((item) => item.id !== id));
  };

  const isInPantry = (ingredientName: string): boolean => {
    const target = normalizeText(ingredientName);
    return pantryItems.some((item) => {
      const pantryName = normalizeText(item.name);
      if (pantryName === target) return true;
      if (pantryName.length >= 3 && target.length >= 3) {
        return pantryName.includes(target) || target.includes(pantryName);
      }
      return false;
    });
  };

  const enrichRecipeWithMatch = (recipe: Recipe): Recipe => {
    const total = recipe.ingredients.length;
    const updatedIngredients = recipe.ingredients.map((ing) => ({
      ...ing,
      inPantry: isInPantry(ing.name),
    }));
    const matched = updatedIngredients.filter((ing) => ing.inPantry).length;
    const matchPercentage = total > 0 ? Math.round((matched / total) * 100) : 0;
    return {
      ...recipe,
      ingredients: updatedIngredients,
      matchPercentage,
      missingIngredientsCount: total - matched,
    };
  };

  const getSortedRecipes = (): Recipe[] => {
    return recipes
      .map(enrichRecipeWithMatch)
      .sort((a, b) => {
        const pctDiff = (b.matchPercentage ?? 0) - (a.matchPercentage ?? 0);
        if (pctDiff !== 0) return pctDiff;
        return (a.missingIngredientsCount ?? 0) - (b.missingIngredientsCount ?? 0);
      });
  };

  const getRecipeById = (recipeId: string): Recipe | undefined => {
    const found = recipes.find((r) => r.id === recipeId);
    return found ? enrichRecipeWithMatch(found) : undefined;
  };

  const addCustomRecipe = (input: NewRecipeInput): Recipe => {
    const parsedIngredients: RecipeIngredient[] = input.ingredientsText
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((name) => ({ name, measure: 'Yeteri kadar' }));

    const newRecipe: Recipe = {
      id: `custom-${Date.now()}`,
      title: input.title.trim(),
      category: input.category,
      area: input.area.trim() || 'Ev Yapımı',
      instructions: input.instructions.trim(),
      thumbnail: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
      ingredients: parsedIngredients,
      preparationTimeMinutes: input.prepMinutes,
      cookingTimeMinutes: 15,
      servings: input.servings,
      difficulty: input.difficulty,
    };

    setRecipes((prev) => [newRecipe, ...prev]);
    return enrichRecipeWithMatch(newRecipe);
  };

  const addShoppingItem = (name: string, measure = '1 Adet', recipeSource?: string) => {
    const newItem: ShoppingItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      measure: measure.trim() || '1 Adet',
      isCompleted: false,
      recipeSource,
    };
    setShoppingItems((prev) => [newItem, ...prev]);
  };

  const addMissingIngredients = (
    ingredients: RecipeIngredient[],
    recipeTitle: string
  ): number => {
    const existingNames = new Set(
      shoppingItems.map((item) => normalizeText(item.name))
    );
    const additions: ShoppingItem[] = [];

    ingredients.forEach((ing, index) => {
      const key = normalizeText(ing.name);
      if (!existingNames.has(key)) {
        existingNames.add(key);
        additions.push({
          id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
          name: ing.name,
          measure: ing.measure,
          isCompleted: false,
          recipeSource: recipeTitle,
        });
      }
    });

    if (additions.length > 0) {
      setShoppingItems((prev) => [...additions, ...prev]);
    }
    return additions.length;
  };

  const toggleShoppingItem = (id: string) => {
    setShoppingItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isCompleted: !item.isCompleted } : item))
    );
  };

  const deleteShoppingItem = (id: string) => {
    setShoppingItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompletedShopping = () => {
    setShoppingItems((prev) => prev.filter((item) => !item.isCompleted));
  };

  const toggleFavoriteRecipe = (recipeId: string) => {
    setFavoriteRecipeIds((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    );
  };

  return (
    <PantryContext.Provider
      value={{
        pantryItems,
        shoppingItems,
        recipes,
        favoriteRecipeIds,
        addPantryItem,
        deletePantryItem,
        isInPantry,
        enrichRecipeWithMatch,
        getSortedRecipes,
        getRecipeById,
        addCustomRecipe,
        addShoppingItem,
        addMissingIngredients,
        toggleShoppingItem,
        deleteShoppingItem,
        clearCompletedShopping,
        toggleFavoriteRecipe,
      }}
    >
      {children}
    </PantryContext.Provider>
  );
};

export const usePantry = (): PantryContextType => {
  const context = useContext(PantryContext);
  if (!context) {
    throw new Error('usePantry must be used within a PantryProvider');
  }
  return context;
};
