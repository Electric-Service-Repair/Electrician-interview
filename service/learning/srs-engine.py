import json
import math
import time
import os
import hashlib

class SRSEngine:
    def __init__(self):
        self.data_path = 'data/lore/electrical-interview/'
        self.questions_file = os.path.join(self.data_path, 'questions.json')
        self.curriculum_file = os.path.join(self.data_path, 'theory_curriculum.json')
        self.progress_file = os.path.join(self.data_path, 'progress.json')

    def calculate_next_review(self, performance, previous_progress=None):
        """
        SM2 algorithm implementation.
        performance: 0 to 5
        """
        if previous_progress is None:
            previous_progress = {'easeFactor': 2.5, 'interval': 0, 'repetitions': 0}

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

        return {
            'easeFactor': ease_factor,
            'interval': interval,
            'repetitions': repetitions,
            'nextReview': next_review
        }

    def persist_progress(self, progress_data):
        data_str = json.dumps(progress_data, sort_keys=True)
        # SHA-256 for integrity check as requested
        data_hash = hashlib.sha256(data_str.encode()).hexdigest()

        with open(self.progress_file, 'w') as f:
            json.dump({'data': progress_data, 'hash': data_hash}, f, indent=2)

    def generate_questions(self, count=20):
        # Implementation of question generation
        # (This would use templates to create new questions)
        print(f"Generating {count} questions for 2026 NEC alignment...")
        # Mocking generation
        return []

    def get_dashboard_stats(self):
        if not os.path.exists(self.progress_file):
            return {"due_count": 0, "mastery_streak": 0}

        with open(self.progress_file, 'r') as f:
            full_data = json.load(f)
            user_progress = full_data.get('data', {})

        now = int(time.time() * 1000)
        due_count = sum(1 for p in user_progress.values() if p.get('nextReview', 0) < now)
        return {"due_count": due_count}

    def run_mock_interview(self, count=7):
        print(f"Starting {count}-question voice mock interview...")
        # termux-speech would be called here
        # os.system("termux-speech-speak 'Question 1: ...'")
        pass

if __name__ == "__main__":
    import sys
    engine = SRSEngine()
    if "--generate-questions" in sys.argv:
        count = int(sys.argv[sys.argv.index("--count") + 1]) if "--count" in sys.argv else 20
        engine.generate_questions(count)
    elif "--dashboard" in sys.argv:
        print(json.dumps(engine.get_dashboard_stats(), indent=2))
    elif "--study-guide" in sys.argv:
        with open(engine.curriculum_file, 'r') as f:
            print(json.dumps(json.load(f), indent=2))
    elif "--mock-interview" in sys.argv:
        engine.run_mock_interview()
