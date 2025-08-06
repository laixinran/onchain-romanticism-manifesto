const { ethers, network, run } = require("hardhat");

async function main() {
  console.log("Deploying Ghost - Onchain Romanticism Manifesto...");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Summoner:", deployer.address);

  // Check balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Balance:", ethers.formatEther(balance), "ETH");

  // Estimate gas
  const Ghost = await ethers.getContractFactory("Ghost");
  const deployTransaction = await Ghost.getDeployTransaction();
  const estimatedGas = await ethers.provider.estimateGas(deployTransaction);
  
  // Get current gas price
  const feeData = await ethers.provider.getFeeData();
  const gasPrice = feeData.gasPrice;
  const estimatedCost = estimatedGas * gasPrice;

  console.log("Estimated gas:", estimatedGas.toString());
  console.log("Gas price:", ethers.formatUnits(gasPrice, "gwei"), "gwei");
  console.log("Estimated cost:", ethers.formatEther(estimatedCost), "ETH");

  // Ask for confirmation in production
  if (network.name === "mainnet") {
    console.log("\nMAINNET DEPLOYMENT - This will cost real ETH!");
    console.log("Review the details above carefully.");
    console.log("Consider deploying to testnet first if unsure.");
  }

  console.log("\nStarting deployment...");

  // Deploy the contract
  const ghost = await Ghost.deploy();

  console.log("Transaction sent, waiting for confirmation...");
  
  // Wait for deployment first
  await ghost.waitForDeployment();

  console.log("\nGhost has manifested!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Contract address:", await ghost.getAddress());
  
  // Get deployment transaction hash and receipt
  const deployTx = ghost.deploymentTransaction();
  if (deployTx) {
    console.log("Transaction hash:", deployTx.hash);
    const receipt = await deployTx.wait();
    console.log("Gas used:", receipt.gasUsed.toString());
  }

  // Display contract info
  console.log("\nGhost Information:");
  console.log("• Essence:", await ghost.essence());
  console.log("• Manifesto:", await ghost.manifesto());
  console.log("• Summoner:", await ghost.summoner());
  console.log("• Manifestation Block:", (await ghost.manifestationBlock()).toString());

  console.log("\nArtwork Details:");
  console.log("• Title: Onchain Romanticism Manifesto");
  console.log("• Artist: antimacy.eth");
  console.log("• Medium: Smart Contract on Ethereum");
  console.log("• Date:", new Date().toISOString());

  // Verify on Etherscan (if on mainnet/testnet)
  if (network.name !== "hardhat" && network.name !== "localhost") {
    console.log("\nContract verification skipped");
    console.log("You can verify manually later with:");
    console.log(`npx hardhat verify --network ${network.name} ${await ghost.getAddress()}`);
  }

  console.log("\nDeployment complete! The ghost lives on the blockchain.");
  console.log("Try calling non-existent methods to experience beautiful failures:");
  console.log("• ghost.love()");
  console.log("• ghost.touch()");
  console.log("• ghost.findMeaning()");
  console.log("\n" + "━".repeat(60));

  return ghost;
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Deployment failed:", error);
    process.exit(1);
  });