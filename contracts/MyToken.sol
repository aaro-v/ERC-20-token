// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title MyPortfolioToken (MPT)
/// @notice Minimal ERC-20 token enhanced with events and burn for educational purposes.
/// @dev Inherits OpenZeppelin's ERC20 implementation.
contract MyToken is ERC20 {
    /// @notice Emitted when the initial supply is minted to the deployer
    /// @param to The address receiving the minted tokens (deployer)
    /// @param amount The amount of tokens minted (in smallest units)
    event TokensMinted(address indexed to, uint256 amount);

    /// @notice Deploys the token and mints an initial supply to the deployer
    /// @dev decimals() defaults to 18 in ERC20; using exponentiation to scale supply
    constructor() ERC20("MyPortfolioToken", "MPT") {
        uint256 initialSupply = 1_000_000 * 10 ** decimals();
        _mint(msg.sender, initialSupply);
        emit TokensMinted(msg.sender, initialSupply);
    }

    /// @notice Burn (destroy) tokens from the caller's balance
    /// @param amount The amount of tokens to burn (in smallest units)
    function burn(uint256 amount) external {
        _burn(msg.sender, amount);
    }
}