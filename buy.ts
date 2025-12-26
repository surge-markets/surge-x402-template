import { x402Client, wrapFetchWithPayment } from "@x402/fetch";
import { registerExactEvmScheme } from "@x402/evm/exact/client";
import { createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { base } from "viem/chains";

// ─────────────────────────────────────────────────────────────
// Configuration
// ─────────────────────────────────────────────────────────────

const SURGE_API = "https://x402.surge.markets";
const PRIVATE_KEY = process.env.PRIVATE_KEY as `0x${string}`;

if (!PRIVATE_KEY) {
  console.error("PRIVATE_KEY required. Usage: PRIVATE_KEY=0x... npm run buy");
  process.exit(1);
}

// ─────────────────────────────────────────────────────────────
// Purchase Parameters (edit these)
// ─────────────────────────────────────────────────────────────

const purchase = {
  budget: 5,                 // Max USDC to spend
  minQuotientScore: 0.8,        // Quality threshold (0-1)
  interactionType: "likes",     // "likes" or "recasts"
  castHash: "0x88eb91f752eea1aab9a5f2e0a46fc3f3848ff3b6" // Cast to promote
};

// ─────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────

async function main() {
  // 1. Setup wallet
  const account = privateKeyToAccount(PRIVATE_KEY);
  const wallet = createWalletClient({
    account,
    chain: base,
    transport: http("https://mainnet.base.org"),
  });

  // 2. Setup x402 client
  const client = new x402Client();
  registerExactEvmScheme(client, {
    signer: Object.assign(wallet, { address: account.address }),
  });

  // 3. Create fetch wrapper that auto-handles 402 payments
  const fetchWithPayment = wrapFetchWithPayment(fetch, client);

  // 4. Make request - SDK handles payment flow automatically
  console.log(`Purchasing ${purchase.interactionType} for cast ${purchase.castHash}...`);

  const response = await fetchWithPayment(`${SURGE_API}/buy`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(purchase),
  });

  if (!response.ok) {
    console.error(`Failed: ${response.status} - ${await response.text()}`);
    process.exit(1);
  }

  const result = await response.json();
  console.log("Success!", result);
}

main();
