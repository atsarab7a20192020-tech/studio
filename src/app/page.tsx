import { IngredientForm } from '@/components/ingredient-form';
import { ChefHat } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 h-16 flex items-center gap-3">
          <ChefHat className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary">
            Fridgenda
          </h1>
        </div>
      </header>
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <IngredientForm />
      </main>
      <footer className="py-4 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          Powered by AI. Your intelligent recipe assistant.
        </div>
      </footer>
    </div>
  );
}
