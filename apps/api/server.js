\
    const express = require("express");
    const cors = require("cors");

    const app = express();
    app.use(cors());
    app.use(express.json());

    // Health check
    app.get("/", (_req, res) => {
      res.json({ ok: true, service: "calculator-api" });
    });

    // POST /calc  { a: number, b: number, op: "+|-|*|/" }
    app.post("/calc", (req, res) => {
      const { a, b, op } = req.body || {};
      const A = Number(a);
      const B = Number(b);

      if (!Number.isFinite(A) || !Number.isFinite(B)) {
        return res.status(400).json({ error: "a and b must be valid numbers" });
      }
      if (!["+","-","*","/"].includes(op)) {
        return res.status(400).json({ error: "op must be one of +, -, *, /" });
      }
      if (op === "/" && B === 0) {
        return res.status(400).json({ error: "division by zero" });
      }

      let result;
      switch (op) {
        case "+": result = A + B; break;
        case "-": result = A - B; break;
        case "*": result = A * B; break;
        case "/": result = A / B; break;
      }

      res.json({ a: A, b: B, op, result });
    });

    const port = process.env.PORT || 3001; // Railway injects PORT
    app.listen(port, () => console.log(`API listening on ${port}`));
