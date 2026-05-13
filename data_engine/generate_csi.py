import numpy as np
import pandas as pd
import time
import os

print("🚀 AERO-SENSE: Initializing Advanced Wi-Fi CSI Synthetic Data Engine...")

# System Settings
NUM_SAMPLES = 3000
SUBCARRIERS = 30 # Standard Wi-Fi has 30 subcarriers per channel
STATES = ["Empty Room", "Walking", "Fall Detected"]

data_records = []
current_time = time.time()

print("Generating high-frequency radio wave patterns...")

for i in range(NUM_SAMPLES):
    # Simulate time progression (10ms per sample)
    timestamp = current_time + (i * 0.01)
    
    # Mathematical simulation of Wi-Fi waves bouncing off a human body
    if i < 1000:
        state = "Empty Room"
        # Normal baseline signals (Quiet room, minimal static noise)
        base_signal = np.random.normal(loc=-50.0, scale=2.0, size=SUBCARRIERS)
    elif i < 2500:
        state = "Walking"
        # Rhythmic fluctuations simulating human movement (Doppler shift effect)
        wave = np.sin(i * 0.1) * 15  
        base_signal = np.random.normal(loc=-50.0 + wave, scale=5.0, size=SUBCARRIERS)
    else:
        state = "Fall Detected"
        # Sudden drastic drop in signal amplitude (Body blocking waves suddenly)
        spike = -40 if (i % 10 < 2) else 0 
        base_signal = np.random.normal(loc=-85.0 + spike, scale=10.0, size=SUBCARRIERS)
        
    # Compile the data row
    record = {"timestamp": timestamp, "state_label": state}
    for sub in range(SUBCARRIERS):
        record[f"subcarrier_{sub+1}_amp"] = round(base_signal[sub], 4)
        
    data_records.append(record)

# Convert to a Professional Pandas DataFrame
df = pd.DataFrame(data_records)

# Ensure directory exists
os.makedirs('data_engine', exist_ok=True)

# Save the dataset to a CSV file
csv_path = "data_engine/wifi_csi_dataset.csv"
df.to_csv(csv_path, index=False)

print(f"✅ SUCCESS: Generated {NUM_SAMPLES} samples of advanced CSI data.")
print(f"📁 Dataset saved at: {csv_path}")
print("System Ready for AI Model Training!")