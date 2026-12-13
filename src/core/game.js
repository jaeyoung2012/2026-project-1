import Entity from "./Entity";

export default class Game {
    constructor() {
        this.canvas_element = null;
        this.ctx = null;

        this.animation_id = null;
        this.running = false;

        this.last_timestamp = 0;
        this.delta_time = 0;

        /** @type {Entity[]} */
        this.activeEntities = [];

        this.update = (dt) => {};
    }

    init(width = 800, height = 600) {
        this.canvas_element = document.createElement("canvas");
        this.canvas_element.width = width;
        this.canvas_element.height = height;

        this.ctx = this.canvas_element.getContext("2d");

        document.body.appendChild(this.canvas_element);
    }

    _update(timestamp) {
        if (!this.running) return;

        this.delta_time = (timestamp - this.last_timestamp) / 1000;
        this.last_timestamp = timestamp;

        this.update(this.delta_time);

        for (const entity of this.activeEntities) {
            entity.update();
        }

        this.animation_id = window.requestAnimationFrame(
            this._update.bind(this)
        );
    }

    run() {
        if (this.running) return;

        this.running = true;
        this.last_timestamp = 0;

        this.animation_id = window.requestAnimationFrame(
            this._update.bind(this)
        );
    }

    stop() {
        this.running = false;

        if (this.animation_id !== null) {
            window.cancelAnimationFrame(this.animation_id);
            this.animation_id = null;
        }
    }
}