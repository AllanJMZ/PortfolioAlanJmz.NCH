export type ProjectCategory =
  | 'QA Automation'
  | 'Mobile Testing'
  | 'API & Backend'
  | 'Desarrollo Web'
  | 'Desarrollo Móvil';

export interface ProjectGalleryItem {
  src: string;
  mediaType?: 'image' | 'video';
  thumbLabel?: { es: string; en: string };
  alt: { es: string; en: string };
  caption: { es: string; en: string };
}

export interface ProjectArchitecture {
  summary: { es: string; en: string };
  kpis?: { es: string[]; en: string[] };
  layersTitle?: { es: string; en: string };
  layers: { es: string[]; en: string[] };
  validationTitle?: { es: string; en: string };
  validationFocus: { es: string[]; en: string[] };
  sampleCommand: string;
}

export interface ProjectItemI18n {
  id: string;
  title: { es: string; en: string };
  description: { es: string; en: string };
  category: ProjectCategory;
  focusKind?: 'qa' | 'web';
  tags: string[];
  coverImage?: string;
  coverImageAlt?: { es: string; en: string };
  gallery?: ProjectGalleryItem[];
  repoUrl?: string;
  liveUrl?: string;
  repoStatus: 'in_prep' | 'published';
  featured?: boolean;
  status: 'Completado' | 'En Desarrollo' | 'Próximamente';
  architecture: ProjectArchitecture;
}

export interface InterestItemI18n {
  id: string;
  title: { es: string; en: string };
  tag: { es: string; en: string };
  description: { es: string; en: string };
  iconType: 'cat' | 'scifi' | 'gaming' | 'coffee' | 'cinema' | 'tcg' | 'mindset';
  image?: string;
  imageAlt?: { es: string; en: string };
  badge?: { es: string; en: string };
  isSpecial?: boolean;
}

export interface CertificationItemI18n {
  id: string;
  title: string;
  issuer: string;
  tag: { es: string; en: string };
  credentialUrl?: string;
  status: 'Verificada' | 'Pendiente';
  featured?: boolean;
  notes?: { es: string; en: string };
}

