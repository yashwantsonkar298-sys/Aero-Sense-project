import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib
import os

print("🧠 AERO-SENSE AI: Booting up Neural Training Sequence...")

# File paths
DATA_PATH = "data_engine/wifi_csi_dataset.csv"
MODEL_DIR = "ai_backend"
MODEL_PATH = os.path.join(MODEL_DIR, "aero_model.pkl")

# 1. Check if data exists
if not os.path.exists(DATA_PATH):
    print(f"❌ ERROR: Dataset not found at {DATA_PATH}. Run Phase 1 first.")
    exit()

print("📥 Loading Wi-Fi CSI Dataset...")
df = pd.read_csv(DATA_PATH)

# 2. Separate Features and Labels
X = df.drop(columns=['timestamp', 'state_label'])
y = df['state_label']

print(f"📊 Data Loaded: {len(df)} samples. Training AI to recognize patterns...")

# 3. Split data: 80% for training, 20% for testing
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 4. Initialize the AI Brain
ai_brain = RandomForestClassifier(n_estimators=100, random_state=42)

# 5. Train the AI
print("⚙️ Training the AI model... (Learning to see through walls)")
ai_brain.fit(X_train, y_train)

# 6. Test the AI's accuracy
print("🧪 Testing AI accuracy...")
predictions = ai_brain.predict(X_test)
accuracy = accuracy_score(y_test, predictions)

print(f"🎯 AI Accuracy Score: {accuracy * 100:.2f}%")

# 7. Save the Brain
os.makedirs(MODEL_DIR, exist_ok=True)
joblib.dump(ai_brain, MODEL_PATH)

print(f"💾 SUCCESS: AI Brain saved successfully at {MODEL_PATH}")
print("🚀 Phase 2 Complete! System is ready for Live Monitoring.")