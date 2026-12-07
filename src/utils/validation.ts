export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

export const validatePantryForm = (
  name: string,
  amount: string
): { isValid: boolean; errors: { name?: string; amount?: string } } => {
  const errors: { name?: string; amount?: string } = {};

  if (!name.trim()) {
    errors.name = 'Malzeme adı boş bırakılamaz.';
  } else if (name.trim().length < 2) {
    errors.name = 'Malzeme adı en az 2 karakter olmalıdır.';
  }

  if (amount.trim().length > 30) {
    errors.amount = 'Miktar bilgisi en fazla 30 karakter olabilir.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateShoppingItemForm = (
  name: string
): { isValid: boolean; errors: { name?: string } } => {
  const errors: { name?: string } = {};

  if (!name.trim()) {
    errors.name = 'Ürün adı boş bırakılamaz.';
  } else if (name.trim().length < 2) {
    errors.name = 'Ürün adı en az 2 karakter olmalıdır.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRecipeForm = (
  title: string,
  ingredientsText: string,
  instructions: string,
  prepMinutes: string
): {
  isValid: boolean;
  errors: {
    title?: string;
    ingredients?: string;
    instructions?: string;
    prepMinutes?: string;
  };
} => {
  const errors: {
    title?: string;
    ingredients?: string;
    instructions?: string;
    prepMinutes?: string;
  } = {};

  if (!title.trim()) {
    errors.title = 'Tarif adı boş bırakılamaz.';
  } else if (title.trim().length < 3) {
    errors.title = 'Tarif adı en az 3 karakter olmalıdır.';
  }

  if (!ingredientsText.trim()) {
    errors.ingredients = 'En az bir malzeme giriniz (virgülle ayırabilirsiniz).';
  }

  if (!instructions.trim()) {
    errors.instructions = 'Hazırlanış adımları boş bırakılamaz.';
  } else if (instructions.trim().length < 10) {
    errors.instructions = 'Lütfen en az 10 karakterlik hazırlanış açıklaması giriniz.';
  }

  const mins = Number(prepMinutes);
  if (!prepMinutes.trim() || Number.isNaN(mins) || mins <= 0) {
    errors.prepMinutes = 'Geçerli bir hazırlama süresi (dk) giriniz.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
