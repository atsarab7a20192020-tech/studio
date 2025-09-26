import type { Recipe } from '@/lib/recipe-parser';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Utensils, List } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card className="shadow-md transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">{recipe.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {recipe.ingredients.length > 0 && (
            <AccordionItem value="ingredients">
              <AccordionTrigger>
                <div className="flex items-center gap-2 font-semibold">
                  <List className="h-5 w-5 text-primary" />
                  Ingredients
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  {recipe.ingredients.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}
          {recipe.instructions.length > 0 && (
            <AccordionItem value="instructions">
              <AccordionTrigger>
                <div className="flex items-center gap-2 font-semibold">
                  <Utensils className="h-5 w-5 text-primary" />
                  Instructions
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                  {recipe.instructions.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </CardContent>
    </Card>
  );
}
