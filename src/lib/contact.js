/** Envía el formulario de contacto a public/api/contact.php (acción de React 19). */
export async function sendContact(_prev, formData) {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}api/contact.php`, { method: 'POST', body: formData })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.ok) throw new Error(data.error || 'No se pudo enviar')
    return { status: 'ok', message: '¡Gracias! Un asesor te contactará pronto.' }
  } catch (e) {
    return { status: 'error', message: `${e.message}. Escríbenos por correo o WhatsApp.` }
  }
}
