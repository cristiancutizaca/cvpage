"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Favorite } from "@/lib/data";
import { scaleIn } from "@/lib/utils";
import Image from "next/image";

interface FavoritesGridProps {
  items: Favorite[];
}

export default function FavoritesGrid({ items }: FavoritesGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {items.map((item, idx) => (
        <motion.div
          key={item.title}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          transition={{ delay: idx * 0.05 }}
          variants={scaleIn}
          className="group relative"
        >
          <div className="aspect-[2/3] rounded-2xl overflow-hidden bg-[var(--surface-2)] relative">
            <Image
              src={item.cover}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/90 via-[var(--background)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h4 className="text-sm font-bold text-foreground mb-1">
                  {item.title}
                </h4>
                {item.meta && (
                  <p className="text-xs text-muted-foreground">
                    {item.meta}
                  </p>
                )}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent)]/80 mt-2"
                  >
                    Ver más <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
          
          <div className="mt-2">
            <h4 className="text-sm font-medium text-foreground truncate">
              {item.title}
            </h4>
            {item.meta && (
              <p className="text-xs text-muted-foreground truncate">
                {item.meta}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

