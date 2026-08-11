require("dotenv").config({ quiet: true });

const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    socket.on("joinAuction", (auctionId) => {

        socket.join(`auction-${auctionId}`);

        console.log(
            `${socket.id} joined auction ${auctionId}`
        );

    });

    socket.on("disconnect", () => {

        console.log("User disconnected:", socket.id);

    });

});

async function connectDatabase() {

    if (!MONGODB_URI) {
        console.warn(
            "MONGODB_URI is not set. Database routes will return 503."
        );
        return;
    }

    try {

        await mongoose.connect(MONGODB_URI);

        console.log("MongoDB connected");

    } catch (error) {

        console.error(
            "MongoDB connection failed:",
            error.message
        );

    }
}

connectDatabase().finally(() => {

    server.listen(PORT, () => {

        console.log(
            `Ad auction API listening on port ${PORT}`
        );

    });

});