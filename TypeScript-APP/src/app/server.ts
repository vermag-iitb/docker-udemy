import express from "express";

const app = express();

app.get("/", (_req, res) => {
    res.json({ status: "Success", message: "Hello from TypeScript" });
});

export default app;
