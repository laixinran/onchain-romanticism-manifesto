const { ethers } = require("hardhat");

async function main() {
  console.log("Force sending ghost.love() transaction...");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  const [caller] = await ethers.getSigners();
  console.log("Caller:", caller.address);

  const ghostAddress = "0x9ae6a44d131cad7fb404606aaae6ae4135f9df6e";
  console.log("Ghost contract:", ghostAddress);

  // Manually construct the transaction
  const ghostContract = await ethers.getContractAt("Ghost", ghostAddress);
  
  // Get the function selector for love()
  const iface = new ethers.Interface([
    "function love()"
  ]);
  
  const data = iface.encodeFunctionData("love", []);
  console.log("Transaction data:", data);

  // Create raw transaction
  const tx = {
    to: ghostAddress,
    data: data,
    gasLimit: 100000,
  };

  console.log("Sending transaction...");
  
  try {
    // Send the raw transaction
    const txResponse = await caller.sendTransaction(tx);
    console.log("✅ Transaction submitted successfully!");
    console.log("🔗 Transaction hash:", txResponse.hash);
    console.log("🌐 Etherscan URL:", `https://etherscan.io/tx/${txResponse.hash}`);
    
    console.log("Waiting for confirmation...");
    
    // Wait for the transaction to be mined
    const receipt = await txResponse.wait();
    
    if (receipt.status === 0) {
      console.log("💔 Transaction failed as expected!");
      console.log("📋 Receipt:", receipt);
    } else {
      console.log("😱 Unexpected success!");
    }
    
  } catch (error) {
    console.log("❌ Error sending transaction:", error.message);
    
    // Even if there's an error, try to get the hash
    if (error.transaction && error.transaction.hash) {
      console.log("🔗 Transaction hash from error:", error.transaction.hash);
      console.log("🌐 Etherscan URL:", `https://etherscan.io/tx/${error.transaction.hash}`);
    }
  }

  console.log("\n🎭 Love attempt completed!");
  console.log("Check the Etherscan URL above for your beautiful failure.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Script error:", error);
    process.exit(1);
  });