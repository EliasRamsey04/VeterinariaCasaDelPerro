import React from 'react';
import { Stethoscope, Syringe, Scissors, HeartPulse, Activity, Microscope, MapPin, Phone, Star, CheckCircle2, ChevronRight, Menu, X } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const services = [
    { icon: <Stethoscope className="w-8 h-8 text-brand" />, title: "Consultas Generales", desc: "Evaluación completa de la salud de tu mascota con profesionales empáticos." },
    { icon: <Syringe className="w-8 h-8 text-brand" />, title: "Vacunación", desc: "Protege a tu compañero contra enfermedades comunes y peligrosas." },
    { icon: <HeartPulse className="w-8 h-8 text-brand" />, title: "Cirugías", desc: "Quirófano equipado para intervenciones seguras y monitoreadas." },
    { icon: <Scissors className="w-8 h-8 text-brand" />, title: "Estética Canina", desc: "Baños, cortes y grooming para que tu mascota luzca y se sienta increíble." },
    { icon: <Activity className="w-8 h-8 text-brand" />, title: "Emergencias", desc: "Atención prioritaria y rápida para salvar vidas en momentos críticos." },
    { icon: <Microscope className="w-8 h-8 text-brand" />, title: "Laboratorio Clínico", desc: "Exámenes y diagnósticos rápidos para un tratamiento preciso y oportuno." }
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/50371162267?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20cita%20para%20mi%20mascota", "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-brand selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 glass transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer">
              <HeartPulse className="w-10 h-10 text-brand" />
              <span className="text-3xl font-bold bg-gradient-to-r from-brand-dark to-brand bg-clip-text text-transparent">
                La Casa del Perro
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#servicios" className="text-gray-600 hover:text-brand transition-colors text-lg font-medium">Servicios</a>
              <a href="#nosotros" className="text-gray-600 hover:text-brand transition-colors text-lg font-medium">Nosotros</a>
              <a href="#ubicacion" className="text-gray-600 hover:text-brand transition-colors text-lg font-medium">Ubicación</a>
              <button 
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-full text-lg font-medium transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/30 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Agendar por WhatsApp
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-brand focus:outline-none">
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden glass border-t border-gray-100 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#servicios" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-brand hover:bg-gray-50">Servicios</a>
              <a href="#nosotros" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-brand hover:bg-gray-50">Nosotros</a>
              <a href="#ubicacion" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-brand hover:bg-gray-50">Ubicación</a>
              <button 
                onClick={handleWhatsAppClick}
                className="w-full mt-4 bg-green-500 text-white px-4 py-3 rounded-xl font-medium flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Agendar Cita
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Veterinario examinando un perro" 
            className="w-full h-full object-cover object-right"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 text-brand font-medium text-sm mb-6 border border-brand/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
              </span>
              Hospital Veterinario en Apopa
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              El cuidado que tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-dark">mejor amigo</span> merece.
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              Brindamos atención médica veterinaria integral, compasiva y de alta calidad para garantizar el bienestar y la felicidad de tus mascotas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-green-500/30 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Agendar por WhatsApp
              </button>
              <a 
                href="#servicios"
                className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:border-gray-300 flex items-center justify-center gap-2 group"
              >
                Nuestros Servicios
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-brand transition-colors" />
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                <img className="w-12 h-12 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="" />
                <img className="w-12 h-12 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="" />
                <img className="w-12 h-12 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="" />
                <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600">
                  +2k
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star fill="currentColor" className="w-5 h-5" />
                  <Star fill="currentColor" className="w-5 h-5" />
                  <Star fill="currentColor" className="w-5 h-5" />
                  <Star fill="currentColor" className="w-5 h-5" />
                  <Star fill="currentColor" className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium text-gray-600 mt-1">Más de 260 opiniones verificadas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="bg-brand-dark py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="py-4 md:py-0">
              <div className="text-4xl font-extrabold text-white mb-2">15+</div>
              <div className="text-brand-light font-medium text-sm sm:text-base">Años de Experiencia</div>
            </div>
            <div className="py-4 md:py-0">
              <div className="text-4xl font-extrabold text-white mb-2">5k+</div>
              <div className="text-brand-light font-medium text-sm sm:text-base">Mascotas Felices</div>
            </div>
            <div className="py-4 md:py-0">
              <div className="text-4xl font-extrabold text-white mb-2">260+</div>
              <div className="text-brand-light font-medium text-sm sm:text-base">Reseñas Positivas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand font-bold tracking-wide uppercase text-sm mb-3">Nuestros Servicios</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Atención Integral para tus Mascotas</h3>
            <p className="text-lg text-gray-600">
              Contamos con instalaciones modernas y un equipo de profesionales apasionados por brindar el mejor cuidado a cada paciente que nos visita.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-brand/20 group">
                <div className="w-16 h-16 bg-brand/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
                <p className="text-gray-600 mb-6 line-clamp-3">{service.desc}</p>
                <div 
                  onClick={handleWhatsAppClick}
                  className="flex items-center text-brand font-medium group-hover:translate-x-2 transition-transform cursor-pointer"
                >
                  Saber más <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Why Choose Us */}
      <section id="nosotros" className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-brand/10 rounded-[3rem] transform rotate-3 scale-105 -z-10 transition-transform hover:rotate-6 duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Perro feliz en el veterinario" 
                className="rounded-[3rem] shadow-2xl object-cover h-[600px] w-full"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce hover:animate-none">
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Calificación Promedio</p>
                  <p className="text-xl font-bold text-gray-900">3.9/5 Estrellas</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-brand font-bold tracking-wide uppercase text-sm mb-3">¿Por qué elegirnos?</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Comprometidos con la salud y felicidad de tu mascota</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                En La Casa del Perro, no solo somos veterinarios; somos amantes de los animales dedicados a proporcionar el más alto nivel de atención médica veterinaria junto con un servicio compasivo.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Equipo médico altamente capacitado y en constante actualización.",
                  "Instalaciones modernas con tecnología de vanguardia.",
                  "Atención personalizada para cada paciente.",
                  "Precios justos y transparentes en todos nuestros servicios."
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-brand shrink-0 mr-3 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-green-500/30 inline-flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Escríbenos ahora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="ubicacion" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-brand font-bold tracking-wide uppercase text-sm mb-3">Visítanos</h2>
              <h3 className="text-3xl font-extrabold text-gray-900 mb-6">Nuestra Ubicación</h3>
              <p className="text-gray-600 mb-8">
                Estamos ubicados en el corazón de Apopa, con fácil acceso y amplio parqueo para su comodidad.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-brand/10 p-3 rounded-full shrink-0 mr-4">
                    <MapPin className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Dirección</h4>
                    <p className="text-gray-600 mt-1">4a Calle Oriente #14 y Troncal del Norte, Apopa 1123.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-brand/10 p-3 rounded-full shrink-0 mr-4">
                    <Phone className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Contacto</h4>
                    <p className="text-gray-600 mt-1">Tel: 2214-7062<br />WhatsApp: 7116-2267</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 p-6 bg-brand-light rounded-2xl border border-brand/20">
                <h4 className="font-bold text-gray-900 mb-2">Horarios de Atención</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex justify-between border-b border-gray-200 pb-2"><span>Lunes - Sábado:</span> <span className="font-medium text-gray-900">7:30 AM - 5:00 PM</span></li>
                  <li className="flex justify-between pt-2"><span>Domingo:</span> <span className="font-medium text-gray-900">7:00 AM - 4:00 PM</span></li>
                </ul>
              </div>
            </div>
            
            <div className="lg:w-2/3 h-[500px] rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <iframe 
                src="https://maps.google.com/maps?q=La%20Casa%20del%20Perro%20Veterinaria%2C%20Apopa&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M769 229L1037 260.9M927 880L731 737 520 660 309 538 40 599 295 764 126.5 879.5 40 599-197 493 102 382-31 229 126.5 79.5-69-63" />
              <path d="M-31 229L237 261 390 382 603 493 308.5 537.5 101.5 381.5M370 905L295 764" />
              <path d="M520 660L578 842 731 737 840 599 603 493 520 660 295 764 309 538 390 382 533 261 769 229 840 599 1037 261" />
              <path d="M533 261L390 382M390 382L237 261M237 261L126.5 79.5M126.5 79.5L102 382M102 382L237 261M102 382L308.5 537.5M308.5 537.5L520 660M520 660L603 493M603 493L390 382M603 493L840 599M840 599L769 229M769 229L533 261M769 229L927 880M927 880L1037 261M1037 261L840 599M840 599L1037 261" />
            </g>
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 py-20 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
            ¿Tu mascota necesita atención?
          </h2>
          <p className="text-xl text-brand-light mb-10 max-w-2xl mx-auto">
            No esperes más. Contáctanos por WhatsApp para agendar una cita o para atender cualquier emergencia. Estamos listos para ayudarte.
          </p>
          <button 
            onClick={handleWhatsAppClick}
            className="bg-green-500 hover:bg-green-400 text-white px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-900/50 inline-flex items-center justify-center gap-3 w-full sm:w-auto"
          >
            <Phone className="w-6 h-6" />
            Agendar cita por WhatsApp
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <HeartPulse className="w-8 h-8 text-brand" />
              <span className="text-xl font-bold text-white">
                La Casa del Perro
              </span>
            </div>
            <p className="text-center md:text-left text-sm">
              &copy; {new Date().getFullYear()} Hospital Veterinario La Casa del Perro. Todos los derechos reservados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
