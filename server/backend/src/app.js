import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

let categories = ['successQuotes', 'perseveranceQuotes', 'happinessQuotes'];

let successQuotes = [
  {
    'quote': 'Success is not final, failure is not fatal: It is the courage to continue that counts.',
    'author': 'Winston S. Churchill'
  },
  {
    'quote': 'The way to get started is to quit talking and begin doing.',
    'author': 'Walt Disney'
  }
];

let perseveranceQuotes = [
  {
    'quote': 'It’s not that I’m so smart, it’s just that I stay with problems longer.',
    'author': 'Albert Einstein'
  },
  {
    'quote': 'Perseverance is failing 19 times and succeeding the 20th.',
    'author': 'Julie Andrews'
  }
];

let happinessQuotes = [
  {
    'quote': 'Happiness is not something ready made. It comes from your own actions.',
    'author': 'Dalai Lama'
  },
  {
    'quote': 'For every minute you are angry you lose sixty seconds of happiness.',
    'author': 'Ralph Waldo Emerson'
  }
];


app.get("/", (req, res) => {
  res.json({ ok: true, msg: "Hello from Express inside a Dev Container!", name: "Emily" });
});

app.get("/health", (req, res) => {
  res.status(200).send("healthy");
});

app.get("/math/circle/:radius", (req, res) => {
  let radius = req.params['radius'];
  res.json({area: Math.PI * radius * radius, circumferance: Math.PI * 2 * radius});
});

app.get("/math/rectangle/:base/:height", (req, res) => {
  let base = req.params["base"];
  let height = req.params["height"];
  let p = 2 * (base + height);
  res.json({area: base * height, perimeter: p});
});

app.get("/math/power/:base/:exponent", (req, res) => {
  let base = req.params["base"];
  let exponent = req.params["exponent"];
  let result = Math.pow(base, exponent);
  res.json({result: result});
});

app.get("/quotebook/categories", (req, res) => {
  let pre = "A possible category is ";
  let result = "";
  for (let i = 0; i < categories.length; i++) {
    result = result.concat(pre, categories[i], " \n");
  }
  res.type('text').send(result);
});

app.get("/quotebook/quote/:category", (req, res) => {
  let category = req.params["category"];
  if (!categories.includes(category)) {
    res.type('text').status(400).send(`No category listed for ${category}`)
  } else {
    res.json(happinessQuotes[1]);
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});