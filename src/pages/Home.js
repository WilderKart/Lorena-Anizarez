// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purpledark to-lilac text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Lorena Anizares
              </h1>
              <p className="text-xl mb-8 text-lilaclight">
                Profesional especializada con años de experiencia y múltiples certificaciones. 
                Ofrezco servicios de alta calidad adaptados a tus necesidades.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/services" 
                  className="bg-white text-purpledark px-6 py-3 rounded-lg font-semibold text-center hover:bg-grayultra transition-colors"
                >
                  Ver Servicios
                </Link>
                <Link 
                  to="/contact" 
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-white hover:text-purpledark transition-colors"
                >
                  Contactar
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
                {/* Placeholder for professional photo */}
                <div className="w-full h-full bg-lilaclight flex items-center justify-center">
                  <span className="text-purpledark text-lg font-semibold">Foto Profesional</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-grayultra">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-purpledark">Servicios</h2>
            <p className="mt-4 text-lg text-graymid max-w-2xl mx-auto">
              Ofrezco una variedad de servicios profesionales diseñados para ayudarte a alcanzar tus objetivos.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Consultoría",
                description: "Asesoramiento personalizado para optimizar tus procesos y alcanzar tus metas.",
                icon: "📊"
              },
              {
                title: "Formación",
                description: "Programas de capacitación diseñados para desarrollar habilidades específicas.",
                icon: "🎓"
              },
              {
                title: "Desarrollo",
                description: "Soluciones a medida para impulsar tu crecimiento y productividad.",
                icon: "🚀"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-purpledark mb-2">{service.title}</h3>
                <p className="text-graymid">{service.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link 
              to="/services" 
              className="inline-block bg-lilac text-white px-6 py-3 rounded-lg font-semibold hover:bg-purpledark transition-colors"
            >
              Ver Todos los Servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Certifications Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-purpledark">Certificaciones</h2>
            <p className="mt-4 text-lg text-graymid max-w-2xl mx-auto">
              Acreditaciones que respaldan mi experiencia y compromiso con la excelencia profesional.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-grayultra p-4 rounded-lg flex items-center justify-center h-32">
                <span className="text-purpledark font-semibold">Certificación {item}</span>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link 
              to="/certifications" 
              className="inline-block border-2 border-lilac text-lilac px-6 py-3 rounded-lg font-semibold hover:bg-lilac hover:text-white transition-colors"
            >
              Ver Todas las Certificaciones
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-lilac to-purpledark text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">¿Listo para comenzar?</h2>
          <p className="text-xl mb-8 text-lilaclight">
            Póngase en contacto hoy mismo para discutir cómo puedo ayudarle a alcanzar sus objetivos.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-white text-purpledark px-8 py-3 rounded-lg font-semibold text-lg hover:bg-grayultra transition-colors"
          >
            Solicitar Consulta
          </Link>
        </div>
      </section>
    </div>
  );
}