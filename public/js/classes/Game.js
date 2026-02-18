export default class Game {
    selectedGameBox = null;
    mooving = false;
    moovingGameBox = null;
    startMouseCoordinate = null;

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

    mooveGameBox() {
        const gameContainer = document.querySelector(".gameContainer");
        gameContainer.addEventListener("mousemove", (event) => {
            if (this.mooving && this.mooveGameBox && this.startMouseCoordinate) {

                // Расстояние от края игровой площадки до края блока
                const gameContainer = document.querySelector(".gameContainer");
                const rectGameBox = this.moovingGameBox.getBoundingClientRect();
                const rectContainer = gameContainer.getBoundingClientRect();
                const offsetGameBoxX = rectGameBox.left - rectContainer.left;
                const offsetGameBoxY = rectGameBox.top - rectContainer.top;

                // Координаты мыши
                const mouseX = event.pageX;
                const mouseY = event.pageY;

                // Новая позиция блока
                const newPosX = mouseX - this.startMouseCoordinate[0] + offsetGameBoxX;
                const newPosY = mouseY - this.startMouseCoordinate[1] + offsetGameBoxY;

                if (newPosX >= 0 && newPosY >= 0 && newPosX <= 650 && newPosY <= 650) {
                    this.moovingGameBox.style.left = `${newPosX}px`;
                    this.moovingGameBox.style.top = `${newPosY}px`;
                }
                this.startMouseCoordinate[0] = mouseX;
                this.startMouseCoordinate[1] = mouseY;
            }
        });
    }

    start() {
        console.log("start");
        const selectColorBoxes = document.querySelectorAll('.selectColorBox');
        const gameBoxes = document.querySelectorAll(".touchBlock");
        const gameContainer = document.querySelector(".gameContainer");

        selectColorBoxes.forEach(selectColorBox => {
            selectColorBox.addEventListener("mousedown", () => {
                this.setSelectedColor(selectColorBox, selectColorBoxes);
            });

        });


        gameBoxes.forEach((gameBox) => {
            gameBox.addEventListener("mousedown", (event) => {
                this.setSelectGameBox(gameBox, gameBoxes);
                this.mooving = true;
                this.moovingGameBox = gameBox;

                const mouseX = event.pageX;
                const mouseY = event.pageY;

                this.startMouseCoordinate = [mouseX, mouseY]
            });
        });

        gameContainer.addEventListener("mouseup", () => {
            this.mooving = false;
            this.moovingGameBox = null;
            this.startMouseCoordinate = null;
        });

        this.mooveGameBox();
    }
}