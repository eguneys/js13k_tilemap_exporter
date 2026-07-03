import { box_intersects } from "./collision"
import { colors } from "./colors"
import { renderThunks } from "./graphics_commands"
import { Mouse } from "./mouse"

const Tiles = ['rock', 'plnt']
type Tiles = typeof Tiles[number]

function render_tile(tile: Tiles, x: number, y: number) {
    renderThunks[tile](cx, x, y)
}

function render_tool_thumbnail(i: number, j: number) {
    let tile = Tiles[i * 2 + j]
    let { x, y, w, h } = tool_box(i, j)
    render_tile(tile, x + w / 2, y + h / 2)
}

function tool_box(i: number, j: number) {
    return { x: 3 + i * 21, y: 3 + j * 21, w: 20, h: 20 }
}

function cursor_box() {
    return { x: cursor.x - 4, y: cursor.y - 4, w: 4, h: 4 }
}

let hover_tool = { i: -1, j: -1 }
function update_editor() {
    cursor.x = mouse.is_hovering.x
    cursor.y = mouse.is_hovering.y


    hover_tool = { i: -1, j: - 1 }
    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 8; j++) {
            if (box_intersects(tool_box(i, j), cursor_box())) {
                hover_tool = { i, j }
            }
        }
    }
}

function render_editor() {
    cx.fillStyle = colors.cloudy
    cx.fillRect(2, 2, 43, 180 - 4)

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 8; j++) {
            if (hover_tool.i === i && hover_tool.j === j) {
                cx.fillStyle = colors.bone
            } else {
                cx.fillStyle = colors.amber
            }
            cx.fillRect(3 + i * 21, 3 + j * 21, 20, 20)

            render_tool_thumbnail(i, j)
        }
    }

    cx.fillStyle = colors.accent
    cx.beginPath()
    cx.arc(cursor.x, cursor.y, 2, Math.PI * 0.5, Math.PI * 2)
    cx.fill()
}


type Cursor = any
let cursor: Cursor

export function _init() {
    cursor = { x: 0, y: 0 }
}

export function _update() {
    update_editor()
}

export function _render() {
    let sx = vwidth / 320
    let sy = vheight / 180
    cx.setTransform(sx, 0, 0, sy, 0, 0)

    cx.fillStyle = colors.amber
    cx.fillRect(0, 0, 320, 180)

    cx.fillStyle = colors.westar
    cx.fillRect(1, 1, 320 - 2, 180 - 2)

    render_editor()
}


let cx: CanvasRenderingContext2D
export function _set_ctx(ctx: CanvasRenderingContext2D) {
    cx = ctx
}

let vwidth = 0
let vheight = 0
let vtop = 0
let vleft = 0
export function _set_viewport(top: number, left: number, width: number, height: number) {
    vwidth = width
    vheight = height
    vtop = top
    vleft = left
    mouse?.set_bounds(top, left, vwidth, vheight, 320, 180)
}



let mouse: Mouse
export function _set_canvas(canvas: HTMLCanvasElement) {
    mouse = Mouse.bindTo(canvas)
    mouse.set_bounds(vtop, vleft, vwidth, vheight, 320, 180)
}