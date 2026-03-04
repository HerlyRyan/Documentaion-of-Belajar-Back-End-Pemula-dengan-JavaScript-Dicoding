import e from "express";

const router = e.Router();

router.get("/", (_, res) => {
  res.send("Ini adalah halaman home");
});
// send respone method not allowed for all method except get method
router.all("/", (_, res) => {
  res.status(405).send("Halaman tidak dapat diakses dengan method tersebut");
});

router.get("/about", (_, res) => {
  res.send("Ini adalah halaman about");
});
// send respone method not allowed for all method except get method
router.all("/about", (_, res) => {
  res.status(405).send("Halaman tidak dapat diakses dengan method tersebut");
});

router.get("/hello", (_, res) => {
  res.send("Hello Stranger");
});
router.get("/hello/:name", (req, res) => {
  // get path parameter
  const { name } = req.params;
  // get query parameter
  const { lang } = req.query;
  if (lang === "id") {
    res.send(`Hai, ${name}!`);
  } else {
    res.send(`Hello, ${name}!`);
  }
});

router.post("/login", (req, res) => {
    const {username, password} = req.body;

    if (password !== "12345678") {
        res.status(401).send("Credential tidak ditemukan")
    }

    res.send(`Selamat Datang, ${username}!`)
})

// send response not found to path that not specified first
router.use((_, res) => {
  res.status(404).send("Halaman tidak ditemukan");
});

export default router;
