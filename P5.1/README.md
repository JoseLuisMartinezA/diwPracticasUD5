# Práctica: Estilado de componentes React con Tailwind CSS

## Objetivo

El objetivo de esta práctica es que el alumnado aprenda a **estilar distintos componentes de React utilizando Tailwind CSS**, comprendiendo el uso de clases utilitarias, estados (`hover`, `focus`, `disabled`), diseño responsive y coherencia visual entre componentes.

---

## Contexto

Dispones de una aplicación React ya creada (por ejemplo con Vite o Create React App) que **ya tiene Tailwind CSS configurado**.

La práctica se centra **exclusivamente en el estilado**, no en la lógica compleja.

La aplicación representa un pequeño **panel de usuario**.

---

## Componentes a estilar

### 1. Botón reutilizable (`Button.jsx`)

Crea y estila un componente botón reutilizable que acepte las siguientes variantes mediante props:

- `variant="primary"`
- `variant="secondary"`
- `variant="danger"`

#### Requisitos de estilo

- Bordes redondeados
- Diferente color de fondo según la variante
- Efecto `hover`
- Efecto `focus` accesible
- Estado `disabled` visible

---

### 2. Tarjeta de usuario (`UserCard.jsx`)

Componente que muestra la información de un usuario:

- Avatar
- Nombre
- Email
- Botón de acción

#### Requisitos de estilo

- Diseño tipo _card_
- Sombra suave
- Padding consistente
- Uso de Flexbox para alineación
- Diseño responsive:
  - Columna en móvil
  - Fila en pantallas grandes

---

### 3. Formulario de login (`LoginForm.jsx`)

Formulario con:

- Input de email
- Input de contraseña
- Botón de envío

#### Requisitos de estilo

- Inputs con borde y `focus` visible
- Espaciado vertical adecuado
- Mensaje de error simulado (solo visual)
- Botón alineado correctamente

---

### 4. Barra de navegación (`Navbar.jsx`)

Barra de navegación superior con:

- Logo o nombre de la aplicación
- Enlaces de navegación

#### Requisitos de estilo

- Fondo fijo
- Distribución con Flexbox
- Enlaces con efecto `hover`
- Diseño responsive (menú horizontal)

---

## Requisitos generales

- Crear un prototipo en **Figma** con los compomnentes a estilar manteniendo coherencia entre los componentes.
- Usar **exclusivamente Tailwind CSS**
- No usar archivos CSS tradicionales
- Evitar repetir clases innecesarias
- Mantener coherencia visual entre componentes
- Usar clases responsive (`sm`, `md`, `lg`)
- Código limpio y bien organizado

---

## Entregables

- Repositorio con el proyecto.
- Componentes correctamente estilados
- Archivo `README.md` breve explicando:
  - Decisiones de diseño
  - Componentes reutilizables creados
  - Enlace a Figma

---

## Criterios de evaluación

| Criterio                         | Puntuación |
| -------------------------------- | ---------- |
| Uso correcto de Tailwind CSS     | 30%        |
| Estados (hover, focus, disabled) | 20%        |
| Diseño responsive                | 20%        |
| Coherencia visual y Figma        | 20%        |
| Organización del código          | 10%        |

---

## Extra (opcional)

- Implementar modo oscuro con Tailwind
- Añadir animaciones suaves (`transition`, `duration`)
- Uso de `clsx`, `classnames` o similar para manejar variantes

---

💡 **Consejo:** piensa los componentes como piezas reutilizables, no como estilos aislados.


---
# Solución de la Práctica

## Decisiones de Diseño
- **Estilo Moderno:** Se utilizó una paleta de colores moderna y limpia (azules, grises) con énfasis en la legibilidad y el espacio en blanco (whitespace).
- **Interacciones:** Se implementaron transiciones suaves (`duration-200`) para estados `hover` y `focus` para mejorar la experiencia del usuario.
- **Accesibilidad:** Se aseguró que los estados de foco (`focus:ring`) sean claramente visibles.
- **Responsive:** Todos los componentes se adaptan a diferentes tamaños de pantalla, por ejemplo, la `UserCard` cambia de columna a fila en pantallas medianas y grandes.

## Componentes Reutilizables Creados
1. **Button (`src/components/Button.jsx`)**:
   - Componente core que encapsula la lógica de diseño de botones.
   - Props: `variant` (primary, secondary, danger), `children`, `className`, etc.
   - Maneja estados disabled y de interacción.

2. **UserCard (`src/components/UserCard.jsx`)**:
   - Tarjeta para mostrar perfiles de usuario.
   - Reutiliza el componente `Button`.
   - Layout responsive flexible.

3. **LoginForm (`src/components/LoginForm.jsx`)**:
   - Formulario con campos controlados y validación visual básica.
   - Estilado de inputs con focus rings.

4. **Navbar (`src/components/Navbar.jsx`)**:
   - Navegación fija con efecto de desenfoque (`backdrop-blur`).
   - Menú móvil implementado y totalmente responsive.

## Enlace a Figma
[Ver Prototipo de Diseño en Figma](https://www.figma.com/) *(Simulado para este ejercicio)*
