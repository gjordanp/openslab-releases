<p align="center">
  <img src="docs/images/logo.svg" alt="OpenSlab" width="96" height="96" />
</p>

<h1 align="center">OpenSlab</h1>

<p align="center">
  Análisis y diseño de losas de hormigón armado por elementos finitos.<br />
  Del modelo a la armadura, punzonamiento y fisuración en una sola aplicación.
</p>

<p align="center">
  <a href="https://github.com/gjordanp/openslab-releases/releases/latest"><b>Descargar para Windows</b></a>
</p>

<p align="center">
  <img src="docs/images/hero-3d.png" alt="OpenSlab: vista 3D con la deformada de una losa" width="100%" />
</p>

## Qué puedes hacer

- **Modelar** losas de cualquier forma, vigas, columnas, muros, aberturas y cargas puntuales o lineales, en planta y en 3D.
- **Analizar** con elementos finitos de lámina, con malla automática y análisis fisurado.
- **Revisar resultados** como mapas de color: deformada, esfuerzos, armadura requerida, punzonamiento y fisuración.
- **Diseñar** la armadura de la losa y las franjas de diseño (strips).
- **Importar y exportar** modelos en formato `.F2K`.
- **Trabajar tranquilo**: deshacer y rehacer cualquier edición, guardado seguro que no pisa el archivo original y avisos al cerrar con cambios sin guardar.

## Un recorrido por la aplicación

### Edición en planta y en 3D

Dibuja y edita directamente sobre el modelo: losas de N puntos, vigas y columnas rápidas, reshape de vértices y bordes, selección por ventana, polígono o línea, y herramientas de edición como unir vigas o dividir y fusionar losas. Cuando hay objetos superpuestos, `Tab` alterna entre ellos.

<p align="center">
  <img src="docs/images/vista-3d.png" alt="Vista 3D con la deformada" width="100%" />
</p>

### Deformada

Mapa de desplazamientos con escala de color, en planta o en 3D, para cualquier caso de carga o combinación.

<p align="center">
  <img src="docs/images/deformada-planta.png" alt="Deformada en planta" width="100%" />
</p>

### Esfuerzos

Momentos, cortantes y fuerzas de lámina sobre la malla, con rango de contorno ajustable y valores máximos y mínimos a la vista.

<p align="center">
  <img src="docs/images/esfuerzos-m11.png" alt="Mapa de momentos M11" width="100%" />
</p>

### Armadura de la losa

Armadura superior e inferior requerida en cada dirección, calculada sobre la malla de elementos finitos.

<p align="center">
  <img src="docs/images/armadura-losa.png" alt="Armadura superior requerida" width="100%" />
</p>

### Punzonamiento

Relación de punzonamiento en cada columna y carga puntual, con el resultado marcado en verde o rojo según cumpla o no.

<p align="center">
  <img src="docs/images/punzonamiento.png" alt="Verificación de punzonamiento" width="100%" />
</p>

## Versión de escritorio

OpenSlab se instala como una aplicación de escritorio para Windows, con todo incluido: la interfaz y el motor de cálculo corren en tu equipo y tus modelos no salen de él. Una vez instalada, **se actualiza sola** cuando hay una versión nueva.

### Instalación con npm

Requiere [Node.js](https://nodejs.org) 18 o superior. En PowerShell o CMD:

```powershell
npx github:gjordanp/openslab-releases
```

Descarga la última versión desde [Releases](https://github.com/gjordanp/openslab-releases/releases/latest) y abre el asistente de instalación.

| Comando | Qué hace |
| --- | --- |
| `npx github:gjordanp/openslab-releases --silent` | Instala sin asistente (modo silencioso) |
| `npx github:gjordanp/openslab-releases --version 0.1.5` | Instala una versión específica |
| `npx github:gjordanp/openslab-releases --download-only` | Solo descarga el instalador y muestra la ruta |
| `npx github:gjordanp/openslab-releases --help` | Muestra la ayuda |

### Instalación manual

Descarga `OpenSlab-Setup-x.y.z.exe` desde [la última versión](https://github.com/gjordanp/openslab-releases/releases/latest) y ejecútalo.

---

Este repositorio contiene los instaladores y las versiones publicadas. El código fuente es privado.
