import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de privacidad',
}

export default function PrivacidadPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Politica de privacidad</h1>

      <p className="text-sm text-warning-700 bg-warning-50 border border-warning-500/20 rounded-lg p-3 mb-6">
        Este documento es un borrador y debe ser revisado y adaptado antes de su publicacion.
      </p>

      <h3>1. Responsable del tratamiento</h3>
      <p>
        Identidad: [NOMBRE O RAZON SOCIAL]<br />
        Direccion: [DIRECCION]<br />
        Correo electronico: [EMAIL]<br />
        Delegado de Proteccion de Datos: [EMAIL DPD]
      </p>

      <h3>2. Datos que recopilamos</h3>
      <p>
        Esta plataforma puede recopilar los siguientes datos personales:
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-4">
        <li>Datos de navegacion: direccion IP, tipo de navegador, paginas visitadas, fecha y hora de acceso</li>
        <li>Consultas de busqueda y preguntas realizadas al asistente</li>
        <li>Datos proporcionados voluntariamente a traves de formularios de contacto</li>
      </ul>

      <h3>3. Finalidad del tratamiento</h3>
      <ul className="list-disc pl-6 space-y-1 mb-4">
        <li>Prestacion del servicio de busqueda de jurisprudencia y asistente juridico</li>
        <li>Mejora del funcionamiento y rendimiento de la plataforma</li>
        <li>Elaboracion de estadisticas anonimizadas de uso</li>
        <li>Cumplimiento de obligaciones legales</li>
      </ul>

      <h3>4. Base juridica</h3>
      <p>
        El tratamiento de datos se basa en el consentimiento del usuario (art. 6.1.a RGPD),
        el interes legitimo del responsable (art. 6.1.f RGPD) para la mejora del servicio,
        y el cumplimiento de obligaciones legales (art. 6.1.c RGPD).
      </p>

      <h3>5. Conservacion de datos</h3>
      <p>
        Los datos seran conservados durante el tiempo necesario para cumplir con la finalidad
        para la que fueron recabados y, posteriormente, durante los plazos legalmente establecidos.
      </p>

      <h3>6. Derechos del usuario</h3>
      <p>
        De conformidad con el RGPD y la LOPDGDD, el usuario tiene derecho a:
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-4">
        <li>Acceder a sus datos personales</li>
        <li>Solicitar la rectificacion de datos inexactos</li>
        <li>Solicitar la supresion de sus datos</li>
        <li>Solicitar la limitacion del tratamiento</li>
        <li>Oponerse al tratamiento</li>
        <li>Solicitar la portabilidad de sus datos</li>
        <li>Presentar reclamacion ante la AEPD (www.aepd.es)</li>
      </ul>
      <p>
        Para ejercer estos derechos, contacte con [EMAIL] adjuntando copia de su documento de identidad.
      </p>

      <p className="text-sm text-neutral-500 mt-8">Ultima actualizacion: abril de 2026</p>
    </div>
  )
}
