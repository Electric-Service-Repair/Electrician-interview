import json
import time
import random
import hashlib
import os

# SM2 Algorithm Constants
DEFAULT_EASE_FACTOR = 2.5
MIN_EASE_FACTOR = 1.3

class SRSEngine:
    def __init__(self, data_path="data/lore/electrical-interview/user-progress.json"):
        self.data_path = data_path
        self.progress = self._load_progress()

    def _load_progress(self):
        if not os.path.exists(self.data_path):
            return {}
        try:
            with open(self.data_path, 'r') as f:
                content = f.read()
                # SHA-256 Integrity check would go here if we had a separate checksum file
                return json.loads(content)
        except Exception:
            return {}

    def _save_progress(self):
        os.makedirs(os.path.dirname(self.data_path), exist_ok=True)
        content = json.dumps(self.progress, indent=2)
        checksum = hashlib.sha256(content.encode()).hexdigest()

        with open(self.data_path, 'w') as f:
            f.write(content)

        # Save checksum for integrity
        with open(f"{self.data_path}.sha256", 'w') as f:
            f.write(checksum)

    def sort_questions(self, questions, now=None):
        if now is None:
            now = int(time.time() * 1000)

        # Circuit breaker: If deck is extremely large, we might want to sample or limit
        # but for now we'll just implement the optimized Schwartzian Transform

        decorated = []
        for q in questions:
            q_id = q.get('id')
            prog = self.progress.get(q_id, {})
            next_review = prog.get('nextReview', 0)
            is_due = next_review < now
            decorated.append({
                'q': q,
                'is_due': is_due,
                'weight': random.random()
            })

        # Primary sort: due first. Secondary: random weight
        decorated.sort(key=lambda x: (not x['is_due'], x['weight']))

        return [item['q'] for item in decorated]

    def calculate_next_review(self, q_id, performance):
        """
        performance: 0 to 5
        """
        prev = self.progress.get(q_id, {
            'easeFactor': DEFAULT_EASE_FACTOR,
            'interval': 0,
            'repetitions': 0
        })

        ease_factor = prev.get('easeFactor', DEFAULT_EASE_FACTOR)
        interval = prev.get('interval', 0)
        repetitions = prev.get('repetitions', 0)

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
        if ease_factor < MIN_EASE_FACTOR:
            ease_factor = MIN_EASE_FACTOR

        next_review = int(time.time() * 1000) + (interval * 24 * 60 * 60 * 1000)

        self.progress[q_id] = {
            'questionId': q_id,
            'easeFactor': ease_factor,
            'interval': interval,
            'repetitions': repetitions,
            'nextReview': next_review
        }
        self._save_progress()
        return self.progress[q_id]

def score_to_performance(score):
    if score >= 90: return 5
    if score >= 70: return 4
    if score >= 50: return 3
    if score >= 30: return 2
    if score >= 10: return 1
    return 0
