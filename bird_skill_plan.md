# Bird Twitter Skill Installation Plan

## Goal
Install and configure the bird-twitter skill for OpenClaw to enable posting and interacting with X/Twitter via CLI using auth_token and ct0 credentials.

## Credentials Provided
- auth_token: fff3a64d4e264e5cde5ac0864cb4bb42de42e152
- ct0: b33b5f34db730b9918007bf769b6a422f5f33bcbfc4baf5df110a933573210ec4713ad0e009fobb7be1a4be81876ac5a82e542735795918054a20b485810e03f11c03052fcc81fa0c723fa8928e1bf77

## Step-by-Step Plan

### Step 1: Install bird CLI
```bash
npm install -g @steipete/bird
```

### Step 2: Configure OpenClaw with credentials
Create/update `~/.openclaw/openclaw.json` with:
```json
{
  "skills": {
    "entries": {
      "bird": {
        "enabled": true,
        "env": {
          "AUTH_TOKEN": "fff3a64d4e264e5cde5ac0864cb4bb42de42e152",
          "CT0": "b33b5f34db730b9918007bf769b6a422f5f33bcbfc4baf5df110a933573210ec4713ad0e009fobb7be1a4be81876ac5a82e542735795918054a20b485810e03f11c03052fcc81fa0c723fa8928e1bf77"
        }
      }
    }
  }
}
```

### Step 3: Download/create the skill files
From https://github.com/windhood-jza/openclaw-bird-skill:
- SKILL.md
- scripts/bird.sh (wrapper script)

### Step 4: Test authentication
```bash
bird whoami
```

Expected output: Twitter account information confirming successful login.

### Step 5: Verify posting capability
```bash
bird tweet "Test tweet from bird CLI"
```

## Troubleshooting Notes
- If bird CLI fails, check Node.js version compatibility
- Verify auth_token and ct0 are still valid (they expire)
- Check OpenClaw skill configuration is properly loaded
- May need to restart OpenClaw gateway after skill installation

## Resources
- Bird CLI: https://github.com/steipete/bird (npm: @steipete/bird)
- OpenClaw Skill: https://github.com/windhood-jza/openclaw-bird-skill
- Jawond's bird fork: https://github.com/jawond/bird (more features)
