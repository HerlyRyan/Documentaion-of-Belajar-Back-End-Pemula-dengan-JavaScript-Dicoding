import e from "express";

const router = e.Router();

// path / (default)
router.get("/", (_, res) => {
  res.send("Ini adalah halaman home");
});
// send respone method not allowed for all method except get method
router.all("/", (_, res) => {
  res.status(405).send("Halaman tidak dapat diakses dengan method tersebut");
});

// path /about
router.get("/about", (_, res) => {
  res.send("Ini adalah halaman about");
});
// send respone method not allowed for all method except get method
router.all("/about", (_, res) => {
  res.status(405).send("Halaman tidak dapat diakses dengan method tersebut");
});

// send response not found to path that not specified first
router.use((_, res) => {
  res.status(404).send("Halaman tidak ditemukan");
});

export default router;
