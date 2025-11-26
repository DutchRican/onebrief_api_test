# CLI TEST

## Problem Description:

We have provided a API server that you will create a CLI interface for. We are looking for the following:
 - We would like the CLI to retrieve the parsed data and display it for the user in the console.
 - We would like the CLI to take command line arguments allowing users to select which sets of data to use.
 - The flow for data should look like this:
    - Call the /data endpoint to fetch all the data
    - Parse the data to only include the colors the user specifies (default 'sky-blue')
    - Post the filtered dataset to /test-format which will append the rest of the needed data in an async method
    - Using the id provided poll the /retrieve endpoint to fetch the final data
    - Format that data for console output

## Starting the server:

First install Node.js 22, then after creating the two files and copy/pasting the code you can run the following steps:
1. `npm install`
2. `npm start`

The server will be located at localhost:3000

## Files:

package.json:
```
{
  "name": "onebrief-cli-test",
  "version": "1.0.0",
  "description": "A test checking CLI understanding",
  "main": "index.ts",
  "scripts": {
    "start": "tsx index.ts"
  },
  "author": "Onebrief",
  "dependencies": {
    "@faker-js/faker": "^10.1.0",
    "express": "^5.1.0",
    "uuid": "^13.0.0"
  }
}
```

index.ts:
```
import express from "express";
import { v4 as uuidv4 } from "uuid";
import { faker } from "@faker-js/faker";
const app = express();
const port = 3000;

const seed = 2025;
const testDataJobs = {};

app.get("/help", (req, res) => {
  res.send(
    "Thank you for using the CLI test server from Onebrief! Available endpoints: /help, /data, /test-format, /upload"
  );
});

app.get("/data", (req, res) => {
  faker.seed(seed); // Ensure consistent data across requests
  const results: Array<{
    id: number;
    value: string;
    color: string;
    date: string;
    description: string;
    status: string;
  }> = [];
  for (let i = 1; i <= 100; i++) {
    results.push({
      id: i,
      value: `Test ${i}: ${faker.company.buzzPhrase()}`,
      color: faker.color.human(),
      date: faker.date.past().toISOString(),
      description: faker.company.catchPhrase(),
      status: faker.helpers.arrayElement([
        "Pass",
        "Fail",
        "Pending",
        "Skipped",
      ]),
    });
  }
  res.json({ data: results });
});

app.post("/test-format", express.json(), async (req, res) => {
  faker.seed(seed); // Ensure consistent data across requests
  try {
    const { tests } = req.body;
    const id = uuidv4();
    res.json({ status: "received", id: id });
    testDataJobs[id] = { status: "processing" };
    const formatted = tests.reduce((acc: any, item: any) => {
      item.additionalInfo = faker.lorem.sentence();
      if (!acc[item.color]) {
        acc[item.color] = { pass: [], fail: [], pending: [], skipped: [] };
      }
      if (item.status === "Pass") {
        acc[item.color].pass.push(item);
      } else if (item.status === "Fail") {
        item.errorDetails = faker.lorem.paragraph();
        acc[item.color].fail.push(item);
      } else if (item.status === "Pending") {
        acc[item.color].pending.push(item);
      } else if (item.status === "Skipped") {
        acc[item.color].skipped.push(item);
      }
      return acc;
    }, {});
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate processing delay
    testDataJobs[id] = { status: "completed", content: formatted };
  } catch (error) {
    res.status(400).json({ status: "error", message: "Invalid JSON format" });
  }
});

app.post("/retrieve", express.json(), (req, res) => {
  const { id } = req.body;
  if (!id) {
    return res.status(400).json({ status: "error", message: "No ID provided" });
  }
  if (!testDataJobs[id]) {
    return res.status(404).json({ status: "error", message: "File not found" });
  }
  res.json({
    status: "file retrieved",
    file: testDataJobs[id].content,
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

```