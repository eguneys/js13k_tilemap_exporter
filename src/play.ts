import { Keyboard } from "./keyboard"

const colors = {
    bone: '#e3d6c0',
    amber: '#d3c5b6',
    nomad: '#b8aea3',
    cloudy: '#afa59d',
    westar: '#e0dfd7'
}


export function _init() {

}

export function _update() {

}

export function _render() {
    let sx = vwidth / 320
    let sy = vheight / 180
    cx.setTransform(sx, 0, 0, sy, 0, 0)

    cx.fillStyle = colors.amber
    cx.fillRect(0, 0, 320, 180)

    cx.fillStyle = colors.westar
    cx.fillRect(1, 1, 320 - 2, 180 - 2)

}


let cx: CanvasRenderingContext2D
export function _set_ctx(ctx: CanvasRenderingContext2D) {
    cx = ctx
}

let vwidth = 0
let vheight = 0
export function _set_viewport(_top: number, _left: number, width: number, height: number) {
    vwidth = width
    vheight = height
}


let keyboard: Keyboard
export function _set_canvas(canvas: HTMLCanvasElement) {
    keyboard = Keyboard.bindTo(canvas)
    keyboard.add_keymapping('w', 'look-up')
    keyboard.add_keymapping('a', 'go-right')
    keyboard.add_keymapping('s', 'go-left')
    keyboard.add_keymapping('d', 'look-down')
    keyboard.add_keymapping('j', 'jump')
    keyboard.add_keymapping('i', 'dash')
}