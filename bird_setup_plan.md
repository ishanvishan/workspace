# Bird Twitter Setup Plan

## Step 1: Install Bird CLI
```bash
npm install -g @steipete/bird
```

## Step 2: Configure Environment Variables
- AUTH_TOKEN: `fff3a64d4e264e5cde5ac0864cb4bb42de42e152`
- CT0: `b33b5f34db730b9918007bf769b6a422f5f33bcbfc4baf5df110a933573210ec4713ad0e009fobb7be1a4be81876ac5a82e542735795918054a20b485810e03f11c03052fcc81fa0c723fa8928e1bf77`

Set via:
```bash
export AUTH_TOKEN="fff3a64d4e264e5cde5ac0864cb4bb42de42e152"
export CT0="b33b5f34db730b9918007bf769b6a422f5f33bcbfc4baf5df110a933573210ec4713ad0e009fobb7be1a4be81876ac5a82e542735795918054a20b485810e03f11c03052fcc81fa0c723fa8928e1bf77"
```

## Step 3: Test Authentication
```bash
bird whoami
bird check
```

## Step 4: Verify Login Success
If authentication works, should see account info for @shayannmo or @Fulfillr.

## Step 5: Screenshot Evidence
Use browser or other means to verify logged-in status visually.
