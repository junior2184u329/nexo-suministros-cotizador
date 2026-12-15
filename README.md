# Nexo Suministros — Landing Page & Cotizador de Pedidos por Volumen
https://junior2184u329.github.io/nexo-suministros-cotizador/
> **Nota:** Proyecto conceptual / Muestra de portafolio (Diseño UI + Desarrollo Frontend).

🔗 **Demo en vivo:** `[Pega aquí tu enlace de GitHub Pages o Vercel tras desplegar]`

---

## 1. Resumen Ejecutivo (Problema → Solución → Resultado)

* **El Problema:** Las empresas y estudiantes que solicitan insumos de oficina por mensajería pierden tiempo consultando precios unitarios sin visibilidad sobre descuentos por volumen ni umbrales de envío gratuito, lo que retrasa el cierre de ventas.
* **La Solución:** Desarrollo de una *landing page* responsiva alineada al sistema visual de **Nexo Suministros** (`#1E3A8A` Azul Cobalto y `#F59E0B` Naranja Ámbar) que integra un **cotizador interactivo en tiempo real** construido con HTML5, CSS3 y JavaScript puro (sin dependencias externas).
* **El Resultado:** Interfaz ligera y funcional que calcula subtotales, aplica descuentos escalonados (`5%` desde `$50` y `10%` desde `$120`), desbloquea envío gratuito desde `$30` y genera una orden formateada lista para enviar por WhatsApp o copiar al portapapeles.

---

## 2. Características Técnicas

* **Cálculo en tiempo real sin recargas:** Actualización instantánea de subtotales, barra de progreso promocional y totales estimados.
* **Validación defensiva de entradas:** Sanitización contra valores negativos, vacíos o `NaN`.
* **Filtrado por categoría y carga rápida:** Filtros dinámicos (*Todos, Papelería, Tecnología, Estudio*) y botón de precarga *Pack Oficina*.
* **Diseño Responsivo (*Mobile-First*):** Adaptación fluida entre escritorio (panel lateral fijo) y dispositivos móviles.

---

## 3. Estructura del Proyecto

```text
nexo-suministros-cotizador/
├── index.html   # Estructura semántica y accesible
├── styles.css   # Sistema de diseño, variables CSS y layout responsivo
├── app.js       # Lógica de estado, reglas de descuento y exportación WhatsApp
└── README.md    # Documentación del proyecto para portafolio
```

---

## 4. Cómo desplegar en vivo gratis (GitHub Pages en 2 minutos)

1. Crea un repositorio público en GitHub llamado `nexo-suministros-cotizador`.
2. Sube los 4 archivos (`index.html`, `styles.css`, `app.js` y `README.md`) a la rama `main`.
3. Ve a **Settings → Pages**, selecciona `Deploy from a branch`, elige `main` y carpeta `/ (root)`, y guarda.
4. Copia la URL generada (`https://tu-usuario.github.io/nexo-suministros-cotizador/`) y pégala en el encabezado de este `README.md` y en tu tarjeta de Notion.
