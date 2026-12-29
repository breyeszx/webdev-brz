/** Datos que cambian sin tocar el diseño. */
export const sitio = {
  nombre: 'brzdev',
  autor: 'Braulio Reyes',
  titulo: 'brzdev: páginas, tiendas y apps web, por Braulio Reyes',
  descripcion:
    'Diseño y desarrollo páginas, tiendas en línea y apps web para tu negocio. Me cuentas qué necesitas y te mando una propuesta.',
  /** Dominio final, por ejemplo 'https://midominio.cl'. Sin esto no se arma la imagen para compartir. */
  url: '',
};

/**
 * El formulario abre WhatsApp o el correo con el mensaje ya escrito.
 * Con los dos vacíos no se puede enviar: hay que completar al menos uno.
 */
export const contacto = {
  /** Solo números, con código de país. Ejemplo: '56912345678' */
  whatsapp: '',
  correo: '',
};
