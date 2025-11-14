// src/pages/Services.js
import React from 'react';

export default function Services() {
  const services = [
    {
      title: "Consultoría Estratégica",
      description: "Análisis profundo de tu situación actual y desarrollo de estrategias personalizadas para alcanzar tus objetivos.",
      features: ["Análisis de situación", "Planificación estratégica", "Seguimiento y ajustes"],
      price: "Desde €500"
    },
    {
      title: "Formación y Capacitación",
      description: "Programas formativos diseñados para desarrollar habilidades específicas en tu equipo o organización.",
      features: ["Talleres prácticos", "Material didáctico", "Sesiones de seguimiento"],
      price: "Desde €300"
    },
    {
      title: "Desarrollo de Proyectos",
      description: "Implementación de soluciones a medida para optimizar procesos y mejorar resultados.",
      features: ["Gestión de proyectos", "Implementación", "Evaluación de resultados"],
      price: "Consultar"
    }
  ];

  return (
    <div className="py-12 bg-grayultra min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-purpledark">Servicios</h1>
          <p className="mt-4 text-xl text-graymid max-w-3xl mx-auto">
            Ofrezco una gama de servicios profesionales diseñados para ayudarte a alcanzar tus objetivos 
            con soluciones personalizadas y de alta calidad.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <h3 className="text-2xl font-bold text-purpledark mb-4">{service.title}</h3>
                <p className="text-graymid mb-6">{service.description}</p>
                
                <ul className="mb-6 space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="h-5 w-5 text-greenok mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-lilac">{service.price}</span>
                  <button className="bg-lilac text-white px-4 py-2 rounded-lg font-semibold hover:bg-purpledark transition-colors">
                    Más Información
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-purpledark mb-4">¿Necesitas algo diferente?</h2>
            <p className="text-graymid mb-6 max-w-2xl mx-auto">
              Cada cliente es único. Si no encuentras exactamente lo que buscas, contáctame y 
              diseñaremos una solución personalizada para tus necesidades específicas.
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-purpledark text-white px-6 py-3 rounded-lg font-semibold hover:bg-lilac transition-colors"
            >
              Solicitar Servicio Personalizado
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}