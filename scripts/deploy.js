const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Desplegando con:", deployer.address);

  const CourseRegistry = await ethers.getContractFactory("CourseRegistry");
  const registry = await CourseRegistry.deploy();
  await registry.waitForDeployment();

  const address = await registry.getAddress();
  console.log("\nCourseRegistry desplegado en:", address);
  console.log("\n--- Agrega esto a .env.local ---");
  console.log(`NEXT_PUBLIC_COURSE_REGISTRY=${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
