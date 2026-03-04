import e from "express";

const app = e();
const port = 3000;
const { ORDER_SERVICE_PORT = 4000, USER_SERVICE_PORT = 5000 } = process.env;

const orderService = `http://localhost:${ORDER_SERVICE_PORT}`;
const userService = `http://localhost:${USER_SERVICE_PORT}`;

app.use(e.json());

app.get("/:id", async (req, res, next) => {
  const { id } = req.params;
  try {
    const [orderRes, userRes] = await Promise.all([
      fetch(`${orderService}/${id}`),
      fetch(`${userService}/${id}`),
    ]);
    if (!orderRes.ok) {
      if (orderRes.status === 400)
        return res.status(400).json({ message: "bad request" });
      if (orderRes.status === 404)
        return res.status(404).json({ message: "not found" });
      throw new Error(`Order service error: ${orderRes.status}`);
    }
    if (!userRes.ok) {
      if (userRes.status === 400)
        return res.status(400).json({ message: "bad request" });
      if (userRes.status === 404)
        return res.status(404).json({ message: "not found" });
      throw new Error(`User service error: ${userRes.status}`);
    }
    const order = await orderRes.json();
    const user = await userRes.json();
    res.json({
      id: order.id,
      menu: order.menu,
      user: user.name,
    });
  } catch (err) {
    next(err);
  }
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
