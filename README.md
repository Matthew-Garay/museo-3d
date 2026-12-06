# Museo Umbral

Una galería de museo en 3D que se recorre desde el navegador, con 17 obras maestras colgadas a su tamaño real, en marcos dorados y con su cartela debajo. Al hacer clic en un cuadro o en su cartela, la cámara se coloca delante y aparece su ficha: autor, fecha, técnica, medidas, dónde está la obra original, un poco de historia y un detalle en el que fijarse.

**[Ver la demo](https://matthew-garay.github.io/museo-3d/)**

![El jardín de las delicias en la pared del fondo, con su ficha abierta](captura.png)

## Cómo se usa

- **Mirar:** arrastra con el ratón o el dedo.
- **Caminar:** `W A S D` o las flechas.
- **Ver una obra:** clic en el cuadro o en su cartela. Con *Obra anterior* y *Obra siguiente* recorres la galería entera, también solo con el teclado.
- **Enlazar una obra:** añade `#obra=N` a la dirección, por ejemplo [`#obra=3`](https://matthew-garay.github.io/museo-3d/#obra=3) para Las meninas.

## Cómo está hecho

Un único `index.html` con [Three.js](https://threejs.org/) 0.160, sin compilación ni dependencias que instalar.

- Cada cuadro se cuelga a su tamaño real a partir de sus medidas, y la galería se alarga sola para que quepan todos.
- Los marcos son tres anillos biselados (moldura, filete y lino) con material de oro y reflejos de un mapa de entorno.
- Las cartelas, el suelo de roble y el relieve del oro se dibujan en `<canvas>`; cada cuadro tiene su foco colgado de un raíl.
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
| La fragua de Vulcano (1630) | Diego Velázquez | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vel%C3%A1zquez_-_La_Fragua_de_Vulcano_%28Museo_del_Prado,_1630%29.jpg) |
| La rendición de Breda (1634–1635) | Diego Velázquez | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Velazquez-The_Surrender_of_Breda.jpg) |
| La familia de Carlos IV (1800) | Francisco de Goya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:La_familia_de_Carlos_IV,_por_Francisco_de_Goya.jpg) |
| Saturno devorando a su hijo (1819–1823) | Francisco de Goya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Francisco_de_Goya,_Saturno_devorando_a_su_hijo_%281819-1823%29.jpg) |
| Vista de Delft (c. 1660–1661) | Johannes Vermeer | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_View_of_Delft_-_92_-_Mauritshuis.jpg) |
| El arte de la pintura (c. 1666–1668) | Johannes Vermeer | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Art_of_Painting_-_Google_Art_Project.jpg) |
| El jardín de las delicias (c. 1490–1500) | El Bosco | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Garden_of_Earthly_Delights_by_Bosch_High_Resolution_2.jpg) |

"Museo Umbral" es un museo ficticio creado para este proyecto.
