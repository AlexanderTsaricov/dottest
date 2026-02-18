
class Game {
    selectedGameBox = null;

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

    start() {
        const selectColorBoxes = document.querySelectorAll('.selectColorBox');
        const gameBoxes = document.querySelectorAll(".touchBlock");

        selectColorBoxes.forEach(selectColorBox => {
            selectColorBox.addEventListener("mousedown", () => { this.setSelectedColor(selectColorBox, selectColorBoxes) });
        });


        gameBoxes.forEach((gameBox) => {
            gameBox.addEventListener("mousedown", () => {
                this.setSelectGameBox(gameBox, gameBoxes);
            });
        });
    }

}

document.addEventListener('DOMContentLoaded', function () {
    const game = new Game();

    game.start();
});