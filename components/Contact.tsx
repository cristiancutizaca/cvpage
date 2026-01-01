"use client";

import { profile } from "@/lib/data";
import { Mail, Github, Linkedin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Validación básica
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Por favor completa todos los campos.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Por favor ingresa un email válido.");
      return;
    }

    // Simular envío (en producción, esto se conectaría a un backend)
    try {
      // Aquí iría la lógica de envío real
      console.log("Formulario enviado:", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });

      // Resetear mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch {
      setError("Hubo un error al enviar el mensaje. Intenta de nuevo.");
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 md:py-32">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
            Contacto
          </span>
        </h2>

        <div className="max-w-2xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Formulario */}
            <div className="p-6 rounded-lg border border-space-detail/50 bg-space-panel/30">
              <h3 className="text-xl font-bold text-space-glow mb-6">
                Envíame un mensaje
              </h3>

              {submitted && (
                <div className="mb-6 p-4 rounded-lg bg-space-accent/20 border border-space-accent/50 text-space-accent">
                  ✓ ¡Mensaje enviado exitosamente! Te responderé pronto.
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-300">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Nombre */}
                <div>
                  <label className="block text-sm font-medium text-space-detail mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg bg-space-bg/50 border border-space-detail/50 text-space-detail focus:border-space-glow focus:outline-none transition-colors duration-300"
                    placeholder="Tu nombre"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-space-detail mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg bg-space-bg/50 border border-space-detail/50 text-space-detail focus:border-space-glow focus:outline-none transition-colors duration-300"
                    placeholder="tu@email.com"
                  />
                </div>

                {/* Mensaje */}
                <div>
                  <label className="block text-sm font-medium text-space-detail mb-2">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-2 rounded-lg bg-space-bg/50 border border-space-detail/50 text-space-detail focus:border-space-glow focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Tu mensaje..."
                  ></textarea>
                </div>

                {/* Botón */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-space-accent to-space-glow text-space-bg font-semibold hover:shadow-lg hover:shadow-space-glow/50 transition-all duration-300 hover:scale-105"
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>

            {/* Información de Contacto */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-space-glow mb-6">
                  Otros Medios
                </h3>

                {/* Email */}
                <a
                  href={`mailto:${profile.links.email}`}
                  className="flex items-center gap-4 p-4 rounded-lg border border-space-detail/50 bg-space-panel/30 hover:bg-space-panel/60 hover:border-space-glow transition-all duration-300 mb-4"
                >
                  <Mail className="w-6 h-6 text-space-glow flex-shrink-0" />
                  <div>
                    <p className="text-sm text-space-detail">Email</p>
                    <p className="font-medium text-space-glow">
                      {profile.links.email}
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg border border-space-detail/50 bg-space-panel/30 hover:bg-space-panel/60 hover:border-space-glow transition-all duration-300 mb-4"
                >
                  <Github className="w-6 h-6 text-space-glow flex-shrink-0" />
                  <div>
                    <p className="text-sm text-space-detail">GitHub</p>
                    <p className="font-medium text-space-glow">
                      @cristiancutizaca
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}
                {profile.links.linkedin && (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-lg border border-space-detail/50 bg-space-panel/30 hover:bg-space-panel/60 hover:border-space-glow transition-all duration-300"
                  >
                    <Linkedin className="w-6 h-6 text-space-glow flex-shrink-0" />
                    <div>
                      <p className="text-sm text-space-detail">LinkedIn</p>
                      <p className="font-medium text-space-glow">
                        Cristian Cutizaca
                      </p>
                    </div>
                  </a>
                )}
              </div>

              {/* Disponibilidad */}
              <div className="p-6 rounded-lg border border-space-glow/50 bg-space-glow/5">
                <p className="text-sm text-space-detail mb-2">Estado Actual</p>
                <p className="text-lg font-bold text-space-glow">
                  ✓ Disponible para proyectos remotos
                </p>
                <p className="text-sm text-space-detail mt-2">
                  Respondo dentro de 24-48 horas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
