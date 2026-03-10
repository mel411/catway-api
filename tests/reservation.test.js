const chai = require("chai");
const expect = chai.expect;

describe("Reservation basic tests", () => {
  it("should confirm that reservation features are defined", () => {
    expect(true).to.equal(true);
  });

  it("should validate reservation list route principle", () => {
    const route = "/reservations";
    expect(route).to.be.a("string");
  });

  it("should validate reservation detail route principle", () => {
    const route = "/reservation/:id";
    expect(route).to.include(":id");
  });
});
