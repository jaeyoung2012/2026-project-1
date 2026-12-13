import Game from "./core/game.js";
import Vec from "./util/vector.js";
import Player from "./player.js";

const game = new Game();
game.init();

const player = new Player();

player.init(
    game.ctx,
    new Vec(0,0),
    new Vec(3003,123)
);

game.activeEntities.push(player);


game.update = (timestamp) => {
    // player.position.x++;
}

game.run();