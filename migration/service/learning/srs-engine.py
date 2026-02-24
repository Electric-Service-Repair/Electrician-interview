import json
import time
import math
import hashlib
import os

class SRSEngine:
    def __init__(self, progress_path='data/lore/electrical-interview/user-progress.json'):
        self.progress_path = progress_path
        self.progress = self._load_progress()

    def _load_progress(self):
        if os.path.exists(self.progress_path):
            with open(self.progress_path, 'r') as f:
                data = json.load(f)
                # Integrity check could go here
                return data
        return {}

    def _save_progress(self):
        os.makedirs(os.path.dirname(self.progress_path), exist_ok=True)
        with open(self.progress_path, 'w') as f:
            json.dump(self.progress, f, indent=2)

    def get_integrity_hash(self):
        content = json.dumps(self.progress, sort_keys=True).encode()
        return hashlib.sha256(content).hexdigest()

    def calculate_next_review(self, question_id, performance, previous_progress=None):
        """
        performance: 0 to 5
        """
        if previous_progress is None:
            previous_progress = self.progress.get(question_id, {
                'easeFactor': 2.5,
                'interval': 0,
                'repetitions': 0
            })

        ease_factor = previous_progress.get('easeFactor', 2.5)
        interval = previous_progress.get('interval', 0)
        repetitions = previous_progress.get('repetitions', 0)

        if performance >= 3:
            if repetitions == 0:
                interval = 1
            elif repetitions == 1:
                interval = 6
            else:
                interval = round(interval * ease_factor)
            repetitions += 1
        else:
            repetitions = 0
            interval = 1

        ease_factor = ease_factor + (0.1 - (5 - performance) * (0.08 + (5 - performance) * 0.02))
        if ease_factor < 1.3:
            ease_factor = 1.3

        next_review = int(time.time() * 1000) + interval * 24 * 60 * 60 * 1000

        updated_progress = {
            'questionId': question_id,
            'easeFactor': ease_factor,
            'interval': interval,
            'repetitions': repetitions,
            'nextReview': next_review,
            'lastUpdated': int(time.time() * 1000)
        }

        # Sick Vato Easter Egg check
        if repetitions >= 30:
             print("SICK VATO STATUS ACHIEVED: 30-day streak! The Dark Side flows through your circuits.")

        self.progress[question_id] = updated_progress
        self._save_progress()
        return updated_progress

def calculate_score(transcription, keywords):
    if not transcription:
        return 0

    lower_transcription = transcription.lower()
    matched_keywords = 0

    for keyword in keywords:
        if keyword.lower() in lower_transcription:
            matched_keywords += 1

    return round((matched_keywords / len(keywords)) * 100) if keywords else 0

def score_to_performance(score):
    if score >= 90: return 5
    if score >= 70: return 4
    if score >= 50: return 3
    if score >= 30: return 2
    if score >= 10: return 1
    return 0
