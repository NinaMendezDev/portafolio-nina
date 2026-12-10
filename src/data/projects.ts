import type { Lang } from "./i18n";

export interface Project {
  id: string;
  categoryKey: "ai" | "dev";
  categoria: Record<Lang, string>;
  titulo: Record<Lang, string>;
  descripcion: Record<Lang, string>;
  tecnologias: string[];
  github: string;
}

export const projects: Project[] = [
  {
    id: "whatsapp-ai-agent",
    categoryKey: "ai",
    categoria: {
      es: "IA & Automatización",
      en: "AI & Automation",
    },
    titulo: {
      es: "Agente IA & Chatbot Multicanal en WhatsApp",
      en: "Multichannel AI Agent & WhatsApp Chatbot",
    },
    descripcion: {
      es: "Flujo inteligente en n8n con Gemini, memoria en Redis, transcripción de audio con Whisper, voz con ElevenLabs y agendamiento automático en Google Calendar y Sheets.",
      en: "Intelligent n8n workflow powered by Gemini, Redis memory, Whisper audio transcription, ElevenLabs voice synthesis, and automated scheduling in Google Calendar & Sheets.",
    },
    tecnologias: ["n8n", "Gemini AI", "Redis", "Google Cloud", "APIs REST"],
    github: "https://github.com/NinaMendezDev",
  },
  {
    id: "lead-nurturing-crm",
    categoryKey: "ai",
    categoria: {
      es: "IA & Automatización",
      en: "AI & Automation",
    },
    titulo: {
      es: "Pipeline de Lead Nurturing & Sincronización CRM",
      en: "Lead Nurturing Pipeline & CRM Sync",
    },
    descripcion: {
      es: "Sistema automatizado de secuencias de correo a 30 días, deduplicación inteligente de miles de registros y control de estados sin sobrescritura de datos.",
      en: "Automated 30-day email sequence engine featuring smart deduplication of thousands of records and state management without data overwrites.",
    },
    tecnologias: ["n8n", "Webhooks", "Google Sheets API", "JavaScript"],
    github: "https://github.com/NinaMendezDev",
  },
  {
    id: "multiplatform-app",
    categoryKey: "dev",
    categoria: {
      es: "Full-Stack & App",
      en: "Full-Stack & App",
    },
    titulo: {
      es: "Aplicación Multiplataforma & Gestión",
      en: "Multiplatform & Management Application",
    },
    descripcion: {
      es: "Proyecto de desarrollo multiplataforma y web con arquitectura limpia, gestión de bases de datos relacionales e interfaz responsiva.",
      en: "Cross-platform mobile and web application built with clean architecture, relational database management, and responsive UI.",
    },
    tecnologias: ["Kotlin", "Java", "TypeScript", "SQL", "Astro"],
    github: "https://github.com/NinaMendezDev",
  },
  {
    id: "erp-management",
    categoryKey: "dev",
    categoria: {
      es: "Full-Stack & App",
      en: "Full-Stack & App",
    },
    titulo: {
      es: "Sistema ERP de Gestión Comercial",
      en: "Commercial Management ERP System",
    },
    descripcion: {
      es: "Configuración y personalización de módulos de inventario, facturación y gestión de clientes mediante Odoo.",
      en: "Configuration and customization of inventory, invoicing, and customer management modules using Odoo ERP.",
    },
    tecnologias: ["Odoo", "Python", "PostgreSQL", "XML"],
    github: "https://github.com/NinaMendezDev",
  },
];