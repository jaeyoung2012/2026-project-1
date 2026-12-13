import Entity from "./core/Entity"

export default class Player extends Entity {
    constructor() {
        super();
    }
    
    init(ctx, pos, scale) {
        console.log("Player.init");
        super.init(ctx, pos, scale);
    }
}