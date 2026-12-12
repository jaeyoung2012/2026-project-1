
import Vec from "../util/vector";

export default class Collider {
    /** 
     * @param {Vec} position 중심 좌표
     * @param {Vec} scale 가로, 세로 크기
     */
    constructor(position, scale) {
        this.pos = position;
        this.scale = scale;
    }

    /**
     * 다른 Collider와 충돌하는지 검사
     * @param {Collider} other
     * @returns {boolean}
     */
    checkCollide(other) {
        const halfA = this.scale.mult(0.5);
        const halfB = other.scale.mult(0.5);

        const dx = Math.abs(this.pos.x - other.pos.x);
        const dy = Math.abs(this.pos.y - other.pos.y);

        return (
            dx < halfA.x + halfB.x &&
            dy < halfA.y + halfB.y
        );
    }

    // 충돌 여부와 함께 접촉하는 경계도 확인
    getBounds() {
        const half = this.scale.mult(0.5);

        return {
            left: this.pos.x - half.x,
            right: this.pos.x + half.x,
            top: this.pos.y - half.y,
            bottom: this.pos.y + half.y
        };
    }
}
