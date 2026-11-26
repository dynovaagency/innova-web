/**
 * Logo de la Red Federal de Supervisión en Trabajo Social.
 *
 * Los profesionales de supervisión integran esta red, impulsada por
 * Innova. Se muestra en la pestaña "Supervisión Profesional" y en cada
 * perfil. El tamaño en pantalla lo define el `className` de quien lo usa.
 *
 * Archivo: public/supervisores/red-federal-logo.png (fondo transparente,
 * 720×139). El SVG original no sirve para la web: tiene los textos sin
 * convertir a curvas y depende de fuentes que el visitante no tiene.
 */

export const RED_FEDERAL_NOMBRE = 'Red Federal de Supervisión en Trabajo Social';

function RedFederalLogo({ className = '' }) {
  return (
    <img
      src="/supervisores/red-federal-logo.png"
      alt={RED_FEDERAL_NOMBRE}
      width={720}
      height={139}
      className={className}
      loading="lazy"
    />
  );
}

export default RedFederalLogo;