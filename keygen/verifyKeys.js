const { ethers } = require("ethers");
const fs = require("fs");

// Function to verify if private key generates the given public key
function verifyKeys(privateKey, expectedPublicKey, expectedAddress) {
  try {
    const wallet = new ethers.Wallet(privateKey);
    const derivedPublicKey = wallet.publicKey;
    const derivedAddress = wallet.address;

    console.log("Verification Results:");
    console.log("Derived Public Key:", derivedPublicKey);
    console.log("Expected Public Key:", expectedPublicKey);
    console.log("Public Key Match:", derivedPublicKey === expectedPublicKey ? "✅ Yes" : "❌ No");

    console.log("Derived Address:", derivedAddress);
    console.log("Expected Address:", expectedAddress);
    console.log("Address Match:", derivedAddress.toLowerCase() === expectedAddress.toLowerCase() ? "✅ Yes" : "❌ No");
  } catch (error) {
    console.error("Invalid private key:", error.message);
  }
}

// Read keys from generatedKeys.json
const keyData = JSON.parse(fs.readFileSync("generatedKeys.json", "utf8"));
verifyKeys(keyData.privateKey, keyData.publicKey, keyData.address);