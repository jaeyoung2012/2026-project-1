export default class Vec {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    // Vector addition
    add(v) {
        return new Vector(
            this.x + v.x,
            this.y + v.y
        );
    }

    // Vector subtraction
    sub(v) {
        return new Vector(
            this.x - v.x,
            this.y - v.y
        );
    }

    // Scalar multiplication
    mult(scalar) {
        return new Vector(
            this.x * scalar,
            this.y * scalar
        );
    }

    // Scalar division
    div(scalar) {
        if (scalar === 0) {
            throw new Error("Division by zero");
        }

        return this.mult(1 / scalar);
    }

    // Magnitude
    mag() {
        return Math.hypot(this.x, this.y);
    }

    // Squared magnitude
    magSq() {
        return this.x ** 2 + this.y ** 2;
    }

    // Normalization
    normalize() {
        const m = this.mag();

        if (m === 0) return Vector.zero();

        return this.div(m);
    }

    // Limit magnitude
    limit(max) {
        if (this.magSq() > max * max) {
            return this.normalize().mult(max);
        }

        return this.clone();
    }

    // Dot product
    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    // Distance
    dist(v) {
        return this.sub(v).mag();
    }

    // Angle
    angle() {
        return Math.atan2(this.y, this.x);
    }

    // Rotate
    rotate(radians) {
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);

        return new Vector(
            this.x * cos - this.y * sin,
            this.x * sin + this.y * cos
        );
    }

    // Perpendicular vector
    perpendicular() {
        return new Vector(-this.y, this.x);
    }

    // Clone
    clone() {
        return new Vector(this.x, this.y);
    }

    // Equality
    equals(v) {
        return this.x === v.x && this.y === v.y;
    }

    // Static methods

    static zero() {
        return new Vector(0, 0);
    }

    static one() {
        return new Vector(1, 1);
    }

    static fromAngle(angle, magnitude = 1) {
        return new Vector(
            Math.cos(angle) * magnitude,
            Math.sin(angle) * magnitude
        );
    }

    static sum(vectors) {
        return vectors.reduce(
            (acc, v) => acc.add(v),
            Vector.zero()
        );
    }

    static distance(a, b) {
        return a.dist(b);
    }

    static dot(a, b) {
        return a.dot(b);
    }

    toArray() {
        return [this.x, this.y];
    }

    toString() {
        return `Vector(${this.x}, ${this.y})`;
    }
}
