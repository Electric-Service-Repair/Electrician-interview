#!/bin/bash
# AiLab - Electrician Interview Daily Refresh
# Scheduled at 07:30 daily

echo "Refreshing SRS cards for Electrician Interview..."

# Sync progress and notify
python3 service/learning/srs-engine.py --sync

# Check for due cards
DUE_COUNT=$(python3 service/learning/srs-engine.py --due-count)

if [ "$DUE_COUNT" -gt 0 ]; then
    termux-toast "AiLab: $DUE_COUNT electrical questions due. Master the NEC."

    # Run a 5-question voice mock session
    deathstar interview electrician --mode mock --voice --count 5
else
    termux-toast "AiLab: All electrical knowledge is secure. Mastery maintained."
fi

# Sick Vato Narrative Overlay
STREAK=$(python3 service/learning/srs-engine.py --get-streak)
if [ "$STREAK" -ge 7 ]; then
    termux-toast -c yellow "Sick Vato Tech-Noir: Your streak is $STREAK. The circuits hum with your name."
fi
