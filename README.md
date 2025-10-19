# MyPortfolioToken (MPT)

A simple, educational ERC-20 token project built with Hardhat and OpenZeppelin. It demonstrates end-to-end Ethereum development: key generation, contract development, testing, coverage, deployment, and interaction.

## Contract
- Name: MyPortfolioToken (MPT)
- Standard: ERC-20 (OpenZeppelin)
- Initial Supply: 1,000,000 MPT minted to the deployer
- Network: Sepolia Testnet
- Deployed Address: `0xDDEfA1d971E18F924135Baa66263bd10DC5857Df`

## Features
- Event: `TokensMinted(address to, uint256 amount)` emitted at deployment
- Function: `burn(uint256 amount)` to destroy caller’s tokens
- Comprehensive tests with 100% coverage for the contract

## Prerequisites
- Node.js 18+ (we used 22 via nvm)
- npm
- VS Code (recommended)
- MetaMask (for wallet) and Alchemy (for RPC)

## Setup
1. Install dependencies
```bash
npm install
```
2. Create `.env`
```
ALCHEMY_API_KEY="<your-alchemy-key>"
PRIVATE_KEY="<your-private-key>"
ETHERSCAN_API_KEY="<optional-etherscan-key>"
```
3. Compile & Test
```bash
npx hardhat compile
npx hardhat test
```
4. Coverage
```bash
npx hardhat coverage
# View HTML at coverage/index.html or load coverage/lcov.info with Coverage Gutters
```

## Deploy
1. Fund the deployer address with Sepolia ETH.
2. Run:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```
3. (Optional) Verify on Etherscan:
```bash
npx hardhat verify --network sepolia <DEPLOYED_ADDRESS>
```

## Interact
1. Set your token address:
```
TOKEN_ADDRESS="0xDDEfA1d971E18F924135Baa66263bd10DC5857Df"
```
2. Run the interaction script:
```bash
npx hardhat run scripts/interact.js --network sepolia
```

## Key Management (Educational)
- `keygen/generateKeys.js` generates a random private/public key pair and saves to `generatedKeys.json` (ignored by Git)
- `keygen/verifyKeys.js` verifies the derived public key and address match the private key

## Repository Hygiene
- `.gitignore` excludes: `node_modules/`, `.env`, `generatedKeys.json`, and `coverage/`
- Added tests and coverage to showcase quality and reliability

## License
MIT
