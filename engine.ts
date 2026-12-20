/**
 * made by miniaturity
 * 
 * a simple svelte game engine for 2D canvases
 *  thanks for reading :)
 */


type EasingFunction = (t: number) => number;

export class Engine {

}


class Renderer {
    ctx: CanvasRenderingContext2D

    constructor(ctx: CanvasRenderingContext2D) {
        this.ctx = ctx;
    }

    
}



export class EaseLibrary {
    static readonly EASINGS: Record<string, EasingFunction> = {
        "easeOutCubic": (t) => 1 - Math.pow(1 - t, 3),
        "easeOutExpo": (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
        
        "easeInCubic": (t) => t * t * t,
        "easeInExpo": (t) => (t === 0 ? 0 : Math.pow(2, 10 * t)),

        "easeInOutCubic": (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
        "easeInOutExpo": (t) => {
            if (t === 0) return 0;
            if (t === 1) return 1;

            return t < 0.5
                ? Math.pow(2, 20 * t - 10) / 2
                : (2 - Math.pow(2, -20 * t + 10)) / 2;
        }
    } as const;

    /** Apply easing function to a value range */
    static animate(
        start: number, 
        end: number, 
        durationMs: number, 
        fnName: keyof typeof EaseLibrary, 
        onUpdate: (value: number) => void
    ) {
        const fn = this.EASINGS[fnName]
        const st = performance.now();
        const tick = (now: number) => {
            const e = now - st;
            const t = Math.min(e / durationMs, 1);
            const E = fn(t);
            const c = start + (end - start) * E;
            onUpdate(c);
            if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

}
