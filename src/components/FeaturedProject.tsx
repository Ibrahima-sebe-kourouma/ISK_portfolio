import React from 'react';
import { Calendar, Code, ExternalLink, Star } from 'lucide-react';

const FeaturedProject = () => {
  const project = {
    title: "TalentLink - Plateforme de Recrutement Full-Stack",
    period: "15 septembre 2025 - 1 décembre 2025",
    description: "Développement d'une plateforme complète de recrutement avec architecture microservices",
    achievements: [
      "Conception et développement de 8 microservices indépendants en FastAPI (Auth, Profils, Offres, Messaging, Mail, Rendez-vous, Rapports, RAG)",
      "Implémentation d'un chatbot intelligent avec RAG (Retrieval-Augmented Generation) utilisant les modèles LLM (GPT et Llama)",
      "Développement d'une interface admin complète : gestion utilisateurs, modération de contenu, système de reporting, tableaux de bord analytiques",
      "Mise en place d'un système de messagerie temps réel avec WebSockets",
      "Authentification sécurisée : JWT, Google OAuth 2.0, gestion de rôles (admin/recruteur/candidat)",
      "Interface React responsive avec onboarding interactif (product tours) et gestion multi-étapes",
      "Système de gestion de candidatures : création d'offres, filtrage avancé, suivi des statuts, notifications email",
      "Tests de charge et validation d'architecture avec suite de tests automatisés"
    ],
    stack: ["FastAPI", "React", "SQLAlchemy", "WebSockets", "JWT", "Google OAuth", "Locust", "SMTP"],
    softSkills: [
      "Architecture logicielle : Conception microservices découplés",
      "Sécurité : Authentification multi-niveaux, gestion des permissions",
      "UX/UI : Interfaces intuitives, onboarding utilisateur, design système",
      "Documentation : Documentation technique complète (README, API docs)"
    ],
    color: "from-purple-500 to-pink-500"
  };

  return (
    <section id="projet-phare" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-float-in">
          <h2 className="text-5xl font-bold text-white mb-4">
            Projet <span className="gradient-text">Phare</span>
          </h2>
          <div className="deco-line mx-auto mb-8"></div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="text-yellow-400" size={24} />
            <span className="text-gray-300">Projet récent et complexe</span>
            <Star className="text-yellow-400" size={24} />
          </div>
        </div>

        <div className="card glass-hover p-8">
          <div className={`h-2 bg-gradient-to-r ${project.color} rounded-t-2xl`}></div>
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} text-white`}>
                    <Code size={28} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-semibold text-white mb-1">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar size={16} />
                      <span>{project.period}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-lg mb-6">{project.description}</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="text-purple-400">🚀</span>
                  Réalisations principales
                </h4>
                <ul className="space-y-3">
                  {project.achievements.map((achievement, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color} mt-2 flex-shrink-0`}></div>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="text-blue-400">🛠️</span>
                  Stack Technique
                </h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech, index) => (
                    <span
                      key={index}
                      className="tag text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="text-green-400">💡</span>
                  Soft Skills Démontrés
                </h4>
                <ul className="space-y-2">
                  {project.softSkills.map((skill, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0"></div>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-700 flex justify-between items-center">
              <span className="text-sm text-gray-400">
                Projet académique / Personnel avancé
              </span>
              <div className="flex gap-2">
                <button className="p-3 text-gray-400 hover:text-purple-400 transition-colors duration-200 rounded-lg hover:bg-purple-500/10">
                  <Code size={20} />
                </button>
                <button className="p-3 text-gray-400 hover:text-pink-400 transition-colors duration-200 rounded-lg hover:bg-pink-500/10">
                  <ExternalLink size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;