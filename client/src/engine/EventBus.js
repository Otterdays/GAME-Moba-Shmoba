/**
 * EventBus — Simple pub/sub for decoupled game events.
 * 
 * Usage:
 *   EventBus.on('champion:killed', (data) => { ... })
 *   EventBus.emit('champion:killed', { killer, victim })
 */
class EventBusClass {
    constructor() {
        this.listeners = {};
    }

    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
        return () => this.off(event, callback); // Return unsubscribe function
    }

    off(event, callback) {
        if (!this.listeners[event]) return;
        this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }

    emit(event, data) {
        if (!this.listeners[event]) return;
        for (const cb of this.listeners[event]) {
            cb(data);
        }
    }

    clear() {
        this.listeners = {};
    }
}

// Singleton — one global event bus for the whole game
export const EventBus = new EventBusClass();
