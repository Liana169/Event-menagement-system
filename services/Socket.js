import { Server } from 'socket.io';

class Socket {
    static io = null;
    static init(server) {
        this.io = new Server(server, { cors: { origin: "*" } });
    }
    static emitToAll(event, data) {
        if (this.io) this.io.emit(event, data);
    }
}
export default Socket;