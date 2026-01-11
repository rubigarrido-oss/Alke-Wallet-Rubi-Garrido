# Alke Wallet 💰

Una aplicación de billetera digital (Fintech) desarrollada como parte del proceso de evaluación, centrada en la gestión de fondos, transacciones y persistencia de datos mediante **LocalStorage**.

## 🚀 Características Principales

- **Gestión de Saldo**: Carga de fondos y actualización en tiempo real.
- **Transferencias**: Envío de dinero a contactos registrados con validación de saldo.
- **Historial de Movimientos**: Registro detallado de ingresos y egresos.
- **Gestión de Contactos**: Modales interactivos para añadir destinatarios.
- **Seguridad**: Validación de acceso (Login) y persistencia de datos.

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6+).
- **Frameworks/Librerías**: 
  - [Bootstrap 5.3](https://getbootstrap.com/) (Diseño UI).
  - [jQuery 3.7](https://jquery.com/) (Gestión de eventos).
- **Control de Versiones**: Git & GitHub.

## 📌 Guía de Flujo de Trabajo (Git Flow)

Para este proyecto se aplicó un flujo de trabajo estructurado basado en ramas para asegurar la integridad del código en `main`:

* `feature/login`: Implementación de la pantalla de acceso y seguridad básica.
* `feature/depositos`: Lógica para la carga de fondos y validación de enteros.
* `feature/transacciones`: Sistema de envío de dinero, agenda de contactos e historial.



## 💻 Instalación y Uso

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/alke-wallet.git](https://github.com/rubigarrido-oss/Alke-Wallet-Rubi-Garrido)
    ```
2.  **Ejecutar el proyecto:**
    Abre el archivo `index.html` directamente en tu navegador preferido. No requiere configuración de base de datos externa.

3.  **Credenciales de Acceso:**
    - **Usuario:** `user@wallet.com`
    - **Contraseña:** `123456`

## 📋 Detalles de la Implementación (Punto 7)

- **Persistencia:** Se utiliza `localStorage` para garantizar que el saldo y las transacciones no se borren al refrescar la página.
- **Validación de Datos:** El sistema impide realizar transferencias si el monto supera el saldo disponible y valida que los depósitos sean números enteros positivos.
- **Mensajes de Commit:** Se utilizaron mensajes claros y descriptivos siguiendo buenas prácticas (Ej: `feat: implementar validación de saldo en tiempo real`).

---
Desarrollado con ❤️ para la evaluación de Alke Wallet.

Creado por Rubi Garrido 