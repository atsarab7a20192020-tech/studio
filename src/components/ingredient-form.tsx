'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect, useState, useRef } from 'react';
import { getRecipes, type FormState } from '@/app/actions';
import { parseRecipes, type Recipe } from '@/lib/recipe-parser';
import { RecipeCard } from './recipe-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState: FormState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Recipes
        </>
      )}
    </Button>
  );
}

export function IngredientForm() {
  const [state, formAction] = useActionState(getRecipes, initialState);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const { pending } = useFormStatus();


  useEffect(() => {
    if (state.recipes) {
      const parsed = parseRecipes(state.recipes);
      if(parsed.length === 0) {
        toast({
            variant: 'destructive',
            title: 'No recipes found',
            description: "We couldn't generate recipes from your ingredients. Please try being more specific or using different ingredients.",
        });
        setRecipes([]);
      } else {
        setRecipes(parsed);
        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: state.error,
      });
      setRecipes([]);
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            What's in your fridge?
          </CardTitle>
          <CardDescription>
            Enter your ingredients, and we'll suggest some recipes for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            ref={formRef}
            action={formAction}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="ingredients">Ingredients</Label>
              <Textarea
                id="ingredients"
                name="ingredients"
                placeholder="e.g., chicken breast, cherry tomatoes, basil, mozzarella"
                required
                rows={4}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dietary">Dietary Restrictions (Optional)</Label>
                <Input
                  id="dietary"
                  name="dietary"
                  placeholder="e.g., vegetarian, gluten-free"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cuisine">Cuisine Preference (Optional)</Label>
                <Input
                  id="cuisine"
                  name="cuisine"
                  placeholder="e.g., Italian, Mexican"
                />
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
      
      {pending && !recipes.length && (
         <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl font-bold font-headline text-center animate-pulse">Finding delicious recipes...</h2>
         </div>
      )}


      {recipes.length > 0 && (
        <div ref={resultsRef} className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold font-headline text-center">
            Your Recipe Suggestions
          </h2>
          <div className="space-y-4">
            {recipes.map((recipe, index) => (
              <RecipeCard key={index} recipe={recipe} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
