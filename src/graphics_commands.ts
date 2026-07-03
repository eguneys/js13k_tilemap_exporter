import { colors } from "./colors"

export type RenderCtx = { x: number, y: number }
export type RenderThunk = (cx: CanvasRenderingContext2D, rx: RenderCtx, x: number, y: number) => void

export function parseGraphicsCommands(command: string) {
    let thunk: RenderThunk[] = []
    for (let cmd of command.split(' ')) {

        if (cmd.includes(':')) {
            let [color, xy] = cmd.split(':')

            let [x, y] = xy.split(',')
            if (colors[color as 'bone'] !== undefined) {
                thunk.push((cx: CanvasRenderingContext2D, rx: RenderCtx) => {
                    cx.fillStyle = colors[color as 'bone']
                })
            }
            thunk.push((cx: CanvasRenderingContext2D, rx: RenderCtx) => {
                cx.beginPath()
                rx.x = parseInt(x)
                rx.y = parseInt(y)
            })
            continue
        }

        let m = cmd.match(/sq(\d*)/)

        if (m) {
            let w = parseInt(m[1])
            thunk.push((cx: CanvasRenderingContext2D, rx: RenderCtx, x: number, y: number) => {
                cx.fillRect(rx.x + x - w / 2, rx.y + y - w / 2, w, w)
                cx.fill()
            })
            continue
        }


        m = cmd.match(/v(\d*)/)

        if (m) {
            let w = parseInt(m[1])
            let h = w * 2
            thunk.push((cx: CanvasRenderingContext2D, rx: RenderCtx, x: number, y: number) => {
                cx.fillRect(rx.x + x - w / 2, rx.y + y - h / 2, w, h)
                cx.fill()
            })
            continue
        }
    }
    return (cx: CanvasRenderingContext2D, x: number, y: number) => {
        let rx = { x: 0, y: 0 }
        for (let cmd of thunk) {
            cmd(cx, rx, x, y)
        }
    }
}

export const renderThunks: Record<string, (cx: CanvasRenderingContext2D, x: number, y: number) => void> = {
    'rock': parseGraphicsCommands('cloudy:0,0 sq10 nomad:3,3 sq5 :-1,-1 sq5 :3,-1 sq7 cloudy:0,0 sq5'),
    'plnt': parseGraphicsCommands('cloudy:0,0 v5')
}