Preguntas y respuestas
1. buscarPorTitulo(juegos, "RING") y el uso de toLowerCase

Usamos toLowerCase() tanto en el título del juego como en lo que escribe el usuario. Esto sirve para que no importe si se escribe con mayúsculas o minúsculas. Por ejemplo, si buscamos "ring", también va a encontrar "Elden Ring".

2. ¿Por qué buscarPorId usa find y no filter?

Porque find devuelve directamente el primer elemento que coincide con el ID que estamos buscando. En cambio, filter devuelve un array con todos los resultados que coinciden. Como cada juego tiene un ID diferente, conviene usar find.

3. Cómo construir obtenerGeneros sin métodos mágicos

Primero recorremos todos los juegos y vamos guardando sus géneros en un array. Antes de agregar uno nuevo, usamos includes() para comprobar si ya está. Si no está, lo agregamos con push(). De esta manera evitamos que se repitan los géneros.

4. ¿Dónde se puede desestructurar el juego en formatearJuego?

Se puede hacer de dos maneras. Una es directamente en los parámetros de la función y la otra es dentro de la función, usando const. Las dos formas sirven para obtener las propiedades del objeto, como el título y el género, sin tener que escribir juego.titulo y juego.genero todo el tiempo.

5. ¿Por qué el foco inicial va en un useEffect y no directamente en el cuerpo del componente? ¿Qué vale ref.current en el primer render?

Al principio, ref.current vale null porque el input todavía no está creado en la página. Por eso usamos useEffect, que se ejecuta después de que React muestra el componente. En ese momento ya podemos acceder al input y darle el foco.

6. El mensaje de error SÍ necesita un useState, pero los inputs NO. ¿Por qué?

El mensaje de error necesita useState porque puede cambiar según lo que pase y React tiene que actualizarlo en pantalla. Los inputs usan useRef, que nos permite obtener lo que escribió el usuario cuando envía el formulario, sin tener que actualizar el componente con cada letra.

7. La clave está escrita en un archivo .js que el navegador descarga. ¿Esto es seguro?

No, porque cualquier persona puede entrar a las herramientas del navegador y ver el código JavaScript. Por eso no es seguro guardar contraseñas en el frontend. En un proyecto real, las claves se deberían comprobar desde el backend, donde el usuario no puede acceder directamente al código.

8. La lista filtrada, ¿va en un useState? ¿O se puede calcular en cada render? ¿Qué problema traería guardarla en un estado aparte?

No hace falta guardarla en un useState, porque podemos obtenerla usando filter() cada vez que se actualiza el componente. Si la guardamos en otro estado, tendríamos que actualizarlo cada vez que cambien los filtros o los juegos, y podríamos terminar mostrando información incorrecta.

9. La trampa: ¿qué devuelve [].every(...)? Si buscás "xyz" y no queda ningún juego, ¿tiene que aparecer "Todos tienen 8 o más"? ¿Cómo lo evitás?

Cuando usamos every() en un array vacío, devuelve true, aunque no haya ningún juego. Para evitar que aparezca ese mensaje cuando no hay resultados, primero tenemos que comprobar que la lista tenga elementos. Esto se hace usando listaFiltrada.length > 0 antes de ejecutar every().

10. ¿Por qué la key es el id y no el índice del .map?

Porque el ID de cada juego es único y no cambia. En cambio, el índice depende de la posición que ocupa en la lista. Si filtramos o cambiamos el orden de los juegos, los índices pueden cambiar y React podría confundir los elementos. Por eso es mejor usar el ID.

11. ¿Qué pasa si el useEffect no tiene array de dependencias?

Si no le ponemos el array de dependencias, useEffect se ejecuta después de cada renderizado. Si dentro del efecto cambiamos un estado, se vuelve a renderizar el componente y el efecto se ejecuta otra vez. Esto puede generar un bucle infinito.

12. Hay juegos sin stock, ¿mira la lista completa o la filtrada?

Tiene que mirar la lista filtrada, porque es la que estamos mostrando en pantalla. Así, los avisos de stock solamente tienen en cuenta los juegos que quedaron después de aplicar los filtros.

13. Login no sabe que existe Home, y Home no sabe que existe Login. ¿Quién decide qué se muestra? ¿Por qué tiene que ser el padre de los dos?

El que decide es App.jsx, porque es el componente que contiene a Login y Home. También guarda el estado de la sesión. Según si el usuario inició sesión o no, muestra un componente u otro. Esto permite que los dos componentes no tengan que comunicarse directamente.

14. Si recargás la página estando logueado, volvés al login. ¿Por qué? ¿Qué haría falta para que no pase?

Esto pasa porque el estado de React se pierde cuando recargamos la página. Para evitarlo, podríamos usar localStorage, que permite guardar información en el navegador y recuperarla cuando volvemos a entrar. Así se podría mantener la sesión iniciada.