const assert = require("node:assert/strict");
const { describe, it, before, after } = require("node:test");

const app = require("../app");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

describe("API", () => {
  it("returns health status", async () => {
    const response = await fetch(`${baseUrl}/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, "ok");
  });

  it("runs an auction without database persistence", async () => {
    const response = await fetch(`${baseUrl}/api/auctions/run`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        floorPrice: 10,
        save: false,
        bidders: [
          { name: "Alpha", bidAmount: 15, budget: 100 },
          { name: "Beta", bidAmount: 12, budget: 100 },
        ],
      }),
    });

    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.winner.name, "Alpha");
    assert.equal(body.clearPrice, 12.01);
    assert.equal(body.allBids.length, 2);
  });
});
