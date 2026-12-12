import Vec from "../util/vector"
import Collider from "./collider";

export default class Entity {
    constructor() {
        this.position = null;
        this.scale = null;
        this.collider = null;

        this.ctx = null;
    }

    init(ctx, pos = new Vec(0, 0), scale = new Vec(50, 50)) {
        this.position = pos;
        this.scale = scale;
        this.collider = new Collider(this.position, scale);

        this.ctx = ctx;
    }

    update() {
        this.render();
    }

    render() {
        
        this.ctx.fillRect(
            this.position.x, 
            this.position.y, 
            this.scale.x, 
            this.scale.y
        );
    }
}