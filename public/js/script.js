let selectedGameBox = null;

function setSelectedColor(colorBox, selectColorBoxes) {
    if (selectedGameBox) {
        selectColorBoxes.forEach(selectColorBox => {
            selectColorBox.classList.remove("selectColorBox__active")
        });

        colorBox.classList.add("selectColorBox__active");

        selectedGameBox.classList.remove("color-pink");
        selectedGameBox.classList.remove("color-green");
        selectedGameBox.classList.remove("color-blue")
        selectedGameBox.classList.add(`color-${colorBox.id}`);
        console.log(selectedGameBox);
    }
}

function setSelectGameBox(gameBox, gameBoxes) {
    gameBoxes.forEach((box) => {
        box.dataset.select = "N";
        box.classList.remove("touchBlock_active");
    });
    gameBox.classList.add("touchBlock_active");
    selectedGameBox = gameBox;
    console.log(selectedGameBox);
}

document.addEventListener('DOMContentLoaded', function () {
    const selectColorBoxes = document.querySelectorAll('.selectColorBox');
    const gameBoxes = document.querySelectorAll(".touchBlock");

    selectColorBoxes.forEach(selectColorBox => {
        selectColorBox.addEventListener("mousedown", () => { setSelectedColor(selectColorBox, selectColorBoxes) });
    });


    gameBoxes.forEach((gameBox) => {
        gameBox.addEventListener("mousedown", () => {
            setSelectGameBox(gameBox, gameBoxes);
        });
    });
});