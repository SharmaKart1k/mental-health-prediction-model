# Mental Health Prediction Model

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-7C3AED?style=for-the-badge)](https://mental-health-prediction-model-texk.onrender.com)

An AI-powered full-stack web application that predicts a numerical mental health score for students, based on their digital habits, academic lifestyle, sleep, physical activity and stress level.

A trained machine learning model is served through a **FastAPI** backend and connected to a **HTML, CSS and JavaScript** frontend, giving real-time predictions through an interactive dashboard.

## Live Demo

**[https://mental-health-prediction-model-texk.onrender.com](https://mental-health-prediction-model-texk.onrender.com)**

> The app is hosted on Render. If it has been idle, the first load may take a short while to wake up.

> **Disclaimer:** This project is for educational purposes only. The prediction is not a clinical assessment, medical diagnosis, or a substitute for professional mental health support.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Input Features](#input-features)
- [How It Works](#how-it-works)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Notebook and Dataset](#notebook-and-dataset)
- [Future Improvements](#future-improvements)
- [Author](#author)

## Features

- Multi-step prediction form with input validation and a review step
- Real-time predictions from a trained scikit-learn model
- Results dashboard showing the predicted score and a summary of the submitted data
- "About the Model" page explaining the inputs, workflow and architecture
- Request validation on both the frontend and the backend (Pydantic)
- Loading states and clear error handling for API requests
- Responsive dark interface with an animated neural-network background

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Python, FastAPI, Uvicorn |
| Validation | Pydantic |
| Machine Learning | scikit-learn, pandas, NumPy |
| Model Serialization | Joblib |
| Development | Jupyter Notebook, VS Code |
| Deployment | Render |

## Input Features

The model takes 12 inputs across four categories.

| Category | Inputs |
|---|---|
| Personal | Age, Gender, Country, Academic Level |
| Digital Behaviour | Most Used Platform, Purpose of Use, Average Daily Usage Hours, Daily Phone Unlocks |
| Lifestyle | Study Hours, Physical Activity Hours, Sleep Hours |
| Stress | Stress Level |

<details>
<summary><b>Detailed input parameters</b></summary>

| Field | Description |
|---|---|
| `age` | Age (10 to 100) |
| `gender` | Male / Female |
| `country` | Country of residence (grouped internally by the backend) |
| `academic_level` | High School / Undergraduate / Graduate |
| `most_used_platform` | Facebook, LinkedIn, Instagram, Snapchat, Twitter, YouTube, TikTok, LINE, KakaoTalk, VKontakte, WhatsApp, WeChat |
| `purpose_of_use` | Networking / Education / Entertainment / News |
| `avg_daily_usage_hours` | Average daily social media usage (0 to 24) |
| `daily_unlocks` | Number of phone unlocks per day |
| `study_hours` | Daily study hours (0 to 24) |
| `physical_activity_hours` | Daily physical activity hours (0 to 24) |
| `sleep_hours_per_night` | Sleep duration per night (0 to 24) |
| `stress_level` | Low / Medium / High / Very High |

</details>

## How It Works

1. The user enters 12 inputs in the multi-step form.
2. The frontend sends them as JSON to the FastAPI backend.
3. FastAPI validates the request with Pydantic.
4. The validated data is passed to the trained scikit-learn pipeline.
5. The model returns a numerical mental health score.
6. The score is shown on the results dashboard, exactly as returned by the model.

## API Documentation

### Prediction Endpoint

**`POST /predict`**

Request:

```json
{
  "age": 20,
  "gender": "Male",
  "country": "India",
  "academic_level": "Undergraduate",
  "most_used_platform": "Instagram",
  "purpose_of_use": "Entertainment",
  "avg_daily_usage_hours": 5.5,
  "daily_unlocks": 80,
  "study_hours": 4,
  "physical_activity_hours": 1,
  "sleep_hours_per_night": 7,
  "stress_level": "Medium"
}
```

Response (the value is an example):

```json
{
  "predicted_mental_health_score": 6.77
}
```

### Interactive Docs

When the backend is running, Swagger documentation is available at `http://127.0.0.1:8000/docs`.

## Project Structure

```text
Mental Health prediction/
│
├── Frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js
│   │   ├── main.js
│   │   ├── prediction.js
│   │   └── results.js
│   ├── index.html
│   ├── prediction.html
│   ├── results.html
│   └── about.html
│
├── ML_Project.ipynb
├── Mental_Health_Model.pkl
├── Student Social Media And Mental Health Impact.csv
├── main.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Getting Started

Run the project locally in a few steps.

### 1. Clone the repository

```bash
git clone https://github.com/SharmaKart1k/mental-health-prediction-model.git
cd mental-health-prediction-model
```

### 2. Create a virtual environment

```bash
python -m venv .venv
.venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the backend

Run this from the project root:

```bash
uvicorn main:app --reload
```

The API runs at `http://127.0.0.1:8000`.

### 5. Start the frontend

1. Open the `Frontend` folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

The frontend usually runs at `http://127.0.0.1:5500`.

> **Important:** Make sure the frontend address is listed in `allow_origins` in `main.py`, otherwise the browser will block the requests (CORS).

## Notebook and Dataset

- `ML_Project.ipynb`: the Jupyter Notebook used for model development.
- `Student Social Media And Mental Health Impact.csv`: the dataset used for model development.

## Future Improvements

- Add model evaluation visualizations
- Add model explainability features
- Improve model performance through further experimentation
- Provide richer prediction insights in the dashboard

## Author

**Kartik Sharma**

Machine Learning | Python | FastAPI | AI/ML Development

## License

No license has been specified. All rights are reserved unless a license is added to this repository.
