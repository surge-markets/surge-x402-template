# Surge x402 Client

Purchase Farcaster engagement (likes/recasts) using the [x402 payment protocol](https://www.x402.org/).

## What is x402?

x402 enables machine-to-machine payments over HTTP. When you make a request:

1. Server returns `402 Payment Required` with payment details
2. Client signs a USDC payment authorization
3. Client retries with signed payment header
4. Server verifies, settles payment, and returns the result

All of this is handled automatically by the x402 SDK.

## Setup

```bash
npm install
```

## Usage

```bash
PRIVATE_KEY=0x... npm run buy
```

Your wallet needs USDC on Base network.

## Configuration

Edit `buy.ts` to customize:

```typescript
const purchase = {
  budget: 0.02,              // Max USDC to spend
  minQuotientScore: 0.7,     // Quality threshold (0-1)
  interactionType: "likes",  // "likes" or "recasts"
  castHash: "0x...",         // Target cast hash
};
```

## API Reference

**POST** `https://x402.surge.markets/buy`

| Parameter | Type | Description |
|-----------|------|-------------|
| `budget` | number | Maximum USDC to spend |
| `minQuotientScore` | number | Minimum user quality score (0-1) |
| `interactionType` | string | `"likes"` or `"recasts"` |
| `castHash` | string | Farcaster cast hash to engage |
| `buyerFid` | number | (optional) Your Farcaster FID |

## Links

- [x402 Protocol](https://www.x402.org/)
- [Surge Markets](https://surge.markets)

