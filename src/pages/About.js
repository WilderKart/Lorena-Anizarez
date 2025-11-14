// src/pages/About.js
import React from 'react';

export default function About() {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h1 className="text-4xl font-bold text-purpledark mb-6">Sobre Mí</h1>
            <p className="text-lg text-graymid mb-6">
              Soy Lorena Anizares, una profesional apasionada por ayudar a individuos y organizaciones 
              a alcanzar su máximo potencial. Con más de 10 años de experiencia en el sector, he 
              desarrollado un enfoque único que combina conocimientos técnicos con una comprensión 
              profunda de las necesidades humanas.
            </p>
            <p className="text-lg text-graymid mb-6">
              Mi filosofía se basa en la creencia de que cada cliente merece una atención personalizada 
              y soluciones adaptadas a sus circunstancias específicas. Me enorgullece establecer 
              relaciones a largo plazo basadas en la confianza y los resultados tangibles.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <div className="bg-lilaclight text-purpledark px-4 py-2 rounded-full font-semibold">
                Compromiso
              </div>
              <div className="bg-lilaclight text-purpledark px-4 py-2 rounded-full font-semibold">
                Experiencia
              </div>
              <div className="bg-lilaclight text-purpledark px-4 py-2 rounded-full font-semibold">
                Resultados
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative w-96 h-96 rounded-2xl overflow-hidden shadow-xl">
              {/* Placeholder for professional photo */}
              <div className="w-full h-full bg-lilaclight flex items-center justify-center">
                <span className="text-purpledark text-xl font-semibold">Foto Profesional</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-grayultra rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-purpledark mb-8 text-center">Mi Experiencia</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "10+", text: "Años de Experiencia" },
              { number: "200+", text: "Clientes Satisfechos" },
              { number: "15+", text: "Certificaciones" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-lilac mb-2">{stat.number}</div>
                <div className="text-graymid font-medium">{stat.text}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-purpledark mb-8 text-center">Mi Enfoque</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Personalización",
                description: "Cada solución está adaptada específicamente a tus necesidades y objetivos."
              },
              {
                title: "Transparencia",
                description: "Mantengo una comunicación clara y honesta durante todo el proceso."
              },
              {
                title: "Resultados Medibles",
                description: "Enfoque en lograr resultados tangibles que puedas ver y medir."
              },
              {
                title: "Soporte Continuo",
                description: "Ofrezco seguimiento y apoyo incluso después de completar los proyectos."
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-lilac">
                <h3 className="text-xl font-bold text-purpledark mb-3">{item.title}</h3>
                <p className="text-graymid">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}