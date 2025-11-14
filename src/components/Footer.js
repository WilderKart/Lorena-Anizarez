// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-purpledark text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-purpledark font-bold text-lg">
                LA
              </div>
              <span className="ml-3 text-xl font-bold">Lorena Anizares</span>
            </div>
            <p className="mt-4 text-lilaclight max-w-md">
              Profesional dedicada a ofrecer servicios de alta calidad con años de experiencia y múltiples certificaciones.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Enlaces rápidos</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/services" className="text-lilaclight hover:text-white transition-colors">Servicios</Link></li>
              <li><Link to="/about" className="text-lilaclight hover:text-white transition-colors">Sobre mí</Link></li>
              <li><Link to="/certifications" className="text-lilaclight hover:text-white transition-colors">Certificaciones</Link></li>
              <li><Link to="/blog" className="text-lilaclight hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-lilaclight hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contacto</h3>
            <ul className="mt-4 space-y-2">
              <li className="text-lilaclight">Email: contacto@lorenaanizares.com</li>
              <li className="text-lilaclight">Teléfono: +34 123 456 789</li>
              <li className="text-lilaclight">Ubicación: Madrid, España</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-lilac flex flex-col md:flex-row justify-between items-center">
          <p className="text-lilaclight text-sm">
            &copy; {new Date().getFullYear()} Lorena Anizares. Todos los derechos reservados.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="text-lilaclight hover:text-white transition-colors">
              <span className="sr-only">Facebook</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-lilaclight hover:text-white transition-colors">
              <span className="sr-only">Instagram</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.703-2.448-2.461s1.151-2.461 2.448-2.461 2.449.703 2.449 2.461-1.152 2.461-2.449 2.461zm7.718 0c-1.297 0-2.449-.703-2.449-2.461s1.152-2.461 2.449-2.461 2.449.703 2.449 2.461-1.152 2.461-2.449 2.461z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-lilaclight hover:text-white transition-colors">
              <span className="sr-only">LinkedIn</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}