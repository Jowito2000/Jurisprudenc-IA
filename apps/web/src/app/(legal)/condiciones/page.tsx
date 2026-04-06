import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Condiciones de uso',
}

export default function CondicionesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Condiciones de uso</h1>

      <p className="text-sm text-warning-700 bg-warning-50 border border-warning-500/20 rounded-lg p-3 mb-6">
        Este documento es un borrador y debe ser revisado por un profesional juridico antes de su publicacion.
      </p>

      <h3>1. Aceptacion de las condiciones</h3>
      <p>
        El acceso y uso de la plataforma justicIA implica la aceptacion de las presentes condiciones de uso.
        Si no esta de acuerdo con alguna de ellas, le rogamos que se abstenga de utilizar el servicio.
      </p>

      <h3>2. Descripcion del servicio</h3>
      <p>
        justicIA es una plataforma que ofrece:
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-4">
        <li>Busqueda de jurisprudencia espanola procedente de fuentes oficiales publicas</li>
        <li>Asistente juridico basado en inteligencia artificial con citas verificables</li>
        <li>Exploracion tematica de resoluciones judiciales</li>
      </ul>

      <h3>3. No constituye asesoramiento juridico</h3>
      <p>
        <strong>La informacion proporcionada por esta plataforma no constituye asesoramiento juridico
        profesional individualizado.</strong> Los resumenes, clasificaciones y respuestas generadas
        por inteligencia artificial son elaboraciones automaticas que pueden contener errores.
        Para cualquier cuestion juridica concreta, consulte con un profesional del derecho colegiado.
      </p>

      <h3>4. Uso responsable del asistente</h3>
      <p>
        El asistente juridico esta disenado para facilitar la busqueda y comprension de jurisprudencia.
        El usuario se compromete a:
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-4">
        <li>No utilizar el asistente como sustituto de un abogado</li>
        <li>Verificar siempre las fuentes citadas</li>
        <li>No intentar reidentificar a personas mencionadas en resoluciones anonimizadas</li>
        <li>No realizar consultas contrarias a la legislacion vigente</li>
        <li>No utilizar el servicio para difundir informacion falsa o manipulada</li>
      </ul>

      <h3>5. Transparencia de la IA</h3>
      <p>
        Los contenidos generados por inteligencia artificial estan claramente etiquetados como tales.
        Se distingue en todo momento entre:
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-4">
        <li>Contenido oficial recuperado de fuentes publicas</li>
        <li>Resumenes generados automaticamente</li>
        <li>Clasificaciones tematicas automaticas</li>
        <li>Respuestas generadas por el asistente</li>
      </ul>

      <h3>6. Atribucion de fuentes</h3>
      <p>
        Las resoluciones judiciales proceden de fuentes publicas oficiales y su reutilizacion se realiza
        conforme a la Ley 37/2007 de reutilizacion de la informacion del sector publico. Se respeta
        la integridad de los documentos y no se desnaturaliza su contenido.
      </p>

      <h3>7. Limitacion de responsabilidad</h3>
      <p>
        El titular de la plataforma no garantiza la disponibilidad continua del servicio ni la ausencia
        de errores. No sera responsable de los danos que pudieran derivarse del uso de la informacion
        contenida en el sitio web sin verificacion en las fuentes oficiales.
      </p>

      <h3>8. Modificacion de las condiciones</h3>
      <p>
        Nos reservamos el derecho de modificar estas condiciones de uso en cualquier momento.
        Las modificaciones seran efectivas desde su publicacion en esta pagina.
      </p>

      <p className="text-sm text-neutral-500 mt-8">Ultima actualizacion: abril de 2026</p>
    </div>
  )
}
