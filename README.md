# Museo Umbral

Una sala de museo en 3D que se recorre desde el navegador. Al hacer clic en un cuadro, la cámara se coloca delante y aparece su ficha: autor, fecha, técnica, medidas, dónde está la obra original, un poco de historia y un detalle en el que fijarse.

**[Ver la demo](https://matthew-garay.github.io/museo-3d/)**

![La sala con la ficha de La noche estrellada abierta](captura.png)

## Cómo se usa

- **Mirar:** arrastra con el ratón o el dedo.
- **Caminar:** `W A S D` o las flechas.
- **Ver una obra:** clic en el cuadro. Con *Obra anterior* y *Obra siguiente* recorres la sala entera, también solo con el teclado.
- **Enlazar una obra:** añade `#obra=N` a la dirección, por ejemplo [`#obra=4`](https://matthew-garay.github.io/museo-3d/#obra=4) para Las meninas.

## Cómo está hecho

Un único `index.html` con [Three.js](https://threejs.org/) 0.160, sin compilación ni dependencias que instalar.

- El suelo de madera se genera en un `<canvas>`; paredes, marcos y focos son geometría y luces de Three.js.
- Cada cuadro se escala según la proporción real de su imagen.
- Con la ficha abierta, el encuadre se desplaza al espacio libre: a la izquierda en escritorio, arriba en el móvil.
- Respeta `prefers-reduced-motion`: sin animaciones de cámara si el sistema lo pide.

Para probarlo en local hace falta un servidor (el navegador bloquea las texturas abiertas con `file://`):

```
python -m http.server 8000
```

y abrir http://localhost:8000.

## Créditos de las imágenes

Todas las obras son de dominio público. Las reproducciones provienen de Wikimedia Commons:

| Obra | Autor | Fuente |
|------|-------|--------|
| La noche estrellada (1889) | Vincent van Gogh | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:VanGogh-starry_night_ballance1.jpg) |
| La joven de la perla (c. 1665) | Johannes Vermeer | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1665_Girl_with_a_Pearl_Earring.jpg) |
| La gran ola de Kanagawa (c. 1831) | Katsushika Hokusai | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg) |
| Las meninas (1656) | Diego Velázquez | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Las_Meninas_%281656%29,_by_Velazquez.jpg) |
| El tres de mayo de 1808 en Madrid (1814) | Francisco de Goya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:El_Tres_de_Mayo,_by_Francisco_de_Goya,_from_Prado_thin_black_margin.jpg) |
| Impresión, sol naciente (1872) | Claude Monet | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Monet_-_Impression,_Sunrise.jpg) |
| El beso (1907–1908) | Gustav Klimt | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg) |
| El nacimiento de Venus (c. 1485) | Sandro Botticelli | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg) |
| La Gioconda (c. 1503–1519) | Leonardo da Vinci | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg) |
| El grito (1893) | Edvard Munch | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg) |

"Museo Umbral" es un museo ficticio creado para este proyecto.
