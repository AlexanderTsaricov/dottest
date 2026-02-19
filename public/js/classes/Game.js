export default class Game {
    selectedGameBox = null;
    anotherGameBox = null;
    mooving = false;
    moovingGameBox = null;
    startMouseCoordinate = null;
    connectedElements = [];
    unconnectBtn = null;

    removeActiveColorClasses() {
        const activeColors = document.querySelectorAll(".selectColorBox__active");
        activeColors.forEach((activeColor) => {
            activeColor.classList.remove("selectColorBox__active");
        });
    }

    setSelectedColor(colorBox) {
        if (this.selectedGameBox) {
            this.removeActiveColorClasses();

            colorBox.classList.add("selectColorBox__active");

            this.selectedGameBox.classList.remove("color-pink");
            this.selectedGameBox.classList.remove("color-green");
            this.selectedGameBox.classList.remove("color-blue")
            this.selectedGameBox.classList.add(`color-${colorBox.id}`);
            this.selectedGameBox.dataset.color = colorBox.id;
        }
    }

    setActiveColor(color) {
        const colorBox = document.querySelector(`#${color}`);
        this.removeActiveColorClasses();
        colorBox.classList.add("selectColorBox__active");
    }

    setSelectGameBox(gameBox, gameBoxes) {
        gameBoxes.forEach((box) => {
            box.dataset.select = "N";
            box.classList.remove("touchBlock_active");
        });
        gameBox.classList.add("touchBlock_active");
        this.selectedGameBox = gameBox;
        this.setActiveColor(gameBox.dataset.color);
    }

    mooveGameBox(box, mouseMooveEvent) {
        const gameContainer = document.querySelector(".gameContainer");
        const rectGameBox = box.getBoundingClientRect();
        const rectContainer = gameContainer.getBoundingClientRect();
        const offsetGameBoxX = rectGameBox.left - rectContainer.left;
        const offsetGameBoxY = rectGameBox.top - rectContainer.top;

        // Координаты мыши
        const mouseX = mouseMooveEvent.pageX;
        const mouseY = mouseMooveEvent.pageY;
        let flag = true;

        // Новая позиция блока
        const newPosX = mouseX - this.startMouseCoordinate[0] + offsetGameBoxX;
        const newPosY = mouseY - this.startMouseCoordinate[1] + offsetGameBoxY;

        this.connectedElements.forEach((element) => {
            if (box !== element) {
                const rectElement = element.getBoundingClientRect();
                const offsetElementX = rectElement.left - rectContainer.left;
                const offsetElementY = rectElement.top - rectContainer.top;

                const newElementPosX = mouseX - this.startMouseCoordinate[0] + offsetElementX;
                const newElementPosY = mouseY - this.startMouseCoordinate[1] + offsetElementY;

                if (newElementPosX >= 0 && newElementPosY >= 0 && newElementPosX <= 650 && newElementPosY <= 650 && newPosX >= 0 && newPosY >= 0 && newPosX <= 650 && newPosY <= 650) {
                    element.style.left = `${newElementPosX}px`;
                    element.style.top = `${newElementPosY}px`;
                } else {
                    flag = false;
                }

            }
        });

        if (newPosX >= 0 && newPosY >= 0 && newPosX <= 650 && newPosY <= 650 && flag) {
            box.style.left = `${newPosX}px`;
            box.style.top = `${newPosY}px`;
        }
    }

    getBooleanCompound(box_1, box_2) {
        const rectBox_1 = box_1.getBoundingClientRect();
        const rectBox_2 = box_2.getBoundingClientRect();

        const offsetBox_1 = [rectBox_1.left, rectBox_1.right, rectBox_1.top, rectBox_1.bottom];
        const offsetBox_2 = [rectBox_2.left, rectBox_2.right, rectBox_2.top, rectBox_2.bottom];
        let result = false;
        const resultOffset = [
            offsetBox_1[0] - offsetBox_2[1],
            offsetBox_1[1] - offsetBox_2[0],
            offsetBox_1[2] - offsetBox_2[3],
            offsetBox_1[3] - offsetBox_2[2]
        ]
        //console.log(resultOffset);
        if (resultOffset[1] == 0) {
            if (resultOffset[3] >= 0 && resultOffset[3] <= 300) {
                result = true;
            }
        }

        if (resultOffset[3] == 0) {
            if (resultOffset[1] >= 0 && resultOffset[1] <= 300) {
                result = true;
            }
        }

        if (resultOffset[0] == 0) {
            if (resultOffset[2] <= 0 && resultOffset[2] >= -300) {
                result = true;
            }
        }

        if (resultOffset[2] == 0) {
            if (resultOffset[0] <= 0 && resultOffset[0] >= -300) {
                result = true;
            }
        }

        if (result) {
            this.unconnectBtn.disabled = false;
        } else {
            this.unconnectBtn.disabled = true;
        }

        return result;
    }

    unconnect() {
        if (this.unconnectBtn && !this.unconnectBtn.disabled) {
            this.connectedElements.forEach(element => {
                if (element !== this.selectedGameBox) {
                    element.style.top = "10px";
                    element.style.left = "10px";
                } else {
                    element.style.top = "629px";
                    element.style.left = "629px";
                }
            });

            this.connectedElements = [];

            this.unconnectBtn.disabled = true;
        }
    }

    mooveActiveGameBox() {
        const gameContainer = document.querySelector(".gameContainer");
        gameContainer.addEventListener("mousemove", (event) => {
            if (this.mooving && this.moovingGameBox && this.startMouseCoordinate) {

                this.mooveGameBox(this.moovingGameBox, event);
                this.anotherGameBox.forEach(element => {
                    if (this.getBooleanCompound(this.moovingGameBox, element) && !this.connectedElements.includes(element)) {
                        this.connectedElements.push(this.moovingGameBox, element);
                    }
                });

                const mouseX = event.pageX;
                const mouseY = event.pageY;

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
        const btn = document.querySelector(".unconnectBtn");

        this.unconnectBtn = btn;

        btn.addEventListener("click", () => {
            this.unconnect();
        });

        selectColorBoxes.forEach(selectColorBox => {
            selectColorBox.addEventListener("mousedown", () => {
                this.setSelectedColor(selectColorBox);
            });

        });


        gameBoxes.forEach((gameBox) => {
            gameBox.addEventListener("mousedown", (event) => {
                this.setSelectGameBox(gameBox, gameBoxes);
                this.mooving = true;
                this.moovingGameBox = gameBox;

                const mouseX = event.pageX;
                const mouseY = event.pageY;

                this.startMouseCoordinate = [mouseX, mouseY];
                this.anotherGameBox = [];
                gameBoxes.forEach((item) => {
                    if (gameBox !== item) {
                        this.anotherGameBox.push(item);
                    }
                });
            });
        });

        gameContainer.addEventListener("mouseup", () => {
            this.mooving = false;
            this.moovingGameBox = null;
            this.startMouseCoordinate = null;
            this.anotherGameBox = null;
        });

        this.mooveActiveGameBox();
    }
}