export const I18N_PROJECTS: ProjectItemI18n[] = [
  {
    id: 'playwright-framework',
    title: {
      es: 'Framework E2E con Playwright & TypeScript',
      en: 'E2E Framework with Playwright & TypeScript',
    },
    description: {
      es: 'Suite E2E de 12 casos en 4 módulos (Auth, Catálogo, Carrito y Checkout) con arquitectura Page Object Model (POM), ejecución paralela en 11.1s, 0% flaky e integración CI en GitHub Actions.',
      en: '12-case E2E suite across 4 modules (Auth, Catalog, Cart, Checkout) built with Page Object Model (POM), parallel execution in 11.1s, 0% flaky rate, and GitHub Actions CI.',
    },
    category: 'QA Automation',
    tags: ['Playwright', 'TypeScript', 'POM', 'CI/CD', 'GitHub Actions'],
    coverImage: './playwright-report-overview.jpg',
    coverImageAlt: {
      es: 'Reporte HTML de Playwright mostrando 12 pruebas E2E aprobadas en 11.1 segundos sin fallos ni pruebas flaky',
      en: 'Playwright HTML report showing 12 passing E2E tests in 11.1 seconds with 0 failures and 0 flaky tests',
    },
    gallery: [
      {
        src: './playwright-report-overview.jpg',
        alt: {
          es: 'Resumen general del reporte HTML de Playwright: 12/12 pruebas aprobadas en 4 módulos en 11.1s',
          en: 'Playwright HTML report overview: 12/12 passing tests across 4 modules in 11.1s',
        },
        caption: {
          es: 'Resumen de ejecución paralela — 12 casos E2E aprobados (0 fallos, 0% flaky) en 11.1s distribuidos en Auth, Cart, Checkout e Inventory.',
          en: 'Parallel execution summary — 12 E2E cases passed (0 failed, 0% flaky) in 11.1s across Auth, Cart, Checkout, and Inventory.',
        },
      },
      {
        src: './playwright-report-steps.jpg',
        alt: {
          es: 'Detalle paso a paso del test E2E de checkout validando subtotal, impuestos y total en Playwright',
          en: 'Step-by-step Playwright trace of the E2E checkout test validating subtotal, tax, and total',
        },
        caption: {
          es: 'Traza granular de pasos en Checkout E2E — validación de carrito, formulario de envío, cálculo de subtotal/impuestos/total y limpieza final en Worker #7.',
          en: 'Granular step trace in E2E Checkout — validating cart state, shipping form, subtotal/tax/total calculations, and final cleanup on Worker #7.',
        },
      },
    ],
    repoUrl: 'https://github.com/AllanJMZ/Framework-E2E-con-Playwright-TypeScript',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Framework E2E en Playwright + TypeScript estructurado por capas POM, con inyección de fixtures autenticados, selectores resilientes por data-test y evidencia automática publicada en CI.',
        en: 'Playwright + TypeScript E2E framework structured in POM layers, featuring authenticated fixture injection, resilient data-test locators, and automated CI failure artifacts.',
      },
      kpis: {
        es: [
          '12 casos E2E',
          '4 módulos (Auth, Catálogo, Carrito, Checkout)',
          '11.1s en paralelo',
          '0% flaky',
          'CI en GitHub Actions',
        ],
        en: [
          '12 E2E test cases',
          '4 modules (Auth, Catalog, Cart, Checkout)',
          '11.1s parallel run',
          '0% flaky',
          'GitHub Actions CI',
        ],
      },
      layersTitle: {
        es: 'Arquitectura en capas (POM)',
        en: 'Layered Architecture (POM)',
      },
      layers: {
        es: [
          'tests/ — especificaciones limpias y legibles',
          'src/fixtures/pomFixtures.ts — inyección de Page Objects + sesión autenticada',
          'src/pages/ y components/HeaderComponent.ts — encapsulación de locators y acciones',
          'src/data/testData.ts — datos tipados',
        ],
        en: [
          'tests/ — clean, readable E2E specifications',
          'src/fixtures/pomFixtures.ts — Page Object injection + authenticated session fixture',
          'src/pages/ & components/HeaderComponent.ts — locator and action encapsulation',
          'src/data/testData.ts — strictly typed test data',
        ],
      },
      validationTitle: {
        es: 'Decisiones técnicas que demuestran criterio QA',
        en: 'Technical Decisions Demonstrating QA Craft',
      },
      validationFocus: {
        es: [
          'Identificadores estables (data-test) — Los botones y campos se ubican con etiquetas dedicadas para pruebas, evitando que los tests se rompan si cambia el diseño visual o los textos.',
          'Inicio de sesión reutilizable (authenticatedInventoryPage) — La sesión autenticada se prepara y reutiliza para no repetir el login en cada caso, haciendo la suite más rápida y limpia.',
          'Búsqueda acotada por sección (ProductDetailPage) — Al entrar al detalle de un producto, las validaciones buscan únicamente dentro de esa vista para evitar errores de sincronización cuando la pantalla cambia en React.',
          'Evidencia automática ante fallos — Si algún test llega a fallar, se guardan capturas, video, historial paso a paso y un reporte HTML descargable directamente desde GitHub Actions.',
        ],
        en: [
          'Stable test identifiers (data-test) — Buttons and fields use dedicated test attributes so tests keep passing even when visual styling or copy changes.',
          'Reusable authenticated session (authenticatedInventoryPage) — Login state is prepared and reused to avoid repeating login steps in every case, keeping the suite fast and clean.',
          'Section-scoped lookups (ProductDetailPage) — Product detail checks search strictly inside the detail container to prevent timing glitches during dynamic React screen transitions.',
          'Automatic failure evidence — If a test fails, screenshots, video, step-by-step traces, and an HTML report are automatically saved and downloadable from GitHub Actions.',
        ],
      },
      sampleCommand: 'npx playwright test --project=chromium --workers=4',
    },
  },
  {
    id: 'magic-alexa-ecommerce',
    title: {
      es: 'Tienda E-Commerce Full-Stack — MagicCalexa BoliShop',
      en: 'Full-Stack E-Commerce Platform — MagicCalexa BoliShop',
    },
    description: {
      es: 'Proyecto de desarrollo web end-to-end en producción con React 19, TypeScript, Tailwind CSS v4 y Supabase. Incluye catálogo responsive con buscador y filtros, modal con zoom multifoto, panel administrativo (/admin) con carga masiva y cierre de pedido por WhatsApp.',
      en: 'End-to-end web development project in production powered by React 19, TypeScript, Tailwind CSS v4, and Supabase. Includes responsive catalog search & filters, zoomable multi-photo modal, bulk import /admin dashboard, and direct WhatsApp checkout.',
    },
    category: 'Desarrollo Web',
    focusKind: 'web',
    tags: ['React 19', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vite', 'Vercel'],
    coverImage: './magicalexa-admin-products.jpg',
    coverImageAlt: {
      es: 'Panel de administración de MagicCalexa Shop mostrando métricas en vivo, podio de productos más vistos y catálogo editable',
      en: 'MagicCalexa Shop admin dashboard showing live product view metrics, Top-5 podium, and editable catalog',
    },
    gallery: [
      {
        src: './magicalexa-admin-products.jpg',
        alt: {
          es: 'Panel de administración de productos y podio de los más vistos en vivo en MagicCalexa Shop',
          en: 'Products management panel and live most-viewed podium in MagicCalexa Shop',
        },
        caption: {
          es: 'Panel /admin de Productos — métricas en vivo con podio Top 5 de productos más vistos, filtros de ordenamiento y acciones rápidas de edición y carga masiva.',
          en: 'Products /admin panel — live analytics with Top-5 most-viewed podium, sorting filters, and quick CRUD/bulk import actions.',
        },
      },
      {
        src: './magicalexa-admin-bulk.jpg',
        alt: {
          es: 'Módulo de carga masiva de productos por CSV/Excel con control de duplicados en MagicCalexa Shop',
          en: 'Bulk product import module via CSV/Excel with duplicate handling strategies in MagicCalexa Shop',
        },
        caption: {
          es: 'Carga Masiva de Productos — importación desde Excel/CSV con plantilla descargable, detección inteligente de duplicados (actualizar, omitir o crear) y creación automática de categorías.',
          en: 'Bulk Product Import — Excel/CSV import with downloadable template, smart duplicate handling (update, skip, or create), and automatic category creation.',
        },
      },
      {
        src: './magicalexa-admin-carousel.jpg',
        alt: {
          es: 'Selector de artículos destacados para el carrusel de inicio en MagicCalexa Shop',
          en: 'Featured items selector for the homepage carousel in MagicCalexa Shop',
        },
        caption: {
          es: 'Carrusel de Inicio — selección visual de hasta 10 productos destacados para la página principal con atajos rápidos.',
          en: 'Homepage Carousel — visual curation of up to 10 featured products for the storefront landing page with quick selection actions.',
        },
      },
      {
        src: './magicalexa-admin-theme.jpg',
        alt: {
          es: 'Configuración de fondo de tienda, banner superior bilingüe e imagen de colección de temporada con Supabase Storage',
          en: 'Store background, bilingual top banner, and seasonal collection hero configuration backed by Supabase Storage',
        },
        caption: {
          es: 'Personalización en vivo — carga de fondo de tienda, banner promocional bilingüe (ES/EN) e imagen de colección de temporada almacenados en Supabase Storage.',
          en: 'Live Storefront Customization — custom background upload, bilingual promotional banner (ES/EN), and seasonal collection hero backed by Supabase Storage.',
        },
      },
    ],
    repoUrl: 'https://github.com/AllanJMZ/MagicAlexa',
    liveUrl: 'https://magic-alexa.vercel.app',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Aplicación web full-stack enfocada en experiencia de compra, diseño modular por hooks/páginas y backend BaaS con Supabase (PostgreSQL, Auth JWT y Storage), desplegada en producción en Vercel.',
        en: 'Full-stack web application focused on storefront UX, modular page/hook architecture, and Supabase BaaS (PostgreSQL, JWT Auth, and Storage), deployed live on Vercel.',
      },
      layers: {
        es: [
          'src/pages/ — Rutas públicas (Home, Catalog, Shipping) y panel protegido /admin con React Router',
          'src/components/ — ProductCard multifoto, ProductDetailModal con zoom, BulkImportAdmin y BulkPhotosAdmin',
          'src/hooks/ — Estado y lógica de dominio (useSupabase, useProductViews, useFeaturedProducts, useSiteBackground)',
          'src/lib/ — Cliente Supabase (PostgreSQL + Storage), traducción i18next (ES/EN) y checkout vía WhatsApp',
        ],
        en: [
          'src/pages/ — Public storefront routes (Home, Catalog, Shipping) and JWT-protected /admin via React Router',
          'src/components/ — Multi-photo ProductCard, zoom ProductDetailModal, BulkImportAdmin, and BulkPhotosAdmin',
          'src/hooks/ — Domain hooks & state (useSupabase, useProductViews, useFeaturedProducts, useSiteBackground)',
          'src/lib/ — Supabase client (PostgreSQL + Storage), i18next (ES/EN), and WhatsApp checkout builders',
        ],
      },
      validationFocus: {
        es: [
          'Interfaz responsive en React 19 + Tailwind CSS v4 con tema claro/oscuro, bilingüismo i18next y fondo optimizado a 60 FPS',
          'Catálogo dinámico con ordenamiento por vistas/precio, ranking Top 5 en vivo y fallback reactivo en localStorage',
          'Panel /admin autenticado con CRUD completo de catálogo, métodos de envío y carga masiva de productos/fotos',
        ],
        en: [
          'Responsive UI in React 19 + Tailwind CSS v4 supporting light/dark themes, ES/EN i18next, and 60 FPS backgrounds',
          'Dynamic storefront featuring price/view sorting, live Top-5 ranking, and reactive localStorage fallback persistence',
          'JWT-authenticated /admin panel with catalog & shipping CRUD plus bulk CSV and multi-image uploads',
        ],
      },
      sampleCommand: 'npm run build  # tsc -b && vite build -> Vercel',
    },
  },
  {
    id: 'screenglass-dragonglass',
    title: {
      es: 'DragonGlass (Screenglass) — Reflejo y Control Android a PC',
      en: 'DragonGlass (Screenglass) — Android-to-PC Mirroring & Control App',
    },
    description: {
      es: 'Aplicación de escritorio gratuita y open-source para reflejar y controlar teléfonos Android desde Windows en tiempo real (1080p a 60 FPS) por USB o Wi-Fi, con soporte multipantalla, capturas al portapapeles y grabación MP4/MKV sin sobrecargar la CPU.',
      en: 'Free, open-source desktop application to mirror and control Android phones from Windows in real time (1080p @ 60 FPS) over USB or Wi-Fi, featuring multi-device windows, clipboard screenshots, and low-CPU MP4/MKV recording.',
    },
    category: 'Desarrollo Móvil',
    focusKind: 'web',
    tags: ['Python', 'Kotlin', 'PySide6', 'Android', 'ADB', 'H.264'],
    coverImage: './screenglass-preview.jpg',
    coverImageAlt: {
      es: 'Aplicación DragonGlass (Screenglass) reflejando en vivo un teléfono Samsung por Wi-Fi a 56 FPS en Windows con barra de controles',
      en: 'DragonGlass (Screenglass) desktop app mirroring a Samsung Android phone live over Wi-Fi at 56 FPS on Windows with floating controls',
    },
    gallery: [
      {
        src: './screenglass-preview.jpg',
        alt: {
          es: 'Hub multipantalla de DragonGlass junto a la ventana flotante de un Samsung SM-S721B reflejado en tiempo real por Wi-Fi',
          en: 'DragonGlass multi-device hub alongside a floating window mirroring a Samsung SM-S721B over Wi-Fi in real time',
        },
        caption: {
          es: 'DragonGlass en ejecución — hub de dispositivos con auto-proyección USB y ventana flotante en vivo por Wi-Fi (~60 FPS) con controles de grabación MP4, captura, volumen, fijar encima y navegación Android.',
          en: 'DragonGlass in action — multi-device hub with USB auto-mirroring and live Wi-Fi floating window (~60 FPS) featuring MP4 recording, screenshot, volume, pin-on-top, and Android navigation controls.',
        },
      },
      {
        src: './screenglass-android-app.png',
        alt: {
          es: 'Aplicación Android de DragonGlass en Kotlin con selección de conexión Wi-Fi/IP, Cable USB (ADB) o Bluetooth y control con mouse activo',
          en: 'DragonGlass Kotlin Android app showing Wi-Fi/IP, USB Cable (ADB), and Bluetooth connection modes with active mouse control',
        },
        caption: {
          es: 'App cliente Android en Kotlin — selector de modo (Wi-Fi / IP, Cable USB ADB o Bluetooth), activación del servicio de Accesibilidad para control con mouse y estado de transmisión en vivo (1072×2336).',
          en: 'Kotlin Android client app — connection mode selector (Wi-Fi / IP, USB ADB, or Bluetooth), Accessibility service toggle for mouse control, and live streaming status (1072×2336).',
        },
      },
    ],
    repoUrl: 'https://github.com/AllanJMZ/Screenglass',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Sistema cliente-servidor Android (Kotlin) ↔ Windows (Python + PySide6 + PyAV) diseñado con protocolo binario propio, decodificación H.264 de baja latencia e inyección táctil directa por USB o red local.',
        en: 'Android (Kotlin) ↔ Windows (Python + PySide6 + PyAV) client-server mirroring system built with a custom binary protocol, low-latency H.264 decoding, and direct touch control over USB or local Wi-Fi.',
      },
      kpis: {
        es: [
          '1080p @ 60 FPS',
          'USB sin abrir app + Wi-Fi',
          'Control táctil < 5 ms',
          'Multipantalla en Windows',
          'Grabación MP4/MKV sin recodificar',
        ],
        en: [
          '1080p @ 60 FPS',
          'App-less USB + Wi-Fi',
          'Touch control < 5 ms',
          'Multi-device Windows hub',
          'Zero-reencode MP4/MKV recording',
        ],
      },
      layersTitle: {
        es: 'Arquitectura del repositorio (Android + PC)',
        en: 'Repository Architecture (Android + PC)',
      },
      layers: {
        es: [
          'android/ — Cliente Android y motor USB en Kotlin (MediaCodec H.264, MediaProjection, InputManager y DiscoveryBeacon UDP)',
          'pc/screenglass/ui/ — Interfaz de escritorio Windows en Python + PySide6 con hub multipantalla, ventanas flotantes y tema oscuro',
          'pc/screenglass/media/ — Decodificador H.264 de baja latencia y grabador MP4/MKV con PyAV sin recodificación',
          'pc/screenglass/transport/ — Servidores TCP/Bluetooth, automatización ADB y protocolo binario compartido (docs/protocol.md)',
          '.github/workflows/release.yml — Empaquetado portable de DragonGlass.exe con PyInstaller y releases reproducibles',
        ],
        en: [
          'android/ — Kotlin Android client & USB engine (MediaCodec H.264, MediaProjection, InputManager, and UDP DiscoveryBeacon)',
          'pc/screenglass/ui/ — Windows desktop UI in Python + PySide6 with multi-device hub, floating windows, and dark theme',
          'pc/screenglass/media/ — Low-latency H.264 decoder and zero-reencode MP4/MKV recorder powered by PyAV',
          'pc/screenglass/transport/ — TCP/Bluetooth servers, ADB helpers, and shared binary protocol (docs/protocol.md)',
          '.github/workflows/release.yml — Portable DragonGlass.exe packaging with PyInstaller and reproducible GitHub releases',
        ],
      },
      validationTitle: {
        es: 'Funcionalidades y decisiones clave',
        en: 'Key Features & Engineering Highlights',
      },
      validationFocus: {
        es: [
          'Conexión USB inmediata sin abrir apps — Al conectar el teléfono por cable, el motor propio en Kotlin proyecta la pantalla automáticamente con baja latencia y respuesta táctil instantánea.',
          'Modo Wi-Fi con detección automática — Encuentra el teléfono en la misma red local sin configuraciones manuales y permite controlarlo directamente con el mouse y teclado de la PC.',
          'Multipantalla con controles rápidos — Abre uno o varios dispositivos en ventanas flotantes independientes con botones para grabar, copiar capturas al portapapeles (Ctrl+C), ajustar volumen o fijar siempre encima.',
          'Grabación ligera sin pérdida de calidad — Guarda el flujo de video H.264 directo a MP4 fragmentado (resistente a desconexiones) o MKV consumiendo muy poca CPU.',
        ],
        en: [
          'Plug-and-play USB mirroring — Connecting a phone via USB automatically projects its screen via a custom Kotlin engine with low latency and instant touch response.',
          'Auto-discovered Wi-Fi mode — Detects phones on the local network automatically with no manual setup and lets you control them using your PC mouse and keyboard.',
          'Multi-device hub with quick controls — Opens one or more phones in independent floating windows with one-click recording, clipboard screenshots (Ctrl+C), volume, and always-on-top controls.',
          'Lightweight lossless recording — Remuxes the H.264 stream directly into crash-safe fragmented MP4 or MKV files with minimal CPU overhead.',
        ],
      },
      sampleCommand: 'python -m screenglass',
    },
  },
  {
    id: 'servicios-dentales-web',
    title: {
      es: 'Sitio Web Clínica de Servicios Dentales',
      en: 'Dental Clinic Services Web Platform',
    },
    description: {
      es: 'Sitio web multipágina para clínica dental construido sin frameworks externos con HTML5, CSS3/SCSS y JavaScript Vanilla modular (ES Modules). Incluye catálogo de 7 tratamientos con buscador y filtros, blog informativo y formulario de citas con preselección automática y borrador en localStorage.',
      en: 'Multi-page dental clinic website built without external frameworks using HTML5, CSS3/SCSS, and modular Vanilla JavaScript (ES Modules). Features a 7-treatment searchable catalog, filterable dental blog, and an appointment form with automatic service pre-selection and localStorage draft recovery.',
    },
    category: 'Desarrollo Web',
    focusKind: 'web',
    tags: ['HTML5', 'CSS3 / SCSS', 'JavaScript ES6+', 'ES Modules', 'LocalStorage', 'GitHub Pages'],
    coverImage: './dental-servicios.jpg',
    coverImageAlt: {
      es: 'Catálogo interactivo de Nuestros Servicios Dentales con buscador, filtros por categoría y tarjetas de tratamientos',
      en: 'Interactive Dental Services catalog with live search, category filter pills, and treatment cards',
    },
    gallery: [
      {
        src: './dental-servicios.jpg',
        alt: {
          es: 'Catálogo de 7 tratamientos dentales con buscador y filtros (Preventiva, Rehabilitación, Estética y Cirugía)',
          en: 'Catalog of 7 dental treatments with search bar and category filters (Preventive, Rehabilitation, Aesthetic, Surgery)',
        },
        caption: {
          es: 'Catálogo de Servicios — 7 tratamientos con buscador en tiempo real, filtros por especialidad (Preventiva, Rehabilitación, Estética y Cirugía), costos, tiempo de recuperación y botón directo para agendar.',
          en: 'Services Catalog — 7 treatments with real-time search, specialty filters (Preventive, Rehabilitation, Aesthetic, Surgery), pricing, recovery times, and direct booking actions.',
        },
      },
      {
        src: './dental-inicio.jpg',
        alt: {
          es: 'Página de inicio del sitio Servicios Dentales mostrando tratamientos destacados con precios y enlace para agendar',
          en: 'Dental Services homepage highlighting featured treatments with pricing and booking links',
        },
        caption: {
          es: 'Página de Inicio — vista rápida de tratamientos destacados (Limpieza dental, Caries y Prótesis) con enlaces directos que preseleccionan el servicio en el formulario de contacto.',
          en: 'Homepage — featured treatments overview (Dental Cleaning, Cavities, Prosthetics) with direct booking links that pre-select the treatment on the contact form.',
        },
      },
      {
        src: './dental-blog.jpg',
        alt: {
          es: 'Sección Nuestro Blog con buscador, filtros de Higiene y Estética y artículos educativos de cuidado dental',
          en: 'Dental Blog section with search input, Hygiene and Aesthetics filters, and educational articles',
        },
        caption: {
          es: 'Blog educativo — artículos de cuidado e higiene dental con tiempo de lectura, buscador interno, filtros por tema (Higiene y Estética) y vista de lectura completa.',
          en: 'Educational Blog — dental care articles with reading time metadata, search bar, topic filters (Hygiene & Aesthetics), and full-article reader.',
        },
      },
      {
        src: './dental-contacto.png',
        alt: {
          es: 'Formulario de contacto y agenda de consulta con selector dinámico de servicio y validación en tiempo real',
          en: 'Appointment & contact form with dynamic service selector and real-time validation',
        },
        caption: {
          es: 'Formulario de Contacto — selector poblado dinámicamente desde el catálogo, preselección automática vía URL, validación en vivo y guardado de borrador en localStorage.',
          en: 'Contact Form — dynamically populated service selector, automatic URL pre-selection, real-time validation, and automatic localStorage draft persistence.',
        },
      },
    ],
    repoUrl: 'https://github.com/AllanJMZ/Servicios-Dentales',
    liveUrl: 'https://allanjmz.github.io/Servicios-Dentales/index.html',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Sitio web estático y ligero desarrollado con HTML5 semántico, hojas de estilo dedicadas en CSS3/SCSS y JavaScript Vanilla moderno (ES Modules + verificación de tipos con @ts-check e importaciones dinámicas por página), desplegado en GitHub Pages.',
        en: 'Lightweight static website built with semantic HTML5, modular CSS3/SCSS stylesheets, and modern Vanilla JavaScript (ES Modules + @ts-check JSDoc typing and per-page dynamic imports), deployed live on GitHub Pages.',
      },
      kpis: {
        es: [
          '5 páginas (Inicio, Nosotros, Servicios, Blog, Contacto)',
          '7 tratamientos filtrables',
          '0 frameworks (Vanilla JS + ES Modules)',
          'Validación en vivo + borrador localStorage',
          'Publicado en GitHub Pages',
        ],
        en: [
          '5 pages (Home, About, Services, Blog, Contact)',
          '7 filterable treatments',
          'Zero frameworks (Vanilla JS + ES Modules)',
          'Live validation + localStorage draft',
          'Live on GitHub Pages',
        ],
      },
      layersTitle: {
        es: 'Arquitectura del sitio (HTML5 + CSS3/SCSS + JS Modular)',
        en: 'Site Architecture (HTML5 + CSS3/SCSS + Modular JS)',
      },
      layers: {
        es: [
          'index.html, nosotros.html, servicios.html, blog.html y contacto.html — Vistas semánticas multipágina sin dependencias externas',
          'js/main.js y js/components/layout.js — Punto de entrada con carga dinámica (import()) por página y barra/pie compartidos',
          'js/data/services.js y js/data/blog.js — Fuente única de datos para los 7 tratamientos y artículos del blog',
          'js/pages/ (home, servicios, blog, contacto) — Lógica modular con @ts-check para búsqueda, filtros, validación y borradores',
          'css/ (style, Servicios, blog, contacto, nosotros + Flaticon/IcoFont) — Estilos por vista e iconografía dedicada',
        ],
        en: [
          'index.html, nosotros.html, servicios.html, blog.html & contacto.html — Semantic multi-page views with zero external runtime dependencies',
          'js/main.js & js/components/layout.js — Entry point using dynamic per-page import() loading and shared navbar/footer layout',
          'js/data/services.js & js/data/blog.js — Single source of truth for all 7 dental treatments and blog articles',
          'js/pages/ (home, servicios, blog, contacto) — Modular @ts-check controllers handling search, filters, validation, and drafts',
          'css/ (style, Servicios, blog, contacto, nosotros + Flaticon/IcoFont) — Page-scoped stylesheets and dedicated icon packs',
        ],
      },
      validationTitle: {
        es: 'Funcionalidades y decisiones técnicas clave',
        en: 'Key Features & Technical Decisions',
      },
      validationFocus: {
        es: [
          'Sin frameworks pesados ni bundler — Funciona directamente en el navegador con ES Modules nativos, logrando carga instantánea y mantenimiento sencillo.',
          'Carga bajo demanda por vista — Cada página solo descarga el módulo JavaScript que necesita mediante import() dinámico según data-page.',
          'Flujo inteligente para agendar cita — Al pulsar "Agendar" en cualquier tratamiento, el formulario de contacto abre con ese servicio ya preseleccionado desde la URL.',
          'Experiencia segura al llenar el formulario — Valida campos en tiempo real y respalda automáticamente lo que escribe el paciente en localStorage para no perder su mensaje.',
        ],
        en: [
          'Zero heavy frameworks or build step — Runs natively in the browser via standard ES Modules for fast load times and clean maintainability.',
          'On-demand per-page code loading — Each page dynamically imports only its own JavaScript controller based on its data-page attribute.',
          'Smart appointment booking flow — Clicking "Book" on any treatment card automatically pre-selects that service via URL parameters in the contact form.',
          'Resilient form experience — Validates inputs in real time and automatically backs up form drafts in localStorage so visitors never lose their message.',
        ],
      },
      sampleCommand: 'https://allanjmz.github.io/Servicios-Dentales/index.html',
    },
  },
  {
    id: 'casa-bonita-web',
    title: {
      es: 'Sitio Web Restaurante Mexicano — Casa Bonita',
      en: 'Mexican Restaurant Web Platform — Casa Bonita',
    },
    description: {
      es: 'Sitio web multipágina y tienda en línea para restaurante de cocina mexicana tradicional sin frameworks externos (HTML5, CSS3 modular y JavaScript ES6+). Incluye menú filtrable de 10 platillos, carrito persistente en localStorage con checkout y folio, reseñas dinámicas con estrellas y galería con lightbox.',
      en: 'Multi-page website and online ordering platform for a traditional Mexican restaurant built with zero external frameworks (HTML5, modular CSS3, and ES6+ Vanilla JS). Features a searchable 10-dish menu, persistent localStorage cart & checkout with order folio, dynamic star reviews, and a lightbox gallery.',
    },
    category: 'Desarrollo Web',
    focusKind: 'web',
    tags: ['HTML5', 'CSS3', 'JavaScript ES6+', 'ES Modules', 'LocalStorage', 'GitHub Pages'],
    coverImage: './casa-bonita-inicio.jpg',
    coverImageAlt: {
      es: 'Página de inicio de Casa Bonita Cocina Mexicana mostrando hero principal, propuesta de valor y sección Nuestra Esencia',
      en: 'Casa Bonita Mexican Kitchen homepage showing hero banner, value proposition highlights, and brand story',
    },
    gallery: [
      {
        src: './casa-bonita-inicio.jpg',
        alt: {
          es: 'Página de inicio de Casa Bonita con hero "Sabores auténticos de México en cada platillo", beneficios de envío gratis y sección Nuestra Esencia',
          en: 'Casa Bonita homepage featuring the main hero, free delivery highlights, and the restaurant story section',
        },
        caption: {
          es: 'Inicio — hero editorial, barra superior con mini-carrito global, beneficios de servicio (envío gratis desde $200) y sección Nuestra Esencia.',
          en: 'Homepage — editorial hero, global header with mini-cart badge, free shipping highlights ($200+ MXN), and brand essence section.',
        },
      },
      {
        src: './casa-bonita-menu.jpg',
        alt: {
          es: 'Menú interactivo de Casa Bonita con buscador en tiempo real, filtros por categoría, ordenamiento y botones Añadir al carrito',
          en: 'Casa Bonita interactive menu with real-time search, category filter pills, sorting, and Add to Cart actions',
        },
        caption: {
          es: 'Nuestro Menú — catálogo de 10 platillos con buscador en vivo, filtros (Platos Fuertes, Antojitos, Entradas), ordenamiento y adición directa al carrito persistente.',
          en: 'Interactive Menu — 10-dish catalog with live search, category filters (Main Courses, Street Food, Starters), sorting, and one-click cart additions.',
        },
      },
      {
        src: './casa-bonita-resenas.jpg',
        alt: {
          es: 'Sección Reseñas de Casa Bonita con promedio 4.7 estrellas, filtros por calificación y formulario para publicar nuevas reseñas',
          en: 'Casa Bonita Reviews page displaying 4.7-star average rating, star filters, and an interactive form to publish new reviews',
        },
        caption: {
          es: 'Reseñas dinámicas — promedio automático de calificación (4.7★), filtros por estrellas y formulario interactivo que persiste nuevas reseñas en localStorage.',
          en: 'Dynamic Reviews — auto-calculated star average (4.7★), rating filters, and an interactive form persisting new diner reviews to localStorage.',
        },
      },
      {
        src: './casa-bonita-nosotros.jpg',
        alt: {
          es: 'Página Sobre Casa Bonita con Misión, Visión, valores del restaurante y acceso a la galería fotográfica',
          en: 'About Casa Bonita page presenting Mission, Vision, restaurant values, and photo gallery',
        },
        caption: {
          es: 'Nosotros — historia desde 1977, Misión y Visión, pilares de valor (Origen Local, Recetas de Familia, Hospitalidad) y galería interactiva con lightbox.',
          en: 'About Us — heritage since 1977, Mission & Vision, core values (Local Origin, Family Recipes, Hospitality), and an interactive lightbox gallery.',
        },
      },
      {
        src: './casa-bonita-contacto.jpg',
        alt: {
          es: 'Página Contáctanos de Casa Bonita con tarjeta de ubicación/horarios y formulario validado con contador de 500 caracteres',
          en: 'Casa Bonita Contact page featuring location/hours card and a validated form with a 500-character counter',
        },
        caption: {
          es: 'Contacto y Reservaciones — datos del restaurante y formulario con validación en vivo de nombre, correo, teléfono, motivo y contador de caracteres (500 máx.).',
          en: 'Contact & Reservations — restaurant info card alongside a live-validated form for name, email, phone, inquiry reason, and 500-char counter.',
        },
      },
    ],
    repoUrl: 'https://github.com/AllanJMZ/Proyecto-Final---Casa-Bonita',
    liveUrl: 'https://allanjmz.github.io/Proyecto-Final---Casa-Bonita/',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Aplicación web multipágina construida con HTML5 semántico, CSS3 modular por vista y JavaScript Vanilla (ES Modules sin dependencias externas), con estado compartido en localStorage para carrito, checkout con folio y reseñas, desplegada en GitHub Pages.',
        en: 'Multi-page web application built with semantic HTML5, view-scoped modular CSS3, and Vanilla JavaScript (zero-dependency ES Modules), featuring shared localStorage persistence for cart, checkout folio generation, and reviews, live on GitHub Pages.',
      },
      kpis: {
        es: [
          '6 páginas (Inicio, Menú, Nosotros, Reseñas, Contacto, Carrito)',
          '10 platillos con búsqueda, filtros y ordenamiento',
          'Carrito + checkout con envío gratis ($200+) y folio',
          'Reseñas dinámicas + Lightbox + Toasts',
          '0 frameworks (ES Modules en GitHub Pages)',
        ],
        en: [
          '6 pages (Home, Menu, About, Reviews, Contact, Cart)',
          '10 dishes with live search, filters & sorting',
          'Cart + checkout with free delivery ($200+) & folio',
          'Dynamic reviews + Lightbox + Toasts',
          'Zero frameworks (ES Modules on GitHub Pages)',
        ],
      },
      layersTitle: {
        es: 'Arquitectura del proyecto (HTML5 + CSS3 + ES Modules)',
        en: 'Project Architecture (HTML5 + CSS3 + ES Modules)',
      },
      layers: {
        es: [
          'index.html y pages/ (menu, nosotros, resenas, contacto, carrito) — Estructura semántica multipágina con rutas relativas compatibles con GitHub Pages',
          'js/main.js y js/layout.js — Punto de entrada modular e inyección compartida de header, navegación activa y footer',
          'js/data.js y js/menu.js — Catálogo centralizado de platillos, reseñas iniciales, búsqueda en vivo, filtros y ordenamiento',
          'js/cart.js — Mini-carrito global persistente en localStorage, ajuste de cantidades, envío gratis desde $200 y checkout con folio #CB-XXXX',
          'js/reviews.js, js/contact.js y js/ui.js — Cálculo de promedio/reseñas, validación en tiempo real, toasts, scroll-reveal y lightbox',
          'css/ (base, components y hojas por vista) — Sistema de variables, tipografía, tarjetas y diseño responsivo con menú móvil',
        ],
        en: [
          'index.html & pages/ (menu, nosotros, resenas, contacto, carrito) — Semantic multi-page views with GitHub Pages-safe relative routing',
          'js/main.js & js/layout.js — Modular entry point plus shared header, active nav indicator, and footer injection',
          'js/data.js & js/menu.js — Centralized dish catalog, initial reviews, real-time search, category filters, and sorting',
          'js/cart.js — Global localStorage mini-cart, quantity controls, automatic $200+ free shipping, and checkout confirmation with #CB-XXXX folio',
          'js/reviews.js, js/contact.js & js/ui.js — Dynamic review ratings, live form validation, toast notifications, scroll-reveal, and lightbox',
          'css/ (base, components & page-scoped stylesheets) — Design variables, responsive cards, mini-cart styling, and mobile navigation',
        ],
      },
      validationTitle: {
        es: 'Funcionalidades y decisiones técnicas clave',
        en: 'Key Features & Technical Decisions',
      },
      validationFocus: {
        es: [
          'Carrito persistente y checkout completo — Mini-carrito sincronizado en todas las vistas, controles +/−, cálculo automático de envío gratis a partir de $200, validación de pago y generación de folio.',
          'Catálogo interactivo sin dependencias — Filtrado instantáneo por categoría, búsqueda de platillos y ordenamiento por destacados, precio o nombre usando módulos ES6 nativos.',
          'Reseñas y comunidad en vivo — Recálculo automático del promedio de estrellas, filtros por calificación y publicación inmediata de nuevas reseñas guardadas en localStorage.',
          'Experiencia cuidada de punta a punta — Validación en tiempo real en Contacto con contador de 500 caracteres, notificaciones toast, animaciones al scroll y galería con lightbox.',
        ],
        en: [
          'Persistent cart & full checkout flow — Mini-cart synchronized across all pages, +/− quantity controls, automatic $200+ free shipping, payment validation, and confirmation folio.',
          'Zero-dependency interactive menu — Instant category filtering, dish search, and sorting by featured, price, or name built with native ES6 modules.',
          'Live diner reviews — Automatic star-average recalculation, rating filter pills, and instant publishing of new reviews persisted in localStorage.',
          'Polished UX end-to-end — Live Contact form validation with 500-character counter, toast feedback, scroll-reveal transitions, and a photo lightbox gallery.',
        ],
      },
      sampleCommand: 'https://allanjmz.github.io/Proyecto-Final---Casa-Bonita/',
    },
  },
  {
    id: 'cypress-e2e-saucedemo',
    title: {
      es: 'Automatización E2E en SauceDemo con Cypress & POM',
      en: 'SauceDemo E2E Automation with Cypress & POM',
    },
    description: {
      es: 'Suite E2E de 7 pruebas en 2 specs (Login y Carrito/Checkout) sobre SauceDemo usando Cypress 15 con patrón Page Object Model (POM), fixtures JSON, comandos personalizados (cy.login) e integración continua en GitHub Actions. Incluye videos de ejecución real.',
      en: '7-test E2E suite across 2 specs (Login and Cart/Checkout) on SauceDemo built with Cypress 15 using Page Object Model (POM), JSON fixtures, custom commands (cy.login), and GitHub Actions CI. Includes real test execution videos.',
    },
    category: 'QA Automation',
    tags: ['Cypress', 'JavaScript', 'POM', 'E2E Testing', 'GitHub Actions'],
    coverImage: './cypress-results.png',
    coverImageAlt: {
      es: 'Salida de terminal de Cypress mostrando 7 de 7 pruebas aprobadas en 7 segundos en checkout-sauce.cy.js y login-sauce.cy.js',
      en: 'Cypress CLI summary showing 7 out of 7 passing E2E tests in 7 seconds across checkout-sauce.cy.js and login-sauce.cy.js',
    },
    gallery: [
      {
        src: './cypress-results.png',
        mediaType: 'image',
        alt: {
          es: 'Resumen de ejecución headless de Cypress: 7/7 pruebas aprobadas en 7 segundos (0 fallos)',
          en: 'Cypress headless run summary: 7/7 passing tests in 7 seconds (0 failures)',
        },
        caption: {
          es: 'Ejecución headless completa — 7/7 pruebas aprobadas en 7 segundos (checkout-sauce.cy.js: 3/3 en 4s y login-sauce.cy.js: 4/4 en 2s).',
          en: 'Full headless test run — 7/7 passing tests in 7 seconds (checkout-sauce.cy.js: 3/3 in 4s and login-sauce.cy.js: 4/4 in 2s).',
        },
      },
      {
        src: './cypress-login-sauce.mp4',
        mediaType: 'video',
        thumbLabel: {
          es: 'Login MP4',
          en: 'Login MP4',
        },
        alt: {
          es: 'Video de ejecución de Cypress para la suite login-sauce.cy.js validando login exitoso, usuario bloqueado, credenciales inválidas y campos vacíos',
          en: 'Cypress execution video for login-sauce.cy.js verifying valid login, locked user, invalid credentials, and empty form validation',
        },
        caption: {
          es: 'Video de ejecución (login-sauce.cy.js) — 4 casos: inicio de sesión válido (6 productos visibles), usuario bloqueado (locked_out_user), credenciales inválidas y campos vacíos.',
          en: 'Execution video (login-sauce.cy.js) — 4 test cases: valid login (6 products visible), locked-out user, invalid credentials, and empty fields error handling.',
        },
      },
      {
        src: './cypress-checkout-sauce.mp4',
        mediaType: 'video',
        thumbLabel: {
          es: 'Checkout MP4',
          en: 'Checkout MP4',
        },
        alt: {
          es: 'Video de ejecución de Cypress para la suite checkout-sauce.cy.js cubriendo carrito, eliminación de producto y compra completa E2E',
          en: 'Cypress execution video for checkout-sauce.cy.js covering cart verification, product removal, and full end-to-end checkout flow',
        },
        caption: {
          es: 'Video de ejecución (checkout-sauce.cy.js) — 3 casos: agregar producto y verificar precio/badge en carrito, eliminar producto y completar flujo de compra hasta confirmación final.',
          en: 'Execution video (checkout-sauce.cy.js) — 3 test cases: adding a product & asserting cart price/badge, removing items, and completing E2E checkout through final confirmation.',
        },
      },
    ],
    repoUrl: 'https://github.com/AllanJMZ/Cypress_automatizacion',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Framework E2E en Cypress 15 + JavaScript estructurado con Page Object Model (4 Page Objects dedicados), selectores estables data-test, fixtures desacoplados y pipeline CI en GitHub Actions con captura automática de evidencia ante fallos.',
        en: 'Cypress 15 + JavaScript E2E framework built with Page Object Model (4 dedicated Page Objects), resilient data-test selectors, externalized JSON fixtures, and a GitHub Actions CI workflow with automated failure screenshots.',
      },
      kpis: {
        es: [
          '7 pruebas E2E aprobadas (100%)',
          '2 specs (Login + Carrito/Checkout)',
          '7 segundos en modo headless',
          '4 Page Objects (POM) + cy.login',
          'CI en GitHub Actions',
        ],
        en: [
          '7 E2E tests passing (100%)',
          '2 specs (Login + Cart/Checkout)',
          '7s full headless run',
          '4 Page Objects (POM) + cy.login',
          'GitHub Actions CI',
        ],
      },
      layersTitle: {
        es: 'Arquitectura en capas (Cypress POM)',
        en: 'Layered Architecture (Cypress POM)',
      },
      layers: {
        es: [
          'cypress/e2e/ — Specs independientes (login-sauce.cy.js y checkout-sauce.cy.js) con aserciones de negocio claras',
          'cypress/pages/ — 4 Page Objects (LoginPage, InventoryPage, CartPage y CheckoutPage) encapsulando selectores data-test',
          'cypress/fixtures/ — Datos desacoplados (users.json y checkout.json) para escenarios positivos y negativos',
          'cypress/support/commands.js — Comando personalizado cy.login delegando a LoginPage sin duplicar selectores',
          'cypress.config.js y .github/workflows/cypress.yml — Base URL/viewport centralizados y ejecución CI automática por push/PR',
        ],
        en: [
          'cypress/e2e/ — Independent specs (login-sauce.cy.js & checkout-sauce.cy.js) with readable business assertions',
          'cypress/pages/ — 4 Page Objects (LoginPage, InventoryPage, CartPage & CheckoutPage) encapsulating data-test locators',
          'cypress/fixtures/ — Decoupled test data (users.json & checkout.json) for happy-path and negative scenarios',
          'cypress/support/commands.js — Custom cy.login command delegating to LoginPage without duplicating selectors',
          'cypress.config.js & .github/workflows/cypress.yml — Centralized baseUrl/viewport plus automated CI runs on push/PR',
        ],
      },
      validationTitle: {
        es: 'Decisiones técnicas y cobertura QA',
        en: 'Technical Decisions & QA Coverage',
      },
      validationFocus: {
        es: [
          'Selectores resilientes por data-test — Toda interacción en los 4 Page Objects apunta a atributos dedicados para evitar fragilidad ante cambios de CSS o textos.',
          'Reutilización limpia con cy.login — El comando personalizado encapsula el inicio de sesión en beforeEach delegando a LoginPage, manteniendo los specs cortos y mantenibles.',
          'Aserciones acotadas con .within() — En inventario se valida nombre, precio y botón estrictamente dentro de la tarjeta del producto objetivo.',
          'Evidencia reproducible y CI continuo — Videos MP4 de la ejecución real en Cypress más pipeline en GitHub Actions con subida automática de capturas si ocurre un fallo.',
        ],
        en: [
          'Resilient data-test locators — Every interaction across the 4 Page Objects targets dedicated test attributes to resist styling or copy refactors.',
          'Clean reuse via cy.login — Custom Cypress command wraps authentication in beforeEach by delegating directly to LoginPage without duplicating selectors.',
          'Scoped assertions with .within() — Inventory checks assert product name, price, and add-to-cart action strictly inside the target product card.',
          'Reproducible evidence & CI — Real MP4 execution videos alongside a GitHub Actions workflow that uploads screenshots automatically on failure.',
        ],
      },
      sampleCommand: 'npm test  # cypress run (7/7 specs passed in 7s)',
    },
  },
  {
    id: 'appium-mobile',
    title: {
      es: 'Framework de Automatización Móvil con Appium',
      en: 'Mobile Test Automation Framework with Appium',
    },
    description: {
      es: 'Suite de pruebas automatizadas para aplicaciones móviles Android e iOS. Inspección de elementos dinámicos, control de emuladores y captura de trazas Logcat.',
      en: 'Automated test suite for Android and iOS mobile applications. Dynamic UI element inspection, emulator orchestration, and Logcat trace analysis.',
    },
    category: 'Mobile Testing',
    tags: ['Appium', 'Android/iOS', 'Java', 'Logcat', 'Mobile E2E'],
    repoUrl: 'https://github.com/AllanJMZ/Framework-E2E-con-Playwright-TypeScript',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Framework móvil multiplataforma orientado a pruebas funcionales en dispositivos reales y emuladores Android/iOS con diagnóstico de logs.',
        en: 'Cross-platform mobile framework for functional verification on Android/iOS emulators and real devices with structured log diagnostics.',
      },
      layers: {
        es: [
          'drivers/ — Factory de capabilities para UiAutomator2 (Android) y XCUITest (iOS)',
          'screens/ — Screen Object Model con gestos táctiles, scroll y manejo de permisos nativos',
          'utils/ — Captura de trazas ADB Logcat y screenshots al fallar un caso',
          'testng.xml — Orquestación de suites por plataforma y dispositivo objetivo',
        ],
        en: [
          'drivers/ — Capability factory for UiAutomator2 (Android) and XCUITest (iOS)',
          'screens/ — Screen Object Model covering touch gestures, scrolling, and native permissions',
          'utils/ — ADB Logcat trace capture and failure screenshot hooks',
          'testng.xml — Suite orchestration per target platform and device profile',
        ],
      },
      validationFocus: {
        es: [
          'Inspección de jerarquías nativas e híbridas (WebView / context switching)',
          'Verificación de estados de red, rotación de pantalla e interrupciones',
          'Correlación de fallos visuales con excepciones registradas en Logcat',
        ],
        en: [
          'Native and hybrid UI hierarchy inspection (WebView / context switching)',
          'Network state transitions, orientation changes, and interruption resilience',
          'Correlating UI failures with exceptions captured in ADB Logcat',
        ],
      },
      sampleCommand: 'mvn test -DsuiteXmlFile=testng-android.xml -Dplatform=Android',
    },
  },
  {
    id: 'api-rest-karate',
    title: {
      es: 'Suite de Validación de APIs REST & Backend',
      en: 'REST API & Backend Validation Suite',
    },
    description: {
      es: 'Validación automatizada de endpoints RESTful: esquemas JSON, status codes, tiempos de respuesta, autenticación por tokens y aserciones de base de datos SQL.',
      en: 'Automated validation of RESTful endpoints: JSON schemas, HTTP status codes, response times, bearer token auth, and relational SQL database assertions.',
    },
    category: 'API & Backend',
    tags: ['Postman', 'Karate Framework', 'REST APIs', 'SQL', 'JSON Schema'],
    repoUrl: 'https://github.com/AllanJMZ/Framework-E2E-con-Playwright-TypeScript',
    repoStatus: 'published',
    featured: true,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Estrategia de pruebas de contrato, negocio y persistencia en capa API utilizando escenarios BDD en Karate, colecciones Postman y verificación SQL.',
        en: 'Contract, business-logic, and persistence testing strategy at the API layer combining Karate BDD scenarios, Postman collections, and SQL checks.',
      },
      layers: {
        es: [
          'features/ — Escenarios Gherkin reutilizables con autenticación Bearer/OAuth encapsulada',
          'schemas/ — Contratos JSON Schema para validar tipos, campos obligatorios y nulos',
          'data/ — Payloads dinámicos para casos positivos, límites y negativos (400/401/404/422)',
          'db/ — Validación cruzada contra MySQL / Oracle DB para confirmar integridad de registros',
        ],
        en: [
          'features/ — Reusable Gherkin scenarios with encapsulated Bearer/OAuth auth',
          'schemas/ — JSON Schema contracts enforcing types, required keys, and nullability',
          'data/ — Dynamic payloads covering happy paths, boundaries, and negative cases (4xx)',
          'db/ — Cross-checks against MySQL / Oracle DB to confirm persisted state integrity',
        ],
      },
      validationFocus: {
        es: [
          'Validación estricta de estructura JSON, headers y códigos HTTP esperados',
          'Pruebas encadenadas (POST -> GET -> PATCH -> DELETE) con limpieza de datos',
          'Verificación de tiempos de respuesta (SLA) y consistencia directa en base de datos',
        ],
        en: [
          'Strict validation of JSON shape, headers, and expected HTTP status codes',
          'Chained CRUD flows (POST -> GET -> PATCH -> DELETE) with test-data cleanup',
          'Response-time threshold checks (SLA) and direct SQL persistence verification',
        ],
      },
      sampleCommand: 'mvn test -Dtest=ApiRegressionRunner -Dkarate.env=qa',
    },
  },
  {
    id: 'selenium-testng',
    title: {
      es: 'Framework de Pruebas Web con Selenium & Java',
      en: 'Web Automation Framework with Selenium & Java',
    },
    description: {
      es: 'Suite de regresión automatizada implementando Selenium WebDriver y TestNG, con parametrización de datos y aserciones robustas para flujos críticos.',
      en: 'Automated regression suite implementing Selenium WebDriver and TestNG, with data-driven parametrization and robust assertions for critical user journeys.',
    },
    category: 'QA Automation',
    tags: ['Selenium WebDriver', 'Java', 'TestNG', 'Data-Driven'],
    repoStatus: 'in_prep',
    featured: false,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Framework clásico enterprise en Java + Selenium 4 orientado a regresión determinista con separación estricta entre datos de prueba, páginas y runners.',
        en: 'Classic enterprise Java + Selenium 4 framework focused on deterministic regression with clean separation between test data, page objects, and runners.',
      },
      layers: {
        es: [
          'base/ — Gestión thread-safe de WebDriver (ThreadLocal) y esperas explícitas FluentWait',
          'pages/ — Page Objects desacoplados con métodos de acción encadenables',
          'providers/ — DataProviders de TestNG alimentados por matrices CSV/JSON',
          'listeners/ — Listeners de TestNG para reportes, reintentos controlados y evidencias',
        ],
        en: [
          'base/ — Thread-safe WebDriver lifecycle (ThreadLocal) and explicit FluentWait helpers',
          'pages/ — Decoupled Page Objects exposing composable user-journey actions',
          'providers/ — TestNG DataProviders fed by external CSV/JSON test matrices',
          'listeners/ — TestNG listeners for reporting, controlled retries, and failure captures',
        ],
      },
      validationFocus: {
        es: [
          'Flujos críticos data-driven con combinaciones válidas, bordes y mensajes de error',
          'Aislamiento de sesiones para ejecución paralela segura en TestNG',
          'Trazabilidad clara por caso de prueba para auditoría de regresión',
        ],
        en: [
          'Data-driven critical paths covering valid inputs, boundaries, and error handling',
          'Session isolation enabling safe parallel execution in TestNG',
          'Clear per-case traceability for regression sign-off',
        ],
      },
      sampleCommand: 'mvn clean test -DsuiteXmlFile=regression-testng.xml',
    },
  },
  {
    id: 'unam-ecommerce-qa',
    title: {
      es: 'Plataforma E-Commerce UNAM & Control de Calidad',
      en: 'UNAM E-Commerce Platform & QA Quality Control',
    },
    description: {
      es: 'Desarrollo de módulos interactivos web y ejecución de matrices de pruebas funcionales para el sistema de comercio electrónico de librerías UNAM.',
      en: 'Interactive web module development and execution of functional test matrices for the UNAM online bookstores e-commerce platform.',
    },
    category: 'Desarrollo Web',
    tags: ['JavaScript', 'MySQL', 'Pruebas Funcionales', 'UNAM'],
    repoStatus: 'in_prep',
    featured: false,
    status: 'Completado',
    architecture: {
      summary: {
        es: 'Combinación de implementación web transaccional y aseguramiento de calidad funcional sobre catálogo, carrito, checkout y consistencia en MySQL.',
        en: 'Combined transactional web implementation and functional QA coverage across catalog search, cart state, checkout rules, and MySQL integrity.',
      },
      layers: {
        es: [
          'frontend/ — Módulos interactivos en JavaScript para búsqueda, filtros y carrito',
          'database/ — Consultas y validaciones de stock, precios y órdenes en MySQL',
          'qa-matrices/ — Casos de prueba funcionales (STLC), criterios de aceptación y evidencia',
          'bug-tracking/ — Registro de defectos con pasos reproducibles, severidad y causa raíz',
        ],
        en: [
          'frontend/ — Interactive JavaScript modules for catalog search, filters, and cart',
          'database/ — MySQL queries validating stock levels, pricing, and order persistence',
          'qa-matrices/ — Functional STLC test matrices, acceptance criteria, and test evidence',
          'bug-tracking/ — Defect reports with reproducible steps, severity, and root-cause notes',
        ],
      },
      validationFocus: {
        es: [
          'Cálculo correcto de subtotales, descuentos y disponibilidad de inventario en compra',
          'Pruebas de regresión tras cambios en módulos de catálogo y flujo de pedido',
          'Validación de entradas de usuario y consistencia relacional en MySQL',
        ],
        en: [
          'Accurate subtotal, discount, and inventory checks throughout checkout',
          'Regression verification after catalog and order-flow updates',
          'User-input validation and relational consistency checks in MySQL',
        ],
      },
      sampleCommand: 'STLC: Diseño de matriz funcional + validación SQL en MySQL',
    },
  },
];

