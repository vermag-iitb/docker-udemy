import http from "node:http";
import process from "node:process";
import app from "./app/server";

function init() {
    const PORT = Number(process.env.PORT ?? 8000);

    const server = http.createServer(app);

    server.on("error", (err) => {
        console.error("Error starting server:", err);
        process.exitCode = 1;
    });

    server.listen(PORT, () => {
        console.log(`HTTP server is listening on PORT ${PORT}`);
    });
}

init();