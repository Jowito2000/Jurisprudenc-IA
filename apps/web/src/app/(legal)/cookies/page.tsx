import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de cookies',
}

export default function CookiesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Politica de cookies</h1>

      <p className="text-sm text-warning-700 bg-warning-50 border border-warning-500/20 rounded-lg p-3 mb-6">
        Este documento es un borrador y debe ser adaptado a las cookies realmente utilizadas.
      </p>

      <h3>1. ¿Que son las cookies?</h3>
      <p>
        Las cookies son pequenos archivos de texto que los sitios web almacenan en el navegador del usuario.
        Permiten al sitio recordar informacion sobre la visita, como preferencias de idioma o sesion.
      </p>

      <h3>2. Tipos de cookies que utilizamos</h3>

      <h4 className="text-base font-semibold mt-4 mb-2">Cookies tecnicas (necesarias)</h4>
      <p>
        Son esenciales para el funcionamiento del sitio web. Incluyen cookies de sesion
        y preferencias basicas del usuario. No requieren consentimiento.
      </p>

      <h4 className="text-base font-semibold mt-4 mb-2">Cookies de preferencias</h4>
      <p>
        Almacenan las preferencias del usuario, como la aceptacion de la politica de cookies
        o la configuracion del asistente.
      </p>

      <h4 className="text-base font-semibold mt-4 mb-2">Cookies analiticas</h4>
      <p>
        Permiten contabilizar las visitas y fuentes de trafico para medir y mejorar el rendimiento
        del sitio. Toda la informacion que recogen estas cookies es agregada y anonimizada.
      </p>

      <h3>3. Como gestionar las cookies</h3>
      <p>
        Puede configurar su navegador para rechazar cookies o para ser avisado cuando un sitio web
        intente colocar una cookie. Tenga en cuenta que la desactivacion de cookies puede afectar
        al funcionamiento del sitio.
      </p>

      <h3>4. Actualizacion de esta politica</h3>
      <p>
        Esta politica de cookies puede ser actualizada periodicamente. Le recomendamos revisarla
        con regularidad.
      </p>

      <p className="text-sm text-neutral-500 mt-8">Ultima actualizacion: abril de 2026</p>
    </div>
  )
}
