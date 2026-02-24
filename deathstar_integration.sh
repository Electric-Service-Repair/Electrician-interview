#!/bin/bash

# DEATHSTAR CLI - Electrician Interview Integration

COMMAND=$1
SUBCOMMAND=$2
DOMAIN=$3

if [[ "$COMMAND" == "interview" && "$DOMAIN" == "electrician" ]]; then
    echo "⚡ Launching Electrical Interview Prep..."
    if [[ "$SUBCOMMAND" == "--mode" && "$3" == "srs" ]]; then
        echo "🚀 Starting SRS Practice Mode..."
        python3 service/learning/srs-engine/srs.py
    else
        echo "🎙️ Starting Mock Interview Session..."
        ./mock-interview.sh
    fi
else
    echo "Unknown command. Use 'deathstar interview electrician'."
fi
