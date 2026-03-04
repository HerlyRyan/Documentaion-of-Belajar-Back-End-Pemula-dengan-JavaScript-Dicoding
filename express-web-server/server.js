import e from "express";

const app = e();
const port = 3000;
const host = "localhost";

app.listen(port, host, () => {
    console.log(`Server berjalan pada http://${host}:${port}`)
})