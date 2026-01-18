# FitQuest - Gamified Personal Fitness Trainer

A gamified personal fitness web application that tracks gym workouts, cardio activities, and nutrition with a competitive social aspect.

## Overview

FitQuest transforms fitness tracking into an engaging game. Users earn points, unlock badges, maintain streaks, and compete on leaderboards while tracking their gym progress, cardio sessions, and daily nutrition.

## Features

### Core Tracking Modules

| Module | Description |
|--------|-------------|
| **Gym Progress** | Track exercises, sets, reps, weights, and personal records (PRs) |
| **Cardio Progress** | Log running, swimming, or biking sessions with duration, distance, and pace |
| **Nutrition Progress** | Monitor daily calories, protein, carbs, and fats intake |

### User Features
- User authentication (login/signup)
- Customizable profile (weight, height, age, fitness goals)
- Unit preference (metric/imperial)
- Daily and weekly goal setting
- Rest day planning
- Progress visualization with charts

### Gamification
- Points system for completed activities
- Achievement badges
- Consistency streaks
- Levels and XP progression
- Leaderboards (social feature)

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Django |
| **Database** | SQLite (development) → PostgreSQL (production) |
| **Frontend** | Django Templates + HTMX |
| **Styling** | Tailwind CSS |
| **Charts** | Chart.js |
| **Interactivity** | Alpine.js |
| **AI Integration** | LLM for natural language food parsing (planned) |

## Project Structure

```
fitquest/
├── fitquest/              # Django project settings
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── accounts/              # User authentication & profiles
│   ├── models.py
│   ├── views.py
│   └── templates/
├── gym/                   # Gym tracking module
│   ├── models.py
│   ├── views.py
│   └── templates/
├── cardio/                # Cardio tracking module
│   ├── models.py
│   ├── views.py
│   └── templates/
├── nutrition/             # Nutrition tracking module
│   ├── models.py
│   ├── views.py
│   └── templates/
├── gamification/          # Points, badges, streaks, leaderboards
│   ├── models.py
│   ├── views.py
│   └── templates/
├── static/                # CSS, JS, images
├── templates/             # Base templates
├── manage.py
└── requirements.txt
```

## Installation

### Prerequisites
- Python 3.10+
- pip
- Git

### Setup

1. Clone the repository
```bash
git clone https://github.com/yourusername/fitquest.git
cd fitquest
```

2. Create virtual environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies
```bash
pip install -r requirements.txt
```

4. Run migrations
```bash
python manage.py migrate
```

5. Create superuser (optional)
```bash
python manage.py createsuperuser
```

6. Run development server
```bash
python manage.py runserver
```

7. Open browser at `http://127.0.0.1:8000`

## Development Phases

- [x] Phase 1: Project Setup + Auth + User Profile + Database Models
- [ ] Phase 2: Gym Tracking Module
- [ ] Phase 3: Cardio Tracking Module
- [ ] Phase 4: Nutrition Tracking (Manual Input)
- [ ] Phase 5: Gamification System
- [ ] Phase 6: LLM Integration for Food Parsing
- [ ] Phase 7: Dashboard with Visualizations
- [ ] Phase 8: Social Features & Leaderboards

## Database Models Overview

### User Profile
- User (Django built-in)
- Profile (extends User with fitness data)

### Gym Module
- Exercise (pre-defined exercise database)
- WorkoutSession
- WorkoutSet

### Cardio Module
- CardioSession (sport type, duration, distance)

### Nutrition Module
- DailyNutrition (date-based macro tracking)
- FoodEntry (individual food items)

### Gamification Module
- Points
- Badge
- Streak
- Level

## API Endpoints (Planned)

```
POST   /accounts/register/
POST   /accounts/login/
GET    /accounts/profile/

GET    /gym/exercises/
POST   /gym/sessions/
GET    /gym/history/
GET    /gym/prs/

POST   /cardio/sessions/
GET    /cardio/history/

POST   /nutrition/log/
GET    /nutrition/daily/

GET    /gamification/stats/
GET    /gamification/leaderboard/
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit changes (`git commit -m 'Add your feature'`)
4. Push to branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with Django
- UI powered by HTMX and Tailwind CSS
- Charts by Chart.js
