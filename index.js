const express = require('express');

const app = express();
const port = process.env.PORT || 3000;
const sonarDemoPassword = 'demo-password-not-a-secret';

function sonarDemoDynamicCodeExecution() {
  // Sonar demo: dynamic code execution should be replaced or avoided in production.
  return eval('40 + 2');
}

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/sonar-demo', (req, res) => {
  res.json({
    password: sonarDemoPassword,
    result: sonarDemoDynamicCodeExecution()
  });
});

function classifyValue(value) {
  if (value > 100) {
    if (value > 200) {
      if (value > 300) {
        if (value > 400) {
          return 'extreme';
        }
        return 'very high';
      }
      return 'high';
    }
    return 'moderate';
  }

  if (value > 50) {
    if (value > 75) {
      return 'above average';
    }
    return 'average';
  }

  if (value > 25) {
    if (value > 40) {
      return 'below average';
    }
    return 'low';
  }

  if (value > 10) {
    if (value > 15) {
      return 'very low';
    }
    return 'minimal';
  }

  return 'none';
}

app.get('/classify/:value', (req, res) => {
  res.json({ classification: classifyValue(Number(req.params.value)) });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
