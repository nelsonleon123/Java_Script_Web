###############12. Preguntas de análisis ####################

#22.	¿Qué función cumple JavaScript en una página web?

R\ JavaScript cumple la función de darle interactividad y comportamiento a una página web. Permite responder a acciones del usuario, validar formularios, realizar cálculos, modificar contenido en pantalla y hacer que la página sea dinámica sin necesidad de recargarla.

#23.	¿Cuál es la diferencia entre HTML, CSS y JavaScript?

R\ HTML se encarga de la estructura y el contenido de la página, CSS se ocupa del diseño y la presentación visual, y JavaScript controla la lógica, la interacción y el comportamiento de los elementos en la web.

#24.	¿Qué es el DOM?

R\ El DOM, o Document Object Model, es la representación de la estructura de una página web que JavaScript puede leer y modificar. Gracias al DOM se pueden seleccionar elementos, cambiar textos, agregar contenido o reaccionar a eventos.

#25.	¿Qué es un evento?

R\ Un evento es una acción que ocurre dentro de la página web, como hacer clic en un botón, escribir en un campo, enviar un formulario o cargar la página. JavaScript puede detectar esos eventos y ejecutar instrucciones en respuesta.

#26.	¿Para qué sirve addEventListener?

R\ addEventListener sirve para escuchar eventos en un elemento de la página. Por ejemplo, permite detectar cuándo un usuario hace clic en un botón o cuándo se envía un formulario, para ejecutar una función determinada.

#27.	¿Qué hace preventDefault en un formulario?

R\ preventDefault evita el comportamiento predeterminado de un formulario o de otro elemento. En un formulario, se usa para impedir que la página se recargue automáticamente al enviarlo, lo que permite procesar los datos con JavaScript.

#28.	¿Qué diferencia hay entre textContent e innerHTML?

R\ La diferencia entre textContent e innerHTML es que textContent inserta o lee solo texto plano, mientras que innerHTML permite insertar o leer contenido HTML, incluyendo etiquetas como títulos, párrafos o listas.

#29.	¿Por qué es importante validar los datos ingresados por el usuario?

R\ Es importante validar los datos ingresados por el usuario para asegurar que la información sea correcta, evitar errores en la aplicación y mejorar la experiencia del usuario. También ayuda a prevenir resultados incorrectos o comportamientos inesperados.

#30.	¿Qué error tuvo durante el taller y cómo lo solucionó?

R\ Durante el taller, uno de los errores más comunes fue que el formulario recargaba la página y no mostraba el resultado. Esto se solucionó agregando preventDefault() dentro del evento submit para controlar el envío del formulario desde JavaScript.

#31.	¿Qué aprendió construyendo esta miniaplicación?

R\ Construyendo esta miniaplicación aprendí a relacionar HTML, CSS y JavaScript en un proyecto real. También aprendí a capturar datos desde un formulario, validar entradas, usar eventos, manipular el DOM y mostrar resultados dinámicos en pantalla.

#############20. Preguntas de sustentación############# 

#32.	¿Qué archivo contiene la estructura de la aplicación?

R/ El archivo que contiene la estructura de la aplicación es index.html, porque allí se organizan los elementos visibles como el formulario, los campos de entrada, los botones y la sección donde se muestra el resultado.

#33.	¿Qué archivo contiene los estilos?

R/ El archivo que contiene los estilos es css/estilos.css. En ese archivo se define la apariencia visual de la aplicación, como colores, tamaños, márgenes, bordes y distribución de los elementos.

#34.	¿Qué archivo contiene la lógica?

R/ El archivo que contiene la lógica es js/app.js. Allí se programa el comportamiento de la aplicación, como capturar datos, validarlos, calcular el promedio y mostrar el resultado.

#35.	¿Cómo vinculó JavaScript con HTML?

R/ JavaScript se vinculó con HTML usando la etiqueta <script src="js/app.js"></script>, ubicada antes de cerrar la etiqueta body. De esta manera, el navegador carga el archivo JavaScript y puede ejecutar su contenido en la página.

#36.	¿Qué hace getElementById?

R/ getElementById permite buscar y seleccionar un elemento del HTML por medio de su identificador único. Gracias a esta función, JavaScript puede acceder a campos, botones o secciones específicas para leer o modificar su contenido.

#37.	¿Qué hace addEventListener?

R/ addEventListener se utiliza para escuchar eventos en un elemento. Por ejemplo, en esta aplicación permite detectar cuándo se envía el formulario para ejecutar una función que procese los datos ingresados.

#38.	¿Por qué usó preventDefault?

R/ Se usó preventDefault() para evitar que el formulario recargue la página al enviarse. Esto permite que los datos se procesen con JavaScript y que el resultado aparezca en pantalla sin perder la información ingresada.

#39.	¿Qué función cumple validarNota?

R/ La función validarNota sirve para comprobar que cada nota esté dentro del rango permitido, es decir, entre 0 y 5. Si una nota no cumple esa condición, la aplicación muestra un mensaje de error y no continúa con el cálculo.

#40.	¿Cómo se calcula el promedio?

R/ El promedio se calcula sumando las tres notas ingresadas y dividiendo el resultado entre 3. En el código se hace con una función similar a esta: (n1 + n2 + n3) / 3.

#41.	¿Qué error encontró y cómo lo solucionó?

R/ Un error común fue que el formulario recargaba la página y no mostraba el resultado. Esto se solucionó agregando preventDefault() dentro del evento submit, para controlar el envío desde JavaScript y evitar la recarga automática.

#42.	¿Qué cambiaría para mejorar la aplicación?

R/ Para mejorar la aplicación, agregaría mensajes de error más claros, un botón para limpiar el formulario, una mejor clasificación del desempeño del aprendiz y un historial temporal de resultados. También podría mejorar el diseño visual para hacerlo más atractivo y fácil de usar.

Enlace del repositorio: https://github.com/nelsonleon123/Java_Script_Web