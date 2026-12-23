# 📖💻 Faith & Code — Crea con propósito

> *"Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres."* — **Colosenses 3:23**

**Faith & Code** es una aplicación web progresiva (**PWA Offline-First**) creada especialmente como regalo de Navidad 2026 para **Rebeca**, uniendo en un solo espacio digital sus dos grandes pasiones: **su fe cristiana y el desarrollo web**.

---

## ✨ Módulos Incluidos

1. **📖 Mi Biblia (Offline-First):** Lector y buscador bíblico completo en español (**Reina-Valera 1960** y +140 versiones), con lectura en voz alta, resaltado por colores, notas personales, referencias cruzadas, comparación de traducciones y planes de lectura.
2. **💛 Mi diario espiritual:** Registro privado en el navegador (`localStorage`) para oraciones, motivos de gratitud, promesas bíblicas y testimonios de oraciones respondidas, con opción de exportar respaldo JSON.
3. **🛠️ Dev Toolbox:** Caja de herramientas locales para desarrolladores web:
   - Formateador, validador y minificador **JSON**
   - Generador visual de gradientes **CSS** y conversor HEX/RGB
   - Codificador/decodificador **Base64**, **URL** e inspector **JWT**
   - Generador criptográfico **UUID v4** y hashes **SHA-256** (WebCrypto)
   - Probador interactivo de **Expresiones Regulares (Regex)**
4. **🎯 Mis metas 2027:** Tablero interactivo de objetivos espirituales, profesionales y personales con seguimiento de hitos y barra de progreso.
5. **🎓 Dev Academy:** Ruta de aprendizaje continuo Frontend & Full-Stack con seguimiento de avance y biblioteca de recursos gratuitos.
6. **💼 Mi portafolio:** Portafolio profesional editable directamente desde la aplicación para presentar proyectos, habilidades y experiencia.
7. **🎄 Tarjeta Navideña & Generador QR:** Postal especial de Navidad 2026 con generador integrado de tarjeta **Código QR en PNG** lista para compartir o imprimir.

---

## 🚀 Desarrollo Local

```bash
npm install
npm run dev
```

Para compilar la versión estática lista para producción:

```bash
npm run build
```

---

## 🌐 Publicación Gratuita en GitHub Pages

Este repositorio ya incluye el flujo automatizado en [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Sube este proyecto a un repositorio público en GitHub (rama `main`).
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. ¡Listo! En menos de 1 minuto tu aplicación estará publicada en `https://<tu-usuario>.github.io/<nombre-del-repo>/` y podrás descargar el **Código QR** directamente desde la pestaña **Tarjeta & QR** de la app.

---

## 🙏 Créditos Open Source y Licencias

Este proyecto integra y adapta código e ideas de extraordinarios proyectos de código abierto:

- **[Open Bible](https://github.com/thiagobodruk/open-bible)** por Thiago Bodruk — Motor PWA de lectura y estudio bíblico (*Licencia MIT*).
- **[DevPortfolio](https://github.com/RyanFitzgerald/devportfolio)** por Ryan Fitzgerald — Estructura e inspiración del módulo de portafolio profesional (*Licencia MIT*).
- **[IT-Tools](https://github.com/CorentinTh/it-tools)** por Corentin Thomasset — Inspiración para las utilidades locales de desarrollo en *Dev Toolbox*.

---

*Con cariño, de tu amigo secreto (**Rangi Valera**) · Navidad 2026 🎄🇧🇴*
