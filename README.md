# Aplicación del Tiempo 🌤️

Una aplicación web simple para consultar el clima actual de cualquier ciudad usando la API de [OpenWeather](https://openweathermap.org/).  

---

## Características

- Buscar el clima por ciudad.  
- Mostrar temperatura en °C y descripción del clima.  
- Iconos representando el estado del clima.  
- Mensajes claros para entradas vacías o ciudades no encontradas.  
- Interfaz en español con soporte para tildes y acentos.  

---

## Tecnologías

- **Frontend:** HTML, CSS, JavaScript (Vite).  
- **API:** [OpenWeather API](https://openweathermap.org/).  
- **Herramientas:** Vite para bundling y variables de entorno.  

---

## Configuración del proyecto

1. Clona este repositorio:  
```bash
git clone <tu-repo-url>
cd <nombre-del-proyecto>
```
2. Instala dependencias:
```bash
npm install
```
3. Crea un archivo `.env` en la raíz del proyecto y agrega tu API key de OpenWeather:
```bash
VITE_API_KEY=tu-openweather-key
```
4. Asegúrate de que `.env` esté en `.gitignore` para no subir tu clave a GitHub:
```bash
.env
```


---

## Ejecutar localmente
```bash
npm run dev
```
Abre tu navegador en `http//localhost:5173/` para usar la aplicación.


---

## Estructura del proyecto
```bash
weather-app/
├─ index.html         # Página principal
├─ styles.css         # Estilos
├─ src/
│  └─ main.js         # Lógica de búsqueda del clima
├─ .env               # Variables de entorno (no subir a GitHub)
├─ package.json
├─ .gitignore
```

---

## Uso
1. Ingresa el nombre de la ciudad en el campo de búsqueda.
2. Haz click en **Buscar**.
3. La aplicación mostrará la temperatura y el estado del clima.

---

## Notas

- La aplicación requiere conexión a Internet.  
- El API key de OpenWeather se gestiona mediante variables de entorno para mayor seguridad.  
- El proyecto está diseñado para ser fácilmente desplegado en plataformas como Vercel o Netlify.  

