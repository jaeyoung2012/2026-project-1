import Entity from "./core/Entity.js";
import Game from "./core/game.js";
import Vec from "./util/vector.js";

const game = new Game();

game.init();

const square = new Entity()
square.init(new Vec(0, 0), game.ctx);

game.update = (timestamp) => {
    // something to update

    square.update();
}

game.run();