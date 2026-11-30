export default function PoliticaCookies() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gold mb-8">Política de Cookies</h1>
      <div className="text-muted space-y-5 leading-relaxed text-sm">
        <p>
          Este sitio web utiliza cookies técnicas necesarias para su funcionamiento. Las cookies
          son pequeños archivos de texto que se almacenan en su dispositivo cuando visita una
          página web.
        </p>
        <h2 className="text-base font-semibold text-text">Tipos de cookies utilizadas</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Cookies de sesión (csrftoken, sessionid):</strong> utilizadas por el servidor
            para mantener la sesión del usuario autenticado y proteger contra ataques CSRF.
            Son cookies técnicas necesarias y no requieren consentimiento.
          </li>
        </ul>
        <p>
          Puede configurar su navegador para bloquear o eliminar cookies, aunque esto puede
          afectar al funcionamiento de algunas partes del sitio.
        </p>
        <p>
          Para más información sobre cómo gestionar cookies, consulte la documentación de
          su navegador.
        </p>
      </div>
    </div>
  )
}
