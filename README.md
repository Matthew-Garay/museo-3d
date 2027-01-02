<div align="center">

<img src="assets/logo.svg" alt="Logo de Museo Umbral" width="88">

# Museo Umbral

**Un museo en 3D que se recorre desde el navegador: dos salas y 25 obras maestras a tamaño real, cada una con su ficha.**

Three.js &nbsp;·&nbsp; HTML y JavaScript &nbsp;·&nbsp; Sin instalación

<br>

<p align="center">
  <a href="https://matthew-garay.github.io/museo-3d/"><img src="captura.png" alt="El jardín de las delicias en la pared del fondo, con su ficha abierta" width="900"></a><br>
  <sub><b>Sala con la ficha abierta</b> · autor, técnica, medidas e historia</sub>
</p>

</div>

<br>

## Cómo verlo

**En línea (recomendado):** entra en **[matthew-garay.github.io/museo-3d](https://matthew-garay.github.io/museo-3d/)**.

**En tu equipo:** hace falta un servidor, porque el navegador bloquea las texturas abiertas con `file://`.

```bash
git clone https://github.com/Matthew-Garay/museo-3d.git
cd museo-3d
```

```bash
python -m http.server 8000
```

Después abre <http://localhost:8000>.

## Requisitos

<table>
  <tr>
    <td align="center" valign="top" width="56"><img src="assets/requirements/navegador.svg" alt="" width="40" height="40"></td>
    <td valign="top"><b>Navegador actual con WebGL</b><br><sub>Funciona en computadora y en móvil.</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="56"><img src="assets/requirements/network.svg" alt="" width="40" height="40"></td>
    <td valign="top"><b>Conexión a internet</b><br><sub>Three.js se carga por CDN.</sub></td>
  </tr>
</table>

## Cómo se usa

- **Portada:** desplázate hacia abajo para recorrer el pasillo de entrada; la cámara se para ante cada cuadro y termina con el último a pantalla completa. Toca un cuadro (o pulsa `Enter`) para verlo de cerca y vuelve a tocar para regresar. *Entrar a la galería* pasa al museo en cualquier momento.
- **Mirar:** arrastra con el ratón o el dedo.
- **Caminar:** toca o haz clic en el suelo para ir hasta allí. Con teclado, `W A S D` o `↑ ↓` para avanzar, `← →` para girar y `Mayús` para correr.
- **Ver una obra:** clic en el cuadro o en su cartela, o `Enter` para abrir el que tienes delante. Con *Obra anterior* y *Obra siguiente* recorres el museo entero.
- **Ver de cerca:** doble clic en cualquier punto de un cuadro, o el botón *Ver de cerca* de la ficha, acerca la vista a ese detalle. `Esc` vuelve a la ficha.
- **Visita guiada:** recorre las 25 obras en orden, con una pausa de 9 segundos en cada una. Se detiene al tocar la pantalla o pulsar una tecla.
- **Sonido:** *Activar sonido* pone un ambiente de sala suave, generado en el navegador; empieza apagado.
- **Índice de obras:** lista de las 25 obras por sala, con buscador por título o artista.
- **En el móvil:** *Ocultar ficha* la pliega para ver la obra entera.
- **Enlazar una obra:** añade `#obra=N` a la dirección, por ejemplo [`#obra=6`](https://matthew-garay.github.io/museo-3d/#obra=6) para Las meninas.

## Cómo está hecho

Un `index.html` con [Three.js](https://threejs.org/) 0.160 y la portada en `portada.js` con [GSAP](https://gsap.com/) 3.12 y ScrollTrigger, todo desde CDN: sin compilación ni dependencias que instalar.

- Cada cuadro se cuelga a su tamaño real a partir de sus medidas, y cada sala se alarga sola para que quepan todas sus obras.
- Los marcos son tres anillos biselados (moldura, filete e interior) en tres estilos: oro con pátina, ébano y madera con paspartú.
- La luz es un baño uniforme por pared, con un halo suave tras cada obra: sin un foco por cuadro, funciona bien en móviles.
- Las cartelas, los rótulos, los textos de sala, el suelo de roble y la pátina del oro se dibujan en `<canvas>`.
- Cada sala tiene bancos con asiento de cuero, vasijas clásicas sobre pedestales en las esquinas (torneadas con `LatheGeometry`), catenarias de terciopelo ante Las meninas, El jardín de las delicias y la Gioconda, un cartel de salida y motas de polvo en el aire. Bancos y pedestales no se atraviesan.
- Todas las obras arrancan con copias ligeras de 1024 px (`img/m/`, 3,7 MB en total), las cercanas a la entrada primero; la versión de 2048 px solo se descarga al acercarse a menos de 7 m o al abrir la ficha, y nunca en móviles.
- Con la ficha abierta, el encuadre se desplaza al espacio libre: a la izquierda en escritorio, arriba en el móvil.
- La portada recorre un camino Catmull-Rom entre paredes y arcos: 3550 px de scroll con 0,38 s de suavizado, el 81,5 % para el trayecto y el 18,2 % para el acercamiento final (`power2.inOut`). Se carga aparte y se desmonta al entrar, así que un fallo de la CDN de GSAP no deja sin museo.
- Respeta `prefers-reduced-motion`: sin animaciones de cámara si el sistema lo pide; en la portada, la cámara salta de cuadro en cuadro.

## Estructura del proyecto

```text
museo-3d/
├── index.html    el museo completo
├── portada.js    el recorrido con scroll de la entrada
├── img/          obras a 2048 px, copias de 1024 px en img/m/ y recortes cuadrados de la portada en img/portada/
└── LICENSE
```

## Preguntas frecuentes

<details>
<summary><b>¿Las obras tienen su tamaño real?</b></summary>

Sí. Cada cuadro se cuelga a partir de sus medidas.

</details>

<details>
<summary><b>¿El Museo Umbral existe?</b></summary>

No. Es un museo ficticio creado para este proyecto.

</details>

<details>
<summary><b>¿Puedo enlazar una obra?</b></summary>

Sí: añade <code>#obra=N</code> a la dirección, por ejemplo <a href="https://matthew-garay.github.io/museo-3d/#obra=6">#obra=6</a> para Las meninas.

</details>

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
| Cristo crucificado (c. 1632) | Diego Velázquez | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cristo_crucificado.jpg) |
| La Venus del espejo (1647–1651) | Diego Velázquez | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diego_Vel%C3%A1zquez_-_Rokeby_Venus.jpg) |
| Retrato de Inocencio X (1650) | Diego Velázquez | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diego_Vel%C3%A1zquez,_Portrait_du_pape_Innocent_X,_1650,_huile_sur_toile,_140_%C3%97_120_cm,_Rome,_Galleria_Doria_Pamphilj_%28inv._237%29.jpg) |
| Las hilanderas (c. 1657) | Diego Velázquez | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vel%C3%A1zquez_-_La_F%C3%A1bula_de_Aracne_o_Las_Hilanderas_%28Museo_del_Prado,_1657-58%29.jpg) |
| La maja desnuda (c. 1795–1800) | Francisco de Goya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maja_desnuda_%28museo_del_Prado%29.jpg) |
| La maja vestida (c. 1800–1807) | Francisco de Goya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Goya_Maja_ubrana2.jpg) |
| El dos de mayo de 1808 en Madrid (1814) | Francisco de Goya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:El_dos_de_mayo_de_1808_en_Madrid.jpg) |
| Duelo a garrotazos (1820–1823) | Francisco de Goya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Duelo_a_garrotazos,_por_Goya.jpg) |
| El jardín de las delicias (c. 1490–1500) | El Bosco | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Garden_of_Earthly_Delights_by_Bosch_High_Resolution_2.jpg) |

## Contacto

<div align="center">

<a href="https://matthew-garay.github.io/museo-3d/" title="Página del proyecto"><img src="assets/contact/web.svg" alt="Página del proyecto" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/Matthew-Garay" title="GitHub"><img src="assets/contact/github.svg" alt="GitHub" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://www.linkedin.com/in/matthewgarayperez/" title="LinkedIn"><img src="assets/contact/linkedin.svg" alt="LinkedIn" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="mailto:1911.garay.perez@gmail.com" title="Gmail"><img src="assets/contact/gmail.svg" alt="Gmail" width="52" height="52"></a>

</div>

<br>

---

<div align="center">

<sub><b>Museo Umbral</b> &nbsp;·&nbsp; <a href="LICENSE">Licencia MIT</a></sub><br>
<sub>Obras de dominio público, de Wikimedia Commons.</sub>

</div>
