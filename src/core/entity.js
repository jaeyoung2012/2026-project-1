import Vec from "../util/vector"
import Collider from "./collider";

export default class Entity {
    constructor() {
        /** @type {Vec} */
        this.position = null;
        /** @type {Vec} */
        this.scale = null;
        /** @type {Collider} */
        this.collider = null;

        /** @type {CanvasRenderingContext2D} */
        this.ctx = null;
    }

    init(ctx, pos, scale) {
        this.position = pos;
        this.scale = scale;
        this.collider = new Collider(this.position, scale);

        this.ctx = ctx;
    }

    update() {
        this._render();
    }

    _render() {

        this.ctx.fillRect(
            this.position.x, 
            this.position.y, 
            this.scale.x, 
            this.scale.y
        );
    }
}