export const I18N_INTERESTS: InterestItemI18n[] = [
  {
    id: 'cat-qa',
    title: {
      es: 'Michi Elegante (QA & Chief Officer)',
      en: 'Fancy Cat (QA & Chief Officer)',
    },
    tag: {
      es: 'Compañero Dev',
      en: 'Dev Companion',
    },
    description: {
      es: 'Mi supervisor felino de código en traje de gala. Cero tolerancia a los errores en producción, máxima elegancia y encargado oficial de supervisar los builds.',
      en: 'My feline code supervisor in a formal tuxedo. Zero tolerance for production bugs, top elegance, and official build oversight.',
    },
    iconType: 'cat',
    image: './meme-cat.png',
    imageAlt: {
      es: 'Gatito formal con traje y corbata',
      en: 'Formal tuxedo cat wearing a suit and tie',
    },
    badge: {
      es: '100% Sin Bugs',
      en: '100% Bug Free',
    },
    isSpecial: true,
  },
  {
    id: 'cinema',
    title: {
      es: 'Cine & Películas en Pantalla Grande',
      en: 'Cinema & Big Screen Movies',
    },
    tag: {
      es: 'Séptimo Arte',
      en: 'Cinema & Film',
    },
    description: {
      es: 'Me fascina ir al cine y disfrutar las historias en pantalla grande. Admirador de la fotografía, la narrativa cinematográfica y las bandas sonoras impactantes.',
      en: 'I love going to theaters and experiencing stories on the big screen. Passionate about cinematography, visual storytelling, and epic soundtracks.',
    },
    iconType: 'cinema',
    badge: {
      es: 'Amante del Cine',
      en: 'Film Lover',
    },
  },
  {
    id: 'smash-gaming',
    title: {
      es: 'Super Smash Bros & Gaming',
      en: 'Super Smash Bros & Gaming',
    },
    tag: {
      es: 'Estrategia & Reflejos',
      en: 'Tactics & Reflexes',
    },
    description: {
      es: 'Competitividad sana, agilidad mental y reflejos rápidos en Super Smash Bros y videojuegos de reto que premian el análisis táctico.',
      en: 'Friendly competition, quick reflexes, and mental agility in Super Smash Bros and challenging video games that reward tactical precision.',
    },
    iconType: 'gaming',
    badge: {
      es: 'Smash Bros & Gaming',
      en: 'Smash & Gaming',
    },
  },
  {
    id: 'pokemon-tcg',
    title: {
      es: 'Pokémon TCG & Coleccionismo',
      en: 'Pokémon TCG & Collecting',
    },
    tag: {
      es: 'Estrategia de Cartas',
      en: 'Card Strategy & Hobby',
    },
    description: {
      es: 'Estrategia en juegos de cartas coleccionables Pokémon (TCG) y coleccionismo. Disfruto la sinergia de mazos, el arte visual y la búsqueda de piezas especiales.',
      en: 'Tabletop strategy with the Pokémon Trading Card Game (TCG) and collecting. Passionate about deck synergy, card artwork, and hunting rare editions.',
    },
    iconType: 'tcg',
    badge: {
      es: 'Coleccionista TCG',
      en: 'TCG Collector',
    },
  },
  {
    id: 'can-do-mindset',
    title: {
      es: 'Mentalidad «Cómo Sí» & Tendencias',
      en: '"Can-Do" Mindset & Modern Trends',
    },
    tag: {
      es: 'Innovación & Ambición',
      en: 'Innovation & Ambition',
    },
    description: {
      es: 'Persona dedicada, persistente y motivada en encontrar siempre la forma de lograr las metas. Siempre al día con las nuevas tecnologías y lo más actual.',
      en: 'Dedicated, persistent, and always motivated to find the "how-to" and solve challenges. Constantly adapting to modern trends and cutting-edge tech.',
    },
    iconType: 'mindset',
    badge: {
      es: 'Siempre Actualizado',
      en: 'Always Evolving',
    },
  },
];

