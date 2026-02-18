export default class Game {
    selectedGameBox = null;
    mooving = false;

    setSelectedColor(colorBox, selectColorBoxes) {
        if (this.selectedGameBox) {
            selectColorBoxes.forEach(selectColorBox => {
                selectColorBox.classList.remove("selectColorBox__active")
            });

            colorBox.classList.add("selectColorBox__active");

            this.selectedGameBox.classList.remove("color-pink");
            this.selectedGameBox.classList.remove("color-green");
            this.selectedGameBox.classList.remove("color-blue")
            this.selectedGameBox.classList.add(`color-${colorBox.id}`);
        }
    }

    setSelectGameBox(gameBox, gameBoxes) {
        gameBoxes.forEach((box) => {
            box.dataset.select = "N";
            box.classList.remove("touchBlock_active");
        });
        gameBox.classList.add("touchBlock_active");
        this.selectedGameBox = gameBox;
    }

    mooveGameBox(gameBox, eventMouseDown) {

        const mouseX = eventMouseDown.pageX;
        const mouseY = eventMouseDown.pageY;
        const startCoordinate = [mouseX, mouseY];
        gameBox.addEventListener("mousemove", (event) => {


            if (this.mooving) {

                // Расстояние от края игровой площадки до края блока
                const gameContainer = document.querySelector(".gameContainer");
                const rectGameBox = gameBox.getBoundingClientRect();
                const rectContainer = gameContainer.getBoundingClientRect();
                const offsetGameBoxX = rectGameBox.left - rectContainer.left;
                const offsetGameBoxY = rectGameBox.top - rectContainer.top;

                // Координаты мыши
                const mouseX = event.pageX;
                const mouseY = event.pageY;

                // Новая позиция блока
                const newPosX = mouseX - startCoordinate[0] + offsetGameBoxX;
                const newPosY = mouseY - startCoordinate[1] + offsetGameBoxY;

                if (newPosX >= 0 && newPosY >= 0 && newPosX <= 650 && newPosY <= 650) {
                    gameBox.style.left = `${newPosX}px`;
                    gameBox.style.top = `${newPosY}px`;
                }
                startCoordinate[0] = mouseX;
                startCoordinate[1] = mouseY;

                gameContainer.addEventListener("mouseup", () => {
                    this.mooving = false;
                    console.log(this.mooving);
                })
            }

        });
    }

    start() {
        console.log("start");
        const selectColorBoxes = document.querySelectorAll('.selectColorBox');
        const gameBoxes = document.querySelectorAll(".touchBlock");

        selectColorBoxes.forEach(selectColorBox => {
            selectColorBox.addEventListener("mousedown", () => {
                this.setSelectedColor(selectColorBox, selectColorBoxes);
            });

        });


        gameBoxes.forEach((gameBox) => {
            gameBox.addEventListener("mousedown", (event) => {
                this.setSelectGameBox(gameBox, gameBoxes);
                this.mooving = true;
                this.mooveGameBox(gameBox, event);
            });
        });
    }
}