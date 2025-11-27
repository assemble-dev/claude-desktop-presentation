// Claude Desktop & MCPs Workshop Presentation Data
export const claudeDesktopSlides = [
  {
    id: 0,
    type: 'cover',
    title: 'Claude Desktop & MCPs',
    subtitle: 'Potencia tu productividad con herramientas locales • Assemble Studio',
    thumbnail: '/images/logo.svg',
    thumbnailAlt: 'Claude Desktop logo'
  },
  {
    id: 1,
    title: '¿Qué veremos hoy?',
    subtitle: 'AGENDA',
    intro: 'Este taller de 40 minutos te guiará paso a paso para configurar Claude Desktop con capacidades extendidas usando Model Context Protocol (MCP).',
    content: [
      '1. Claude Desktop vs Claude.ai — Por qué usar la app de escritorio',
      '2. Instalación — Claude Desktop + Node.js',
      '3. Configurar MCPs — Filesystem, Puppeteer, Bright Data',
      '4. Ejercicio Práctico — Research + Scraping + Archivo local'
    ]
  },
  {
    id: 2,
    title: 'Claude Desktop vs Claude.ai',
    subtitle: 'COMPARACIÓN',
    intro: 'Ambos usan el mismo modelo de IA, pero Claude Desktop desbloquea capacidades que no están disponibles en la versión web.',
    content: [
      'Claude.ai (Web):',
      '- Acceso desde cualquier navegador',
      '- Sin instalación requerida',
      '- Proyectos y artefactos',
      '',
      'Claude Desktop (Recomendado):',
      '- Todo lo de Claude.ai',
      '- ★ Soporte para MCPs',
      '- ★ Acceso al sistema de archivos',
      '- ★ Web scraping avanzado',
      '- ★ Integraciones ilimitadas'
    ]
  },
  {
    id: 3,
    title: '¿Qué son los MCPs?',
    subtitle: 'MODEL CONTEXT PROTOCOL',
    intro: 'MCP es un estándar abierto que permite a Claude conectarse con herramientas y servicios externos de forma segura.',
    content: [
      'Flujo: Claude → MCP Server → Herramienta externa',
      '',
      'Los MCPs le dan a Claude superpoderes:',
      '- Leer y escribir archivos en tu computadora',
      '- Navegar la web y extraer datos',
      '- Conectar con bases de datos',
      '- Integrarse con APIs externas',
      '- Automatizar tareas complejas'
    ],
    activity: '💡 Tip:',
    activityQuestion: 'Piensa en los MCPs como "plugins" que extienden las capacidades de Claude.'
  },
  {
    id: 4,
    title: 'Paso 1: Instalar Claude Desktop',
    subtitle: 'INSTALACIÓN',
    intro: 'La instalación es sencilla y solo toma unos minutos.',
    content: [
      '1. Ir a claude.ai/download',
      '2. Seleccionar tu sistema operativo (macOS o Windows)',
      '3. Descargar el instalador (.dmg o .exe)',
      '4. Ejecutar e instalar siguiendo el asistente',
      '5. Iniciar sesión con tu cuenta de Claude existente',
      '',
      'Requisito: Cuenta Pro o Team de Claude'
    ],
    activity: '⬇️ Descarga directa:',
    activityQuestion: 'claude.ai/download'
  },
  {
    id: 5,
    title: 'Paso 2: Instalar Node.js',
    subtitle: 'PREREQUISITO PARA MCPs',
    intro: '¿Por qué Node.js? Muchos MCP servers usan npx para ejecutarse. Node.js incluye npm y npx.',
    content: [
      'macOS con Homebrew:',
      '- brew install node',
      '',
      'macOS/Windows descarga directa:',
      '- Ir a nodejs.org',
      '- Descargar versión LTS',
      '- Instalar con opciones por defecto',
      '',
      'Verificar instalación:',
      '- node --version',
      '- npx --version'
    ]
  },
  {
    id: 6,
    title: 'Paso 3: Configurar MCPs',
    subtitle: 'ARCHIVO DE CONFIGURACIÓN',
    intro: 'Los MCPs se configuran en un archivo JSON que Claude Desktop lee al iniciar.',
    content: [
      'Ubicación del archivo:',
      '',
      'macOS:',
      '- ~/Library/Application Support/Claude/claude_desktop_config.json',
      '',
      'Windows:',
      '- %APPDATA%\\Claude\\claude_desktop_config.json',
      '',
      'Estructura básica del JSON:',
      '- mcpServers: { nombre: { command, args } }'
    ],
    activity: '💡 Tip:',
    activityQuestion: 'Reinicia Claude Desktop después de editar el archivo de configuración.'
  },
  {
    id: 7,
    title: 'MCP: Filesystem',
    subtitle: 'ACCESO A ARCHIVOS LOCALES',
    intro: 'Permite a Claude leer, crear, editar y organizar archivos en carpetas específicas de tu computadora.',
    content: [
      'Casos de uso:',
      '- Guardar reportes e investigaciones',
      '- Leer documentos para análisis',
      '- Organizar archivos automáticamente',
      '- Crear backups de información',
      '',
      'Configuración:',
      '- command: "npx"',
      '- args: ["-y", "@modelcontextprotocol/server-filesystem", "/ruta/carpeta"]'
    ],
    activity: '⚠️ Seguridad:',
    activityQuestion: 'Solo da acceso a carpetas específicas, no a todo el disco.'
  },
  {
    id: 8,
    title: 'MCP: Puppeteer',
    subtitle: 'NAVEGACIÓN WEB AUTOMATIZADA',
    intro: 'Controla un navegador Chrome/Chromium para navegar webs, extraer datos, tomar screenshots y automatizar interacciones.',
    content: [
      'Casos de uso:',
      '- Web scraping básico',
      '- Screenshots de páginas web',
      '- Llenar formularios automáticamente',
      '- Testing visual de sitios',
      '',
      'Configuración:',
      '- command: "npx"',
      '- args: ["-y", "@modelcontextprotocol/server-puppeteer"]',
      '',
      'No requiere configuración adicional. Chrome se descarga automáticamente.'
    ],
    activity: '⚠️ Limitación:',
    activityQuestion: 'Algunos sitios bloquean bots. Para esos casos, usar Bright Data.'
  },
  {
    id: 9,
    title: 'MCP: Bright Data',
    subtitle: 'WEB SCRAPING PROFESIONAL',
    intro: 'Servicio profesional de web scraping que evita bloqueos, CAPTCHAs y restricciones geográficas usando proxies rotativos.',
    content: [
      'Ventajas sobre Puppeteer:',
      '- Evita bloqueos anti-bot',
      '- Resuelve CAPTCHAs automáticamente',
      '- Acceso desde diferentes países',
      '- Mayor tasa de éxito en sitios difíciles',
      '',
      'Configuración:',
      '- command: "npx"',
      '- args: ["@anthropic/mcp-server-brightdata@latest"]',
      '- env: { API_TOKEN: "tu-token" }'
    ],
    activity: '💰 Nota:',
    activityQuestion: 'Servicio de pago. Free trial disponible en brightdata.com'
  },
  {
    id: 10,
    title: 'Configuración Completa',
    subtitle: 'EJEMPLO CON 3 MCPs',
    intro: 'Así se ve el archivo claude_desktop_config.json con los 3 MCPs configurados.',
    codeBlock: {
      language: 'json',
      filename: 'claude_desktop_config.json',
      code: `{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/Users/.../Documents"]
    },
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    },
    "brightdata": {
      "command": "npx",
      "args": ["@anthropic/mcp-server-brightdata@latest"],
      "env": { "API_TOKEN": "tu-token-aqui" }
    }
  }
}`
    },
    activity: '✓ Pasos finales:',
    activityQuestion: 'Guardar archivo → Reiniciar Claude Desktop → Verificar ícono 🔌'
  },
  {
    id: 11,
    title: 'Ejercicio Práctico',
    subtitle: 'RESEARCH + SCRAPING + ARCHIVO',
    intro: 'Vamos a poner en práctica todo lo aprendido con un ejercicio real.',
    content: [
      'Objetivo:',
      '- Investigar coworking spaces en San José, Costa Rica',
      '- Extraer información de contacto de los sitios web',
      '- Guardar resultados en un archivo local',
      '',
      'Flujo:',
      '1. 🔍 Research — Búsqueda inicial de coworkings',
      '2. 🕷️ Scraping — Extraer datos de contacto',
      '3. 📄 Archivo — Guardar en formato Markdown'
    ]
  },
  {
    id: 12,
    title: 'Paso 1: Investigación Web',
    subtitle: 'EJERCICIO',
    intro: 'Comenzamos pidiendo a Claude que investigue sobre coworking spaces en la zona.',
    content: [
      'Prompt sugerido:',
      '"Necesito investigar coworking spaces en la zona de San José, Costa Rica. Busca información sobre los principales espacios disponibles, incluyendo ubicación, servicios que ofrecen y si es posible, información de contacto."',
      '',
      'Claude buscará:',
      '- Listados de coworkings',
      '- Reseñas y comparativas',
      '- Sitios web oficiales',
      '- Directorios de negocios'
    ]
  },
  {
    id: 13,
    title: 'Paso 2: Scraping de Datos',
    subtitle: 'EJERCICIO',
    intro: 'Una vez identificados los coworkings, pedimos a Claude que visite sus sitios web.',
    content: [
      'Prompt de seguimiento:',
      '"Ahora visita los sitios web de los 3-5 coworkings más relevantes y extrae la información de contacto completa: teléfono, email, formulario de contacto, redes sociales, y dirección exacta."',
      '',
      'Proceso:',
      '- Puppeteer/Bright Data navega cada sitio',
      '- Extrae datos de contacto',
      '- Estructura la información',
      '',
      'Si un sitio bloquea, Claude intentará con Bright Data automáticamente.'
    ]
  },
  {
    id: 14,
    title: 'Paso 3: Guardar Archivo',
    subtitle: 'EJERCICIO',
    intro: 'Finalmente, pedimos a Claude que guarde toda la información en un archivo local.',
    content: [
      'Prompt final:',
      '"Guarda toda esta información en un archivo Markdown llamado coworkings-san-jose.md en mi carpeta de Documentos. Organízalo con una tabla comparativa y secciones por cada coworking."',
      '',
      'Formatos alternativos:',
      '- .md — Markdown (recomendado)',
      '- .csv — Para importar a Excel',
      '- .json — Datos estructurados',
      '',
      'El archivo se guarda usando el MCP Filesystem.'
    ]
  },
  {
    id: 15,
    title: 'Tips y Mejores Prácticas',
    subtitle: 'RECOMENDACIONES',
    intro: 'Algunos consejos para sacar el máximo provecho de Claude Desktop con MCPs.',
    content: [
      '🎯 Sé específico — Más contexto = mejores resultados',
      '🔒 Seguridad primero — Solo da acceso a carpetas necesarias',
      '🔄 Itera — Si el resultado no es perfecto, pide ajustes',
      '⚖️ Ética en scraping — Respeta términos de servicio',
      '✅ Verifica resultados — Los datos web pueden estar desactualizados',
      '📚 Explora más MCPs — Hay para Slack, GitHub, bases de datos, etc.'
    ]
  },
  {
    id: 16,
    title: '¿Preguntas?',
    subtitle: 'RECURSOS',
    intro: 'Recuerda: la mejor forma de aprender es experimentando. Prueba los MCPs con tus propios casos de uso.',
    content: [
      'Documentación oficial:',
      '- modelcontextprotocol.io',
      '',
      'MCP Servers:',
      '- github.com/modelcontextprotocol',
      '',
      'Claude Desktop:',
      '- claude.ai/download',
      '',
      'Gracias por asistir al taller.'
    ],
    activity: 'Assemble Studio',
    activityQuestion: 'Taller interno'
  }
]

export default claudeDesktopSlides
