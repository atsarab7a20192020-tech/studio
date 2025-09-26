export interface Recipe {
  title: string;
  ingredients: string[];
  instructions: string[];
}

export function parseRecipes(rawText: string): Recipe[] {
  if (!rawText) return [];

  const recipes: Recipe[] = [];
  const recipeBlocks = rawText
    .split(/\n*(?=Title:)/)
    .filter(block => block.trim() !== '');

  for (const block of recipeBlocks) {
    const lines = block.trim().split('\n');
    const titleLine = lines.find(line => line.startsWith('Title:'));
    if (!titleLine) continue;

    const title = titleLine.replace('Title:', '').trim();

    let ingredients: string[] = [];
    let instructions: string[] = [];

    let currentSection: 'ingredients' | 'instructions' | null = null;

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (trimmedLine.toLowerCase().startsWith('ingredients:')) {
        currentSection = 'ingredients';
        if (trimmedLine.length > 'ingredients:'.length) {
            const restOfLine = trimmedLine.substring('ingredients:'.length).trim();
            if(restOfLine) ingredients.push(restOfLine.replace(/^- /, ''));
        }
        continue;
      } else if (trimmedLine.toLowerCase().startsWith('instructions:')) {
        currentSection = 'instructions';
         if (trimmedLine.length > 'instructions:'.length) {
            const restOfLine = trimmedLine.substring('instructions:'.length).trim();
            if(restOfLine) instructions.push(restOfLine.replace(/^\d+\.\s*/, ''));
        }
        continue;
      }

      if (
        !trimmedLine ||
        trimmedLine.startsWith('Title:')
      ) {
        continue;
      }

      if (currentSection === 'ingredients') {
        ingredients.push(trimmedLine.replace(/^- /, ''));
      } else if (currentSection === 'instructions') {
        instructions.push(trimmedLine.replace(/^\d+\.\s*/, ''));
      }
    }

    if (title && (ingredients.length > 0 || instructions.length > 0)) {
      recipes.push({ title, ingredients, instructions });
    }
  }
  return recipes;
}
