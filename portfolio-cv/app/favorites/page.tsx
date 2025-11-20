"use client";

import { Section } from "@/components/ui/Section";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import FavoritesGrid from "@/components/FavoritesGrid";
import { favorites } from "@/lib/data";

export default function Favorites() {
  return (
    <Section
      title="Favoritos"
      subtitle="Música, manhwas, animes y películas que me inspiran"
    >
      <div className="flex justify-center mb-12">
        <Tabs defaultValue="music">
          <TabsList>
            <TabsTrigger value="music">Música</TabsTrigger>
            <TabsTrigger value="manhwas">Manhwas</TabsTrigger>
            <TabsTrigger value="animes">Animes</TabsTrigger>
            <TabsTrigger value="movies">Películas</TabsTrigger>
          </TabsList>

          <TabsContent value="music">
            <FavoritesGrid items={favorites.music} />
          </TabsContent>

          <TabsContent value="manhwas">
            <FavoritesGrid items={favorites.manhwas} />
          </TabsContent>

          <TabsContent value="animes">
            <FavoritesGrid items={favorites.animes} />
          </TabsContent>

          <TabsContent value="movies">
            <FavoritesGrid items={favorites.movies} />
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  );
}

