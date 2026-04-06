import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aviso legal',
}

export default function AvisoLegalPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Aviso legal</h1>

      <p className="text-sm text-warning-700 bg-warning-50 border border-warning-500/20 rounded-lg p-3 mb-6">
        Este documento es un borrador y debe ser revisado por un profesional juridico antes de su publicacion definitiva.
      </p>

      <h3>1. Identificacion del responsable</h3>
      <p>
        El presente sitio web, accesible en la direccion [URL], es titularidad de [NOMBRE O RAZON SOCIAL],
        con domicilio en [DIRECCION], NIF/CIF [NUMERO], correo electronico de contacto [EMAIL].
      </p>

      <h3>2. Objeto y ambito de aplicacion</h3>
      <p>
        Este aviso legal regula el uso del sitio web justicIA, una plataforma de busqueda de jurisprudencia
        espanola que proporciona acceso a resoluciones judiciales de fuentes publicas oficiales (CENDOJ, Tribunal
        Constitucional y BOE) y un asistente basado en inteligencia artificial.
      </p>

      <h3>3. Propiedad intelectual e industrial</h3>
      <p>
        El diseno, codigo fuente, logotipos, textos, graficos y demas contenidos originales de este sitio web
        son propiedad de sus titulares y estan protegidos por las leyes de propiedad intelectual e industrial.
        Las resoluciones judiciales publicadas proceden de fuentes publicas oficiales y son de dominio publico.
      </p>

      <h3>4. Exclusion de responsabilidad</h3>
      <p>
        La informacion proporcionada por este sitio web tiene caracter meramente informativo y no constituye
        asesoramiento juridico profesional individualizado. Los resumenes, clasificaciones tematicas y respuestas
        generadas por inteligencia artificial son elaboraciones automaticas que pueden contener errores o inexactitudes.
        Se recomienda verificar siempre la informacion con las fuentes oficiales y consultar con un profesional del derecho.
      </p>

      <h3>5. Fuentes de informacion</h3>
      <p>
        Las resoluciones judiciales accesibles a traves de esta plataforma proceden de:
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-4">
        <li>CENDOJ (Centro de Documentacion Judicial del CGPJ)</li>
        <li>Tribunal Constitucional</li>
        <li>Boletin Oficial del Estado (BOE)</li>
      </ul>
      <p>
        La reutilizacion de esta informacion se realiza conforme a la Ley 37/2007, de 16 de noviembre,
        sobre reutilizacion de la informacion del sector publico, y su normativa de desarrollo.
      </p>

      <h3>6. Proteccion de datos anonimizados</h3>
      <p>
        Las resoluciones judiciales publicadas por el CENDOJ estan anonimizadas conforme a la normativa
        de proteccion de datos. Esta plataforma respeta dicha anonimizacion y prohibe cualquier intento
        de reidentificacion de las personas mencionadas en las resoluciones.
      </p>

      <h3>7. Legislacion aplicable y jurisdiccion</h3>
      <p>
        El presente aviso legal se rige por la legislacion espanola. Para la resolucion de cualquier
        controversia seran competentes los juzgados y tribunales de [CIUDAD].
      </p>

      <p className="text-sm text-neutral-500 mt-8">Ultima actualizacion: abril de 2026</p>
    </div>
  )
}
