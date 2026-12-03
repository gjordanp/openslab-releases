# OpenSlab - Releases

Instaladores de OpenSlab para Windows. El codigo fuente es privado.

La aplicacion instalada busca aqui nuevas versiones (auto-update).

## Instalacion con npm

Requiere [Node.js](https://nodejs.org) 18 o superior. En PowerShell o CMD:

```powershell
npx github:gjordanp/openslab-releases
```

Descarga la ultima version de OpenSlab desde [Releases](https://github.com/gjordanp/openslab-releases/releases/latest) y abre el asistente de instalacion.

Opciones:

| Comando | Que hace |
| --- | --- |
| `npx github:gjordanp/openslab-releases --silent` | Instala sin asistente (modo silencioso) |
| `npx github:gjordanp/openslab-releases --version 0.1.3` | Instala una version especifica |
| `npx github:gjordanp/openslab-releases --download-only` | Solo descarga el instalador y muestra la ruta |
| `npx github:gjordanp/openslab-releases --help` | Muestra la ayuda |

## Instalacion manual

Descarga `OpenSlab-Setup-x.y.z.exe` desde [la ultima version](https://github.com/gjordanp/openslab-releases/releases/latest) y ejecutalo.

Una vez instalada, OpenSlab se actualiza sola cuando hay una version nueva.
