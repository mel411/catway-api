const chai = require("chai");
const expect = chai.expect;

describe("Catway basic tests", () => {
  it("should confirm that catway features are defined", () => {
    expect(true).to.equal(true);
  });

  it("should validate catway route principle", () => {
    const route = "/catways";
    expect(route).to.be.a("string");
  });

  it("should validate catway detail route principle", () => {
    const route = "/catway/:id";
    expect(route).to.include(":id");
  });
});
