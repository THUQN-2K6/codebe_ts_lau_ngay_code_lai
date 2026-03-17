import express from 'express';
const app = express();
const port = 3000;
app.get("/", (req, res) => {
    res.status(200).json({ message: " hello panda " });
});
app.listen(port, () => {
    console.log(`server is running on port at http://localhost:${port} `);
});
//# sourceMappingURL=index.js.map