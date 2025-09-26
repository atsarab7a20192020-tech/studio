'use server';

import { generateRecipes } from '@/ai/flows/generate-recipes-from-ingredients';

export type FormState = {
  recipes?: string;
  error?: string;
};

export async function getRecipes(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const ingredients = formData.get('ingredients') as string;
  const dietary = formData.get('dietary') as string;
  const cuisine = formData.get('cuisine') as string;

  if (!ingredients) {
    return { error: 'Please enter at least one ingredient.' };
  }

  let combinedInput = ingredients;
  if (dietary) {
    combinedInput += `. Dietary restrictions: ${dietary}`;
  }
  if (cuisine) {
    combinedInput += `. Cuisine preference: ${cuisine}`;
  }

  try {
    const result = await generateRecipes({ ingredients: combinedInput });
    if (!result.recipes) {
      return { error: 'Could not generate recipes. The AI might be busy, please try again.' };
    }
    return { recipes: result.recipes };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate recipes. Please try again.' };
  }
}
