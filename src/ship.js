export class Ship {
    constructor(length) {
        this.length = length;
        this.timesHit = 0; // number of times ship has been hit.
    }

    isSunk() {
        const status = this.timesHit >= this.length;
        return status;
    }

    hit() {
        this.timesHit += 1;
    }
}