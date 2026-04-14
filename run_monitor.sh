#!/bin/bash
# Twitter Monitor Wrapper
# Runs every 6 hours to check for new tweets
# Sends notification if new tweets found

LOG_FILE="/root/.openclaw/workspace/twitter_monitor.log"
NODE_SCRIPT="/root/.openclaw/workspace/twitter_monitor.js"

echo "=== $(date) ===" >> "$LOG_FILE"

cd /root/.openclaw/workspace
node "$NODE_SCRIPT" >> "$LOG_FILE" 2>&1
EXIT_CODE=$?

if [ $EXIT_CODE -eq 1 ]; then
    echo "New tweets detected - sending notification" >> "$LOG_FILE"
    # Signal will be handled by the agent to message user
    echo "NEW_TWEETS_FOUND"
elif [ $EXIT_CODE -eq 2 ]; then
    echo "Monitor error occurred" >> "$LOG_FILE"
else
    echo "No new tweets" >> "$LOG_FILE"
fi

echo "" >> "$LOG_FILE"
exit 0
