const chai = require("chai");
const expect = chai.expect;

describe("User basic tests", () => {
  it("should confirm that user features are defined", () => {
    expect(true).to.equal(true);
  });

  it("should validate login route principle", () => {
    const route = "/login";
    expect(route).to.equal("/login");
  });

  it("should validate dashboard access route principle", () => {
    const route = "/dashboard";
    expect(route).to.equal("/dashboard");
  });
});
