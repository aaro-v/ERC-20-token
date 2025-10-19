const hre = require("hardhat");

async function main() {
  const tokenAddress = process.env.TOKEN_ADDRESS || ""; // set to your deployed address
  if (!tokenAddress) {
    console.log("Please set TOKEN_ADDRESS in your .env to interact with the deployed token.");
    return;
  }

  const [signer] = await hre.ethers.getSigners();
  const token = await hre.ethers.getContractAt("MyToken", tokenAddress);

  const balance = await token.balanceOf(signer.address);
  console.log("Your MPT balance:", hre.ethers.utils.formatUnits(balance, 18));

  // Example burn (commented for safety)
  // const tx = await token.burn(hre.ethers.utils.parseUnits("1", 18));
  // await tx.wait();
  // console.log("Burned 1 MPT");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});