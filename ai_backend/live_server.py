import asyncio
import numpy as np
import pandas as pd
import joblib
import os
from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

print("🔌 AERO-SENSE: Initializing Live API Server...")

# 1. Load the trained AI Brain
# Ensure you ran train_model.py first so this file exists
MODEL_PATH = "ai_backend/aero_model.pkl"
if not os.path.exists(MODEL_PATH):
    print("❌ ERROR: AI Model not found! 'train_model.py' chalao pehle.")
    exit()

ai_brain = joblib.load(MODEL_PATH)
print("🧠 AI Brain loaded successfully!")

# 2. Initialize FastAPI Server
app = FastAPI()

# Frontend connection settings (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Simulated Live Wi-Fi Data Stream
def get_live_wifi_data(step):
    if step < 10:
        wave = np.sin(step * 0.1) * 15
        signal = np.random.normal(loc=-50.0 + wave, scale=5.0, size=30)
    else:
        spike = -40 if (step % 10 < 2) else 0
        signal = np.random.normal(loc=-85.0 + spike, scale=10.0, size=30)
    
    columns = [f"subcarrier_{i+1}_amp" for i in range(30)]
    return pd.DataFrame([signal], columns=columns)

# 4. The WebSocket Bridge
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("💻 Dashboard Connected! Streaming live data...")
    step = 0
    try:
        while True:
            live_data = get_live_wifi_data(step)
            prediction = ai_brain.predict(live_data)[0]
            
            payload = {
                "status": "LIVE",
                "ai_prediction": prediction,
                "signal_strength": round(float(live_data.values.mean()), 2)
            }
            
            await websocket.send_json(payload)
            step = (step + 1) % 20 
            await asyncio.sleep(1) 
            
    except Exception:
        print("⚠️ Dashboard disconnected.")

if __name__ == "__main__":
    print("🚀 Server starting at ws://127.0.0.1:8000/ws")
    uvicorn.run(app, host="127.0.0.1", port=8000)