export const I18N_CERTIFICATIONS: CertificationItemI18n[] = [
  {
    id: 'diplomado-automation',
    title: 'Diplomado en Automatización de Pruebas',
    issuer: 'Lite Thinking Institute of Technology',
    tag: { es: 'QA Automation', en: 'QA Automation' },
    credentialUrl: 'https://badge.litethinking.com/credentials-badge?badge=d9ce0e87-fcde-4a88-b472-2e437669a085',
    status: 'Verificada',
    featured: true,
  },
  {
    id: 'istqb-ctfl',
    title: 'ISTQB Certified Tester Foundation Level (CTFL)',
    issuer: 'ISTQB / Credly',
    tag: { es: 'Certificación Internacional', en: 'International Certification' },
    credentialUrl: 'https://www.credly.com/badges/266787bc-77a5-4da5-b3d1-89d4f100fc21/public_url',
    status: 'Verificada',
    featured: true,
  },
  {
    id: 'ibm-data-science',
    title: 'IBM Enterprise Data Science',
    issuer: 'IBM / Credly',
    tag: { es: 'Data Science & AI', en: 'Data Science & AI' },
    credentialUrl: 'https://www.credly.com/badges/2f472ce4-b255-4840-95ae-76685e65ca76/linked_in_profile',
    status: 'Verificada',
    featured: true,
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing (IBM Journey to Cloud)',
    issuer: 'IBM Cloud',
    tag: { es: 'Cloud & Arquitectura', en: 'Cloud & Architecture' },
    credentialUrl: 'https://drive.google.com/file/d/1oZ8gMlHrZmEc_n2Owv_aODn7RXtQ_3C7/view',
    status: 'Verificada',
  },
  {
    id: 'english-b2',
    title: 'Certificación de Inglés Nivel B2',
    issuer: 'Acreditación Oficial',
    tag: { es: 'Idiomas', en: 'Languages' },
    status: 'Pendiente',
    notes: { es: 'Certificación en proceso de carga', en: 'Certification upload in progress' },
  },
  {
    id: 'scrum-fundamentals',
    title: 'Scrum Fundamentals Certified (SFPC)',
    issuer: 'CertiProf / Scrum',
    tag: { es: 'Metodologías Ágiles', en: 'Agile Methodologies' },
    status: 'Verificada',
    notes: {
      es: 'Acreditación completada • Validación disponible a solicitud',
      en: 'Completed credential • Verification available upon request',
    },
  },
];

export const I18N_SKILLS = [
  {
    category: {
      es: 'Automatización & Testing E2E',
      en: 'Automation & E2E Testing',
    },
    items: ['Playwright (TypeScript) & Cypress (JS)', 'Selenium WebDriver (Java/Python)', 'Appium (Android & iOS)', 'Karate Framework', 'TestNG'],
  },
  {
    category: {
      es: 'Desarrollo Web & Frontend',
      en: 'Web Development & Frontend',
    },
    items: ['React 19 & TypeScript', 'JavaScript (ES6+), HTML5 & CSS3', 'Tailwind CSS & Diseño Responsivo', 'Vite, React Router & i18n (ES/EN)', 'Accesibilidad UI & Flujos E-Commerce'],
  },
  {
    category: {
      es: 'Backend, APIs, Lenguajes & BD',
      en: 'Backend, APIs & Databases',
    },
    items: ['Java, Python & TypeScript', 'APIs REST / SOAP & Postman', 'SQL (MySQL, Oracle DB) & Supabase', 'Validación de Payloads & JSON Schema', 'Análisis Móvil & Logs (Android Logcat)'],
  },
  {
    category: {
      es: 'Metodologías & Gestión de Calidad',
      en: 'Methodologies & Quality Engineering',
    },
    items: ['ISTQB Standards (CTFL)', 'STLC, SDLC & Scrum / Agile', 'Jira, Zephyr & Gestión de Defectos', 'CI/CD (GitHub Actions, Vercel)', 'Lean & Six Sigma (Causa Raíz)'],
  },
];

