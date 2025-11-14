// src/pages/Certifications.js
import React from 'react';

export default function Certifications() {
  const certifications = [
    {
      title: "Certificación en Gestión de Proyectos",
      issuer: "Instituto Profesional de Gestión",
      year: "2022",
      description: "Acreditación en metodologías ágiles y tradicionales para la gestión eficiente de proyectos."
    },
    {
      title: "Especialización en Consultoría Estratégica",
      issuer: "Escuela de Negocios Internacional",
      year: "2021",
      description: "Formación avanzada en análisis estratégico y desarrollo de planes de negocio."
    },
    {
      title: "Certificación en Formación de Adultos",
      issuer: "Asociación de Formadores Profesionales",
      year: "2020",
      description: "Habilitación para diseño e implementación de programas formativos efectivos."
    },
    {
      title: "Diploma en Liderazgo Transformacional",
      issuer: "Centro de Desarrollo Directivo",
      year: "2019",
      description: "Programa especializado en técnicas de liderazgo inspirador y gestión de equipos."
    },
    {
      title: "Certificación en Análisis de Datos",
      issuer: "Instituto de Tecnología Aplicada",
      year: "2018",
      description: "Capacitación en herramientas y metodologías para el análisis e interpretación de datos."
    },
    {
      title: "Máster en Desarrollo Organizacional",
      issuer: "Universidad de Negocios Global",
      year: "2017",
      description: "Programa de posgrado enfocado en la optimización de estructuras y procesos organizativos."
    }
  ];

  return (
    <div className="py-12 bg-grayultra min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-purpledark">Certificaciones</h1>
          <p className="mt-4 text-xl text-graymid max-w-3xl mx-auto">
            Mi compromiso con la excelencia profesional se refleja en las numerosas certificaciones 
            y acreditaciones que he obtenido a lo largo de mi carrera.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-purpledark pr-2">{cert.title}</h3>
                  <span className="bg-lilac text-white text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    {cert.year}
                  </span>
                </div>
                <p className="text-blueinfo font-medium mb-3">{cert.issuer}</p>
                <p className="text-graymid">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-purpledark mb-4">Formación Continua</h2>
          <p className="text-graymid mb-6 max-w-2xl mx-auto">
            Creo firmemente en la importancia de la formación continua. Actualmente estoy 
            trabajando en nuevas certificaciones para ampliar mis habilidades y ofrecer 
            servicios aún más completos a mis clientes.
          </p>
          <div className="bg-lilaclight text-purpledark inline-block px-4 py-2 rounded-full font-semibold">
            Próximas Certificaciones
          </div>
        </div>
      </div>
    </div>
  );
}