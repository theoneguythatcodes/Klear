# Klear

**Editor de animación web** pensado para animadores.

Soporta keyframes, curvas de easing y un interpolador que sugiere in-betweens entre poses principales. Ideal para flujos de 12 o 24 fps.

## Estado actual

- Frontend completo (HTML + CSS)
- Interfaz de editor profesional
- Timeline, herramientas, propiedades y panel de easing
- Preparado para el formato de proyecto `.kproj`

## Estructura

```
Klear/
├── index.html          # Interfaz del editor
├── css/
│   └── style.css     # Estilos del editor
├── js/
│   └── script.js     # Lógica (en desarrollo)
└── README.md
```

## Cómo verlo

```bash
git clone https://github.com/theoneguythatcodes/Klear.git
cd Klear
npx serve .
```

O simplemente abre `index.html` en el navegador.

## Próximos pasos

- [ ] Sistema de elementos en el stage
- [ ] Keyframes funcionales
- [ ] Interpolador de in-betweens
- [ ] Guardar / cargar proyectos `.kproj`
- [ ] Exportación

---

Hecho con ❤️ para animadores