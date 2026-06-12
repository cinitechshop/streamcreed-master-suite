# StreamCreed Master Suite 🚀

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Tampermonkey](https://img.shields.io/badge/Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)

**StreamCreed Master Suite** es un UserScript desarrollado en JavaScript diseñado para optimizar, automatizar y acelerar drásticamente el flujo de trabajo dentro del panel CMS StreamCreed, específicamente en los módulos de administración de series e importación de episodios m3u.

## 💡 El Problema y la Solución (Experiencia de Uso)

En la administración diaria de plataformas IPTV/VOD, la importación de episodios es un proceso netamente repetitivo y propenso a errores humanos si se realiza de forma manual. El flujo nativo del CMS requiere que el administrador seleccione minuciosamente múltiples opciones una por una (servidores de almacenamiento, formatos de video, flags de metadatos de IMDB, enlaces simbólicos, entre otros).

**Esta suite frontend transforma esa experiencia:** reduce drásticamente el tiempo invertido y los clics innecesarios. El administrador ahora solo debe **copiar la ruta completa de los episodios, esperar un par de segundos para la precarga automática y pulsar en guardar.**

---

## 🔥 Funciones Principales

### 1. Suite de Importación de Episodios (`import_episodes.php`)
* **Ubicación VOD Automatizada:** Preselecciona por defecto el servidor de almacenamiento configurado (ID mapeado según el CMS).
* **Selección Masiva Inteligente:** Detecta los archivos de la lista de reproducción y los marca todos automáticamente para la importación.
* **Flags Optimizados:** Activa de forma automática las opciones críticas en `Yes` (1): *Symlink*, *Import IMDB details* e *Import IMDB title*.
* **Filtrado por Balanceador y Formato:** Forza la selección inteligente buscando coincidencias con el servidor principal de salida y extensiones de video estándar (como `.mkv`).

### 2. Panel Rápido de Categorías de Series (`add_series.php`)
* **Inyección de UI Dinámica:** Añade un panel de control rápido (*"Panel de Control Rápido"*) en la parte superior del formulario nativo.
* **Botonera de Plataformas:** Mapea de forma interactiva las marcas/plataformas de streaming más populares (Netflix, Disney+, HBO Max, Prime Video, etc.). Al hacer clic, busca la categoría correspondiente dentro del CMS y sincroniza el formulario al instante.

---

## 🛠️ Requisitos previos e Instalación

Para ejecutar este script de automatización en tu navegador, necesitas un gestor de UserScripts. 

1. **Instalar Tampermonkey:** Asegúrate de tener instalada la extensión Tampermonkey en tu navegador web.
   * [Descargar Tampermonkey para Chrome / Edge / Brave](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   * [Descargar Tampermonkey para Firefox](https://addons.mozilla.org/es/firefox/addon/tampermonkey/)
2. **Crear el Script:**
   * Abre el panel de control de Tampermonkey y haz clic en el botón de añadir nuevo script (`+`).
   * Borra el código plantilla y pega el contenido de `StreamCreed MASTER SUITE 7.2.js` que se encuentra en este repositorio.
   * Guarda los cambios (`Ctrl + S`).
3. **Configuración del CMS:** El script está configurado para ejecutarse automáticamente al ingresar a las rutas de tu CMS StreamCreed.

---

## ⚙️ Personalización (Zonas Modificables)

El código ha sido documentado exhaustivamente para que otros administradores puedan adaptar los parámetros *hardcoded* a su propia infraestructura:

* **Ubicación de VOD:** Cambia el ID numérico en la línea `loc.value = "5";` por el índice correspondiente a tu almacenamiento predeterminado.
* **Nombre de Servidor y Formato:** Modifica los strings `["VideoClub", "mkv"]` para que coincidan exactamente con el nombre de tu balanceador en el apartado *Manage Servers* de tu CMS.
* **Categorías y Marcas:** Puedes expandir o editar el array `plataformas` para que haga match exacto con el orden y nombres de tus categorías generadas en la ruta:  
  `Live/VOD/radio` ➡️ `Stream tools` ➡️ `Manage Categories` ➡️ `Sort SERIES Categories`.

---

## 🚧 Estado del Proyecto y Próximas Mejoras (Roadmap)

* [x] Automatización de campos obligatorios en episodios.
* [x] Panel de categorización rápida por marcas de series.
* [ ] **Manejo de Tiempos de Espera y Conexión (En desarrollo):** * *Nota de rendimiento:* Actualmente, si la lista de episodios a importar es extremadamente larga, el servidor backend del CMS puede experimentar caídas o errores de conexión (Timeout) debido al tiempo prolongado que toma procesar las solicitudes masivas sin responder al cliente. Estoy trabajando en optimizar este flujo segmentando las cargas o implementando un retraso asíncrono controlado entre lotes para evitar la saturación del servidor.