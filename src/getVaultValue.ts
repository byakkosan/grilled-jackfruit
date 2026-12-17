import { createPublicClient, formatUnits, http, parseAbi } from 'viem';

const client = createPublicClient({
  transport: http('https://rpc.mainnet.arc.io'),
});

const vault = '0xbeeff419ecc98763045e0a26490b62adfb9103c1';
const wallet = '0xcba527497ad073c4cc1a0a0975c025e3c6285318';

const abi = parseAbi([
  'function balanceOf(address) view returns (uint256)',
  'function convertToAssets(uint256) view returns (uint256)',
]);

export async function getVaultValue() {
  const shares = await client.readContract({
    address: vault,
    abi,
    functionName: 'balanceOf',
    args: [wallet],
  });

  const assets = await client.readContract({
    address: vault,
    abi,
    functionName: 'convertToAssets',
    args: [shares],
  });

  return formatUnits(assets, 6);
}