export const TRANSLATIONS = {
  es: {
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      skills: 'Habilidades',
      certifications: 'Certificaciones',
      interests: 'Intereses',
      contact: 'Contacto',
      themeDark: 'Cambiar a modo claro',
      themeLight: 'Cambiar a modo oscuro',
      themeAria: 'Cambiar tema visual',
      langToggle: 'Cambiar idioma (Switch to English)',
      langAria: 'Seleccionar idioma',
      githubTitle: 'Ver perfil en GitHub',
      menuOpen: 'Abrir menú de navegación',
      menuClose: 'Cerrar menú de navegación',
    },
    hero: {
      badge: 'Disponible • QA Automation, SDET & Desarrollo Web',
      role: 'Ingeniero de QA Automation, SDET & Desarrollador Web',
      shortRole: 'QA Automation & Web Dev',
      coreTag: 'UNAM • ISTQB CTFL',
      coreCaption: 'Cédula Prof. • QA & Desarrollo Web',
      aboutTag: 'Sobre Mí',
      bio: 'Ingeniero en Informática (UNAM, título y cédula profesional) con experiencia en QA Automation, liderazgo técnico QA Jr / SDET y Desarrollo Web Full-Stack. Construyo aplicaciones web funcionales con React, TypeScript, Tailwind y Supabase/SQL junto con frameworks escalables de automatización E2E, móvil y APIs.',
      educationLabel: 'Título & Cédula Profesional',
      educationValue: 'Lic. en Informática / Computación (UNAM)',
      educationBadge: 'SEP / UNAM',
      credStrip: {
        degree: 'UNAM · Titulado con Cédula Profesional',
        istqb: 'ISTQB® CTFL Verificada',
        certs: '5 Certificaciones Oficiales',
      },
      emailLabel: 'Correo directo',
      githubLabel: 'GitHub',
      locationLabel: 'Ubicación',
      locationValue: 'CDMX, México • Remoto / Híbrido',
      btnProjects: 'Ver Proyectos',
      btnCertifications: 'Certificaciones',
      btnContact: 'Contactar',
      scrollAria: 'Desplazarse a proyectos web y frameworks QA',
      dossierStack: 'React & TypeScript · Web E2E · Mobile · REST API · Supabase',
    },
    projects: {
      tag: 'Catálogo de Proyectos',
      title: 'Proyectos Web & Frameworks QA',
      subtitle: 'Aplicaciones web full-stack en producción, arquitecturas de automatización E2E/móvil y suites de validación de APIs.',
      searchLabel: 'Buscar proyectos por tecnología o nombre',
      searchPlaceholder: 'Buscar por tecnología (React, Playwright, Supabase, Appium, SQL...)',
      categoryAll: 'Todos',
      categoryLabels: {
        'QA Automation': 'QA Automation',
        'Mobile Testing': 'Mobile Testing',
        'API & Backend': 'API & Backend',
        'Desarrollo Web': 'Desarrollo Web',
        'Desarrollo Móvil': 'Desarrollo Móvil & PC',
      } as Record<ProjectCategory, string>,
      showing: 'Mostrando',
      of: 'de',
      countWord: 'proyectos',
      clear: 'Limpiar filtros',
      emptyTitle: 'No se encontraron proyectos',
      emptySubtitle: 'Intenta buscar con otros términos o selecciona otra categoría.',
      btnArchitecture: 'Arquitectura técnica',
      btnLiveDemo: 'Abrir sitio en vivo',
      btnRepoPublished: 'Repositorio público en GitHub',
      btnCodeInPrep: 'Repositorio dedicado en preparación (abrir perfil de GitHub)',
      repoInPrepBadge: 'Repo en preparación',
      repoPublishedBadge: 'Repo público • Sitio en vivo',
      statusCompleted: '✓ Completado',
      statusInDev: 'En Desarrollo',
      statusUpcoming: '⏳ Próximamente',
      modalTitleLabel: 'Inspección de arquitectura',
      modalWebTitleLabel: 'Arquitectura de desarrollo web',
      modalKpisTitle: 'Métricas rápidas (KPIs)',
      modalGalleryTitle: 'Evidencias y reportes',
      modalLayersTitle: 'Estructura y capas clave',
      modalValidationTitle: 'Cobertura y criterios QA',
      modalWebFocusTitle: 'Funcionalidades y arquitectura web',
      modalCommandTitle: 'Ejecución representativa',
      modalWebCommandTitle: 'Build & despliegue',
      carouselPrev: 'Imagen anterior',
      carouselNext: 'Imagen siguiente',
      carouselGoTo: 'Ver imagen',
      modalRepoStatusInPrep: 'Repositorio público individual en preparación; puedes explorar el perfil general en GitHub mientras se publica.',
      modalRepoStatusPublished: 'Código fuente público disponible en GitHub y despliegue funcional activo en producción.',
      modalRepoStatusPublishedRepoOnly: 'Código fuente público disponible directamente en GitHub.',
      modalGithubProfile: 'Explorar GitHub de Allan',
      modalRepoOpen: 'Abrir repositorio en GitHub',
      modalLiveDemoOpen: 'Ver sitio en vivo',
      modalClose: 'Cerrar vista de arquitectura',
    },
    skills: {
      tag: 'Tecnologías & Habilidades',
      title: 'Habilidades y Herramientas',
      subtitle: 'Stack de desarrollo web moderno, frameworks de automatización, bases de datos y metodologías que aplico para construir software confiable.',
    },
    certifications: {
      tag: 'Credenciales & Respaldo Académico',
      title: 'Título, Cédula & Certificaciones',
      subtitle: 'Grado universitario con cédula profesional registrada ante la SEP/UNAM y acreditaciones oficiales en QA Automation, ISTQB, Cloud y metodologías ágiles.',
      summaryBar: {
        degreeLabel: 'Título & Cédula Oficial',
        degreeValue: 'UNAM / SEP',
        verifiedLabel: 'Certificaciones Verificadas',
        badgesLabel: 'Con Badge Público Verificable',
      },
      degreeCard: {
        tag: 'Título Universitario & Cédula Oficial',
        title: 'Licenciatura en Informática / Computación',
        institution: 'Universidad Nacional Autónoma de México (UNAM)',
        status: 'Titulado con Cédula Profesional',
        description: 'Grado académico superior oficial con título y cédula profesional registrada ante la Dirección General de Profesiones (SEP / UNAM).',
        sealTitle: 'Cédula Profesional Registrada',
        sealSubtitle: 'Dirección General de Profesiones · SEP',
        highlights: [
          'Título Universitario Oficial',
          'Cédula Profesional SEP',
          'UNAM · Egresado Titulado',
        ],
      },
      featuredBadge: 'Destacada',
      verified: 'Verificada',
      pending: 'Pendiente de carga',
      btnView: 'Ver Credencial Oficial',
      verifiedNoLink: 'Validación disponible a solicitud',
      pendingNotes: 'En proceso de carga',
    },
    interests: {
      tag: 'Más Allá del Código',
      title: 'Intereses & Pasatiempos',
      subtitle: 'No todo es programar: las cosas que me apasionan, mi afición por el cine y los videojuegos, coleccionables y mi leal supervisor felino.',
    },
    contact: {
      tag: '¿Hablamos?',
      title: 'Conectemos',
      subtitle: '¿Tienes una propuesta, un proyecto en mente o te gustaría colaborar? Puedes encontrarme a través de estos canales:',
      emailLabel: 'Correo Electrónico',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
    },
    footer: {
      tagline: 'QA Automation, SDET & Desarrollo Web • CDMX, México',
      rights: 'Todos los derechos reservados.',
    },
    scroll: {
      title: 'Volver arriba',
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      skills: 'Skills',
      certifications: 'Certifications',
      interests: 'Interests',
      contact: 'Contact',
      themeDark: 'Switch to light mode',
      themeLight: 'Switch to dark mode',
      themeAria: 'Toggle visual theme',
      langToggle: 'Switch language (Cambiar a Español)',
      langAria: 'Select language',
      githubTitle: 'View GitHub profile',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      badge: 'Available • QA Automation, SDET & Web Dev',
      role: 'QA Automation Engineer, SDET & Web Developer',
      shortRole: 'QA Automation & Web Dev',
      coreTag: 'UNAM • ISTQB CTFL',
      coreCaption: 'Licensed B.S. • QA & Web Dev',
      aboutTag: 'About Me',
      bio: 'Computer Science graduate (UNAM, licensed B.S.) experienced in QA Automation, QA Lead Jr / SDET, and Full-Stack Web Development. I build functional production web apps using React, TypeScript, Tailwind, and Supabase/SQL alongside scalable E2E, mobile, and API automation frameworks.',
      educationLabel: 'Degree & Professional License',
      educationValue: 'B.S. in Computer Science / IT (UNAM) • Licensed Degree',
      educationBadge: 'SEP / UNAM',
      credStrip: {
        degree: 'UNAM · Licensed B.S. Degree',
        istqb: 'ISTQB® CTFL Verified',
        certs: '5 Official Certifications',
      },
      emailLabel: 'Direct Email',
      githubLabel: 'GitHub',
      locationLabel: 'Location',
      locationValue: 'Mexico City • Remote / Hybrid',
      btnProjects: 'View Projects',
      btnCertifications: 'Certifications',
      btnContact: 'Contact Me',
      scrollAria: 'Scroll to web projects and QA frameworks',
      dossierStack: 'React & TypeScript · Web E2E · Mobile · REST API · Supabase',
    },
    projects: {
      tag: 'Project Catalog',
      title: 'Web Projects & QA Frameworks',
      subtitle: 'Production full-stack web applications, E2E/mobile test automation architectures, and REST API validation suites.',
      searchLabel: 'Search projects by technology or name',
      searchPlaceholder: 'Search by tech (React, Playwright, Supabase, Appium, SQL...)',
      categoryAll: 'All',
      categoryLabels: {
        'QA Automation': 'QA Automation',
        'Mobile Testing': 'Mobile Testing',
        'API & Backend': 'API & Backend',
        'Desarrollo Web': 'Web Development',
        'Desarrollo Móvil': 'Mobile & PC Dev',
      } as Record<ProjectCategory, string>,
      showing: 'Showing',
      of: 'of',
      countWord: 'projects',
      clear: 'Clear filters',
      emptyTitle: 'No projects found',
      emptySubtitle: 'Try searching with different terms or selecting another category.',
      btnArchitecture: 'Technical architecture',
      btnLiveDemo: 'Open live site',
      btnRepoPublished: 'Public GitHub repository',
      btnCodeInPrep: 'Dedicated repository in preparation (open GitHub profile)',
      repoInPrepBadge: 'Repo in prep',
      repoPublishedBadge: 'Public repo • Live site',
      statusCompleted: '✓ Completed',
      statusInDev: 'In Development',
      statusUpcoming: '⏳ Coming Soon',
      modalTitleLabel: 'Architecture inspection',
      modalWebTitleLabel: 'Web architecture & product',
      modalKpisTitle: 'Quick Metrics (KPIs)',
      modalGalleryTitle: 'Evidence & Reports',
      modalLayersTitle: 'Key structure & layers',
      modalValidationTitle: 'QA coverage & assertions',
      modalWebFocusTitle: 'Key web engineering features',
      modalCommandTitle: 'Representative execution',
      modalWebCommandTitle: 'Build & deployment',
      carouselPrev: 'Previous image',
      carouselNext: 'Next image',
      carouselGoTo: 'View image',
      modalRepoStatusInPrep: 'Standalone public repository is in preparation; explore the general GitHub profile in the meantime.',
      modalRepoStatusPublished: 'Public source code available on GitHub along with an active production deployment.',
      modalRepoStatusPublishedRepoOnly: 'Public source code available directly on GitHub.',
      modalGithubProfile: "Explore Allan's GitHub",
      modalRepoOpen: 'Open repository on GitHub',
      modalLiveDemoOpen: 'Open live site',
      modalClose: 'Close architecture view',
    },
    skills: {
      tag: 'Tech Stack & Skills',
      title: 'Skills & Toolset',
      subtitle: 'Modern web development stack, test automation frameworks, databases, and engineering practices I use to ship reliable software.',
    },
    certifications: {
      tag: 'Credentials & Academic Degree',
      title: 'Degree, License & Certifications',
      subtitle: 'Official university degree with registered SEP/UNAM professional license alongside verified certifications in QA Automation, ISTQB, Cloud, and Agile.',
      summaryBar: {
        degreeLabel: 'Official Degree & License',
        degreeValue: 'UNAM / SEP',
        verifiedLabel: 'Verified Certifications',
        badgesLabel: 'Publicly Verifiable Badges',
      },
      degreeCard: {
        tag: 'University Degree & Professional License',
        title: "Bachelor's Degree in Computer Science / IT",
        institution: 'National Autonomous University of Mexico (UNAM)',
        status: 'Licensed Degree Holder',
        description: 'Official higher education degree with registered professional license issued by the General Directorate of Professions (SEP / UNAM).',
        sealTitle: 'Registered Professional License',
        sealSubtitle: 'General Directorate of Professions · SEP',
        highlights: [
          'Official University Degree',
          'SEP Professional License',
          'UNAM · Licensed Graduate',
        ],
      },
      featuredBadge: 'Featured',
      verified: 'Verified',
      pending: 'Pending upload',
      btnView: 'View Official Credential',
      verifiedNoLink: 'Verification available upon request',
      pendingNotes: 'Upload in progress',
    },
    interests: {
      tag: 'Beyond Code',
      title: 'Interests & Hobbies',
      subtitle: 'Not everything is code: what drives me, movies on the big screen, gaming, collectibles, and my loyal feline supervisor.',
    },
    contact: {
      tag: "Let's Talk",
      title: "Let's Connect",
      subtitle: 'Have a proposal, an exciting project in mind, or want to collaborate? Reach out through any of these channels:',
      emailLabel: 'Email Address',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
    },
    footer: {
      tagline: 'QA Automation, SDET & Web Development • Mexico City',
      rights: 'All rights reserved.',
    },
    scroll: {
      title: 'Back to top',
    },
  },
};
