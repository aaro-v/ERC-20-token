const { ethers } = require("ethers");
const fs = require("fs");

function generateKeys() {
  // Generate a random wallet
  const wallet = ethers.Wallet.createRandom();

  const keyPair = {
    privateKey: wallet.privateKey,
    publicKey: wallet.publicKey,
    address: wallet.address
  };

  // Save to JSON file
  fs.writeFileSync("generatedKeys.json", JSON.stringify(keyPair, null, 2));

  console.log("Generated Ethereum Key Pair saved to generatedKeys.json:");
  console.log(JSON.stringify(keyPair, null, 2));
}

generateKeys();