# 🥗 Healthy Food - Aplicación Web de Comidas Saludables

Una aplicación web moderna y responsiva para explorar más de **115 opciones saludables** incluyendo desayunos, comidas, cenas, postres, jugos y snacks.

## ✨ Características

- 📱 **Diseño Responsive** - Funciona perfectamente en móviles, tablets y escritorio
- 🔍 **Búsqueda Avanzada** - Busca por nombre, descripción o etiquetas
- 🏷️ **Filtros por Categoría** - 6 categorías: Desayunos, Comidas, Cenas, Postres, Jugos y Snacks
- 🛒 **Carrito de Compras** - Agrega items y gestiona tu pedido
- 🎨 **Interfaz Moderna** - Diseño limpio con animaciones suaves
- 📊 **Información Nutricional** - Calorías visibles en cada platillo
- 🏷️ **Sistema de Etiquetas** - Identifica opciones veganas, vegetarianas, proteicas, etc.

## 🍽️ Menú Disponible

### 📊 Estadísticas del Menú:
- **20 Desayunos** - Opciones energéticas para comenzar el día
- **25 Comidas** - Almuerzos completos y nutritivos
- **15 Cenas** - Opciones ligeras para la noche
- **15 Postres** - Dulces saludables sin culpa
- **20 Jugos** - Bebidas naturales y smoothies
- **20 Snacks** - Bocadillos saludables

**Total: 115+ items en el menú**

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 16 o superior
- npm o yarn

### Pasos de Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Iniciar el servidor de desarrollo:**
```bash
npm run dev
```

3. **Abrir en el navegador:**
```
http://localhost:3000
```

### Scripts Disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Construye para producción
npm run preview  # Previsualiza el build de producción
```

## 🏗️ Estructura del Proyecto

```
healthy-food-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Encabezado con logo y carrito
│   │   ├── CategoryFilter.jsx   # Filtros de categorías
│   │   ├── SearchBar.jsx        # Barra de búsqueda
│   │   ├── MenuCard.jsx         # Tarjeta individual de platillo
│   │   ├── MenuGrid.jsx         # Grid de tarjetas
│   │   └── Stats.jsx            # Estadísticas de items
│   ├── data/
│   │   └── menuData.js          # Base de datos del menú (115+ items)
│   ├── App.jsx                  # Componente principal
│   ├── App.css                  # Estilos globales
│   └── main.jsx                 # Punto de entrada
├── index.html                   # Template HTML
├── package.json                 # Dependencias
└── vite.config.js              # Configuración de Vite
```

## 🎨 Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **CSS3** - Estilos con variables CSS y grid/flexbox
- **JavaScript ES6+** - Lógica moderna

## 🔧 Características Técnicas

### Componentes Principales

1. **App.jsx**
   - Gestión de estado con hooks (useState, useMemo)
   - Lógica de filtrado y búsqueda
   - Sistema de carrito de compras

2. **MenuData.js**
   - Base de datos completa con 115+ items
   - Cada item incluye:
     - Nombre y descripción
     - Precio y calorías
     - Categoría
     - Etiquetas (vegano, proteico, sin gluten, etc.)
     - Emoji representativo

3. **Diseño Responsive**
   - Breakpoints: 768px y 480px
   - Grid adaptativo
   - Mobile-first approach

## 📱 Categorías de Comida

### 🌅 Desayunos
Bowl de Açaí, Tostadas de Aguacate, Pancakes de Avena, Omelette, Yogurt Griego, y más...

### 🍱 Comidas
Buddha Bowl, Ensalada César, Poke Bowl, Wrap de Falafel, Salmón a la Plancha, y más...

### 🌙 Cenas
Sopas saludables, Ensaladas, Pescado al vapor, Tortillas de claras, y más...

### 🍰 Postres
Mousse de Chocolate, Tarta de Queso Light, Helado de Plátano, Brownies saludables, y más...

### 🥤 Jugos y Bebidas
Jugos verdes, Smoothies proteicos, Aguas frescas, Batidos antioxidantes, y más...

### 🍿 Snacks
Hummus, Trail Mix, Chips de Kale, Edamame, Barritas proteicas, y más...

## 🎯 Características del Sistema de Filtrado

- **Filtro por Categoría:** Botones interactivos para cada categoría
- **Búsqueda en Tiempo Real:** Busca por cualquier término
- **Búsqueda Inteligente:** Busca en nombres, descripciones y etiquetas
- **Contador Dinámico:** Muestra items filtrados vs total

## 🌟 Etiquetas Disponibles

- 🌱 Vegano
- 🥛 Vegetariano
- 💪 Alto en Proteína
- 🔥 Bajo en Calorías
- 🚫 Sin Gluten
- 🧠 Omega-3
- 🌾 Fibra
- ⚡ Energético
- 🧘 Detox
- 🥗 Superalimento

## 📊 Información Nutricional

Cada platillo incluye:
- Conteo de calorías
- Etiquetas nutricionales
- Información de ingredientes principales

## 🛒 Sistema de Carrito

- Agregar items con un clic
- Contador de items en el carrito
- Notificaciones visuales al agregar items
- Gestión de cantidades

## 🎨 Paleta de Colores

- **Verde Principal:** #4caf50 (Representa frescura y salud)
- **Verde Oscuro:** #388e3c
- **Naranja Secundario:** #ff9800
- **Fondo:** #f5f7fa
- **Texto:** #2c3e50

## 📈 Futuras Mejoras

- [ ] Sistema de pedidos en línea
- [ ] Integración con pasarela de pagos
- [ ] Perfil de usuario y favoritos
- [ ] Calculadora nutricional
- [ ] Recomendaciones personalizadas
- [ ] Sistema de reseñas y calificaciones
- [ ] Aplicación móvil nativa
- [ ] Sistema de delivery tracking

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ para promover una alimentación saludable

## 📞 Soporte

Para preguntas o sugerencias, por favor abre un issue en el repositorio.

---

**¡Disfruta de una alimentación saludable! 🥗🍎🥤**
