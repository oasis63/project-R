import { Server } from "socket.io";
import { Redis } from "ioredis";

// redis publisher, subscriber
const pub = new Redis({
  host: "redis-20890c7c-rajeshbosak89-57c6.a.aivencloud.com",
  port: 23164,
  username: "default",
  password: "AVNS_18LTfomErjD6ujnBYW4",
});

const sub = new Redis({
  host: "redis-20890c7c-rajeshbosak89-57c6.a.aivencloud.com",
  port: 23164,
  username: "default",
  password: "AVNS_18LTfomErjD6ujnBYW4",
});

class SocketService {
  private _io: Server;
  constructor() {
    console.log("Init socket server ");
    this._io = new Server({
      cors: {
        allowedHeaders: ["*"],
        origin: "*",
      },
    });

    sub.subscribe("MESSAGES");
  }

  public initListeners() {
    console.log("Init Socket Listeners...");

    const io = this.io;
    io.on("connect", (socket) => {
      console.log(`New socket connected `, socket.id);
      socket.on("event:message", async ({ message }: { message: string }) => {
        console.log("New message received : ", message);
        // publish message to redis
        await pub.publish("MESSAGES", JSON.stringify({ message }));
      });
    });

    sub.on("message", (channel, message) => {
      if (channel == "MESSAGES") {
        console.log("new message from redis: ", message);
        io.emit("message", message);
      }
    });
  }

  get io() {
    return this._io;
  }
}
export default SocketService;
