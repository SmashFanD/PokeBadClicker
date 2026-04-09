import { Button } from "../enums/button.js";

export function updateIndex(xIndex, yIndex, xLength, yLength) {
    let dx = 0, dy = 0;
    if (Input.keys.has('ArrowLeft')) dx -= 1;
    if (Input.keys.has('ArrowRight')) dx += 1;
    if (Input.keys.has('ArrowUp')) dy -= 1;
    if (Input.keys.has('ArrowDown')) dy += 1;
    return {
        x: (xIndex + dx + xLength) % xLength,
        y: (yIndex + dy + yLength) % yLength
    };
}
export function updateIndexY(yIndex, yLength, keyEvent) {
    let dy = 0
    if (keyEvent.key === 'ArrowUp') dy -= 1
    if (keyEvent.key === 'ArrowDown') dy += 1
    return (yIndex + dy + yLength) % yLength
}
export function updateIndexX(xIndex, xLength, keyEvent) {
    let dx = 0
    console.log(xIndex, xLength)
    if (keyEvent.key === 'ArrowLeft') dx -= 1
    if (keyEvent.key === 'ArrowRight') dx += 1
    return (xIndex + dx + xLength) % xLength
}

const KEY_MAP = {
    'z': Button.ACTION, 'Z': Button.ACTION,
    'x': Button.CANCEL, 'X': Button.CANCEL,
    'Enter': Button.MENU,
    'Shift': Button.STATS,
    'n': Button.CYCLE_NATURE, 'N': Button.CYCLE_NATURE,
    'a': Button.CYCLE_ABILITY, 'A': Button.CYCLE_ABILITY,
    'g': Button.CYCLE_GENDER, 'G': Button.CYCLE_GENDER,
    'f': Button.CYCLE_FORM, 'F': Button.CYCLE_FORM,
    's': Button.CYCLE_SHINY, 'S': Button.CYCLE_SHINY,
    'u': Button.SUBMIT, 'U': Button.SUBMIT,
    'ArrowUp': Button.UP,
    'ArrowRight': Button.RIGHT,
    'ArrowDown': Button.DOWN,
    'ArrowLeft': Button.LEFT
};

export function translateInput(key) {
    return KEY_MAP[key];
}