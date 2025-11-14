// src/pages/Blog.js
import React from 'react';

export default function Blog() {
  const posts = [
    {
      title: "Cómo Optimizar tus Procesos de Trabajo",
      excerpt: "Descubre estrategias prácticas para mejorar la eficiencia en tu día a día profesional.",
      date: "15 Mar 2023",
      readTime: "5 min"
    },
    {
      title: "La Importancia de la Formación Continua",
      excerpt: "Exploramos por qué el aprendizaje constante es clave para el éxito profesional.",
      date: "28 Feb 2023",
      readTime: "7 min"
    },
    {
      title: "Estrategias de Liderazgo Efectivo",
      excerpt: "Técnicas probadas para inspirar y guiar equipos hacia el éxito colectivo.",
      date: "10 Ene 2023",
      readTime: "8 min"
    },
    {
      title: "Transformación Digital: Por Dónde Empezar",
      excerpt: "Una guía paso a paso para empresas que buscan adaptarse a la era digital.",
      date: "5 Dic 2022",
      readTime: "6 min"
    },
    {
      title: "Gestión del Tiempo para Profesionales Ocupados",
      excerpt: "Métodos efectivos para maximizar tu productividad sin sacrificar el bienestar.",
      date: "18 Nov 2022",
      readTime: "4 min"
    },
    {
      title: "Creando una Cultura de Innovación",
      excerpt: "Cómo fomentar la creatividad y la innovación dentro de tu organización.",
      date: "30 Oct 2022",
      readTime: "9 min"
    }
  ];

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-purpledark">Blog</h1>
          <p className="mt-4 text-xl text-graymid max-w-3xl mx-auto">
            Comparto conocimientos, experiencias y reflexiones sobre temas profesionales 
            que pueden ayudarte en tu desarrollo personal y organizacional.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="bg-grayultra rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-lilaclight flex items-center justify-center">
                <span className="text-purpledark font-semibold">Imagen del Artículo</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between text-sm text-graymid mb-3">
                  <span>{post.date}</span>
                  <span>{post.readTime} de lectura</span>
                </div>
                <h3 className="text-xl font-bold text-purpledark mb-3">{post.title}</h3>
                <p className="text-graymid mb-4">{post.excerpt}</p>
                <button className="text-lilac font-semibold hover:text-purpledark transition-colors">
                  Leer más →
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="bg-lilac text-white px-6 py-3 rounded-lg font-semibold hover:bg-purpledark transition-colors">
            Cargar Más Artículos
          </button>
        </div>
      </div>
    </div>
  );
}