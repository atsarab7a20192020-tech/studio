import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-recipe-instructions.ts';
import '@/ai/flows/generate-recipes-from-ingredients.ts';