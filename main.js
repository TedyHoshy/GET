function changecolor(newcolor) {
            let elem = document.getElementById('para');
            elem.style.color = newcolor;

            if (newcolor === 'blue') {
                document.body.style.backgroundColor = 'lightblue';
            }

            if (newcolor === 'red') {
                document.body.style.backgroundColor = 'pink'
            }

            let sonido = new Audio('sonido/' + newcolor + '.mp3');
            sonido.play();
        }