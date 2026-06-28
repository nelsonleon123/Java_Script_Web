# Guía 4 - JavaScript básico aplicado a la web 

## Descripción 
Este proyecto corresponde a la Guía 4 del Trimestre 1 de ADSO. Consiste en el desarrollo de una miniaplicación interactiva (Calculadora de Promedios) que procesa los datos ingresados por el usuario, realiza validaciones en tiempo real y renderiza los resultados en el DOM sin recargar la página.

## Tecnologías utilizadas 
- HTML5 (Estructura semántica)
- CSS3 (Estilos visuales y componentes)
- JavaScript ES6 (Lógica de programación y manipulación del DOM)
- Git & GitHub (Control de versiones)

## Funcionalidades 
- **Captura de Datos:** Interceptación del evento `submit` en el formulario para procesar la información del aprendiz.
- **Validación de Campos:** Control estricto que impide campos vacíos en el nombre y restringe las notas al rango de 0.0 a 5.0.
- **Cálculo de Promedio:** Procesamiento matemático de las tres notas ingresadas.
- **Resultado Dinámico:** Inserción de bloques HTML en pantalla cambiando el color del estado de forma condicional (Verde para Aprobado, Rojo para No aprobado).

## Estructura del proyecto 
- `index.html`: Estructura del formulario y contenedor de resultados.
- `css/estilos.css`: Diseño, tipografía y clases de estado visual.
- `js/app.js`: Manejo de eventos, lógica de promedios y control de alertas.
- `capturas/`: Repositorio local de evidencias gráficas del sistema.

---

## 📸 Evidencias de Funcionamiento

### 1. Interfaz y Entorno Base
*   **Consola limpia de errores:**
    ![Consola sin errores](./capturas/consola_sin_errores.png)
*   **Renderización Inicial:**
    ![Interfaz Inicial](./capturas/interfaz_inicial.png)

### 2. Validaciones y Control de Errores
*   **Filtro de Nombre Obligatorio:**
    ![Validación Nombre](./capturas/validacion_nombre.png)
*   **Restricción de Rango de Notas (0 a 5):**
    ![Validación Notas](./capturas/validacion_notas.png)

### 3. Resultados del Sistema
*   **Estado: Aprobado (Promedio >= 3.0):**
    ![Resultado Aprobado](./capturas/resultado_aprobado.png)
*   **Estado: No Aprobado (Promedio < 3.0):**
    ![Resultado No Aprobado](./capturas/resultado_no_aprobado.png)

### 4. Reto Autónomo (Módulo Opcional)
*   **Saludo Inicial No Visualizado:**
    ![Reto Bajo Saludo Oculto](./capturas/reto_bajo_saludo_no_visualizado.png)
*   **Despliegue de Saludo Visualizado:**
    ![Reto Bajo Saludo Activo](./capturas/reto_bajo_saludo_visualizado.png)

---

## Cómo ejecutar 
1. Clona el repositorio o descarga la carpeta del proyecto.
2. Abre el archivo `index.html` directamente en tu navegador web o utiliza la extensión **Live Server** desde Visual Studio Code.

## Autor 
Nelson Fabio Leon Rodriguez
