import Vec from "../util/vector"

export default class Entity {
    constructor() {
        this.position = null;
        this.ctx = null;
    }

    init(pos = new Vec(0, 0), ctx) {
        this.position = pos;
        this.ctx = ctx;
    }

    update() {
        this.render();
    }

    render() {
        this.ctx.fillRect(this.position.x, this.position.y, 10, 10);
    }
}