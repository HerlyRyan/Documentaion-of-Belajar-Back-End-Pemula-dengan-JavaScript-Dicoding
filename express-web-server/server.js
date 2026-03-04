import e from "express";
import router from "./routes.js";

const app = e();
const port = 3000;
const host = "localhost";

app.use(e.json());
app.use("/", router);

app.listen(port, host, () => {
  console.log(`Server berjalan pada http://${host}:${port}`);
});
