"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { profile } from "@/lib/data";
import { fadeInUp, staggerChildren } from "@/lib/utils";
import Balancer from "react-wrap-balancer";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative z-10 min-h-[80vh] flex items-center justify-center py-20">
      <div className="container">
        <motion.div
          variants={staggerChildren}
          initial="initial"
          animate="animate"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6"
          >
            <Balancer>{profile.name}</Balancer>
          </motion.h1>
          
          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-[var(--accent)] font-medium mb-8"
          >
            {profile.role}
          </motion.p>
          
          <motion.p
            variants={fadeInUp}
            className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            <Balancer>{profile.summary}</Balancer>
          </motion.p>
          
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/projects">
              <Button variant="primary" size="lg">
                <ExternalLink className="mr-2" size={20} />
                Ver Proyectos
              </Button>
            </Link>
            
            <Button
              variant="ghost"
              size="lg"
              onClick={() => window.open("/cv.pdf", "_blank")}
            >
              <Download className="mr-2" size={20} />
              Descargar CV
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

