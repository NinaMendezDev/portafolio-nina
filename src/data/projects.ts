export interface Project {
  id: string;
  titulo: string;
  categoria: "IA & Automatización" | "Full-Stack & App";
  descripcion: string;
  tecnologias: string[];
  github: string;
}

export const projects: Project[] = [
  {
    id: "whatsapp-ai-agent",
    titulo: "Agente IA & Chatbot Multicanal en WhatsApp",
    categoria: "IA & Automatización",
    descripcion:
      "Flujo inteligente en n8n con Gemini, memoria en Redis, transcripción de audio con Whisper, voz con ElevenLabs y agendamiento automático en Google Calendar y Sheets.",
    tecnologias: ["n8n", "Gemini AI", "Redis", "Google Cloud", "APIs REST"],
    github: "https://github.com/NinaMendezDev",
  },
  {
    id: "lead-nurturing-crm",
    titulo: "Pipeline de Lead Nurturing & Sincronización CRM",
    categoria: "IA & Automatización",
    descripcion:
      "Sistema automatizado de secuencias de correo a 30 días, deduplicación inteligente de miles de registros y control de estados sin sobrescritura de datos.",
    tecnologias: ["n8n", "Webhooks", "Google Sheets API", "JavaScript"],
    github: "https://github.com/NinaMendezDev",
  },
  {
    id: "multiplatform-app",
    titulo: "Aplicación Multiplataforma & Gestión",
    categoria: "Full-Stack & App",
    descripcion:
      "Proyecto de desarrollo multiplataforma y web con arquitectura limpia, gestión de bases de datos relacionales e interfaz responsiva.",
    tecnologias: ["Kotlin", "Java", "TypeScript", "SQL", "Astro"],
    github: "https://github.com/NinaMendezDev",
  },
  {
    id: "erp-management",
    titulo: "Sistema ERP de Gestión Comercial",
    categoria: "Full-Stack & App",
    descripcion:
      "Configuración y personalización de módulos de inventario, facturación y gestión de clientes mediante Odoo.",
    tecnologias: ["Odoo", "Python", "PostgreSQL", "XML"],
    github: "https://github.com/NinaMendezDev",
  },
];