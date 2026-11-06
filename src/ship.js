export class Ship {
    constructor(length) {
        this.length = length;
        this.timesHit = 0; // number of times ship has been hit.
    }

    isSunk() {
        if (this.length === 0) {
            return true;
        } else {
            return false; //not sunken yet
        }
    }

    hit() {
        this.timesHit += 1;
        this.length -= 1;
    }
}