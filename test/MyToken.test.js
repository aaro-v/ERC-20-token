const { expect } = require("chai");

describe("MyToken", function () {
  it("Should mint initial supply to deployer", async function () {
    const [owner] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy();

    const balance = await token.balanceOf(owner.address);
    expect(balance).to.equal(ethers.utils.parseUnits("1000000", 18));
  });

  it("Emits TokensMinted event on deploy", async function () {
    const MyToken = await ethers.getContractFactory("MyToken");
    const tx = await MyToken.deploy();
    await expect(tx.deployTransaction).to.emit(tx, "TokensMinted");
  });

  it("Allows holder to burn tokens", async function () {
    const [owner] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy();

    const burnAmount = ethers.utils.parseUnits("1000", 18);
    const before = await token.balanceOf(owner.address);
    await token.burn(burnAmount);
    const after = await token.balanceOf(owner.address);

    expect(after).to.equal(before.sub(burnAmount));
  });
});