import json
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import os

# Sample training data based on typical student performance patterns
def train_model():
    # Features: gender, test_prep, math, reading, writing, english, history
    # Encoded: gender (0=female, 1=male), test_prep (0=none, 1=completed)
    X_train = np.array([
        [1, 1, 85, 88, 90, 87, 86],  # Excellent
        [0, 1, 82, 84, 86, 85, 83],  # Excellent
        [1, 0, 75, 78, 76, 77, 74],  # Good
        [0, 1, 72, 74, 73, 75, 71],  # Good
        [1, 1, 65, 68, 67, 66, 64],  # Satisfactory
        [0, 0, 62, 64, 63, 65, 61],  # Satisfactory
        [1, 0, 55, 58, 56, 57, 54],  # Average
        [0, 0, 52, 54, 53, 55, 51],  # Average
        [1, 0, 45, 48, 46, 47, 44],  # Below Average
        [0, 0, 42, 44, 43, 45, 41],  # Below Average
        # Add more training examples for better accuracy
        [1, 1, 88, 90, 92, 89, 87],
        [0, 1, 86, 88, 89, 87, 85],
        [1, 0, 78, 80, 79, 81, 77],
        [0, 1, 74, 76, 75, 77, 73],
        [1, 1, 68, 70, 69, 71, 67],
        [0, 0, 64, 66, 65, 67, 63],
        [1, 0, 58, 60, 59, 61, 57],
        [0, 0, 54, 56, 55, 57, 53],
        [1, 0, 48, 50, 49, 51, 47],
        [0, 0, 44, 46, 45, 47, 43],
    ])
    
    # Labels: 0=Below Average, 1=Average, 2=Satisfactory, 3=Good, 4=Excellent
    y_train = np.array([4, 4, 3, 3, 2, 2, 1, 1, 0, 0, 4, 4, 3, 3, 2, 2, 1, 1, 0, 0])
    
    # Train Random Forest Classifier
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    return model

# Initialize model
model = train_model()

# Label mappings
performance_labels = {
    0: "Below Average - At Risk of Failing",
    1: "Average Performance - Borderline Pass",
    2: "Satisfactory Performance - Pass",
    3: "Good Performance - Pass with Merit",
    4: "Excellent Performance - Pass with Distinction"
}

def handler(req):
    try:
        # Parse request body
        body = json.loads(req.body)
        
        # Extract features
        gender = 1 if body.get('gender', '').lower() == 'male' else 0
        test_prep = 1 if body.get('test_prep', '').lower() == 'completed' else 0
        math_score = float(body.get('math_score', 0))
        reading_score = float(body.get('reading_score', 0))
        writing_score = float(body.get('writing_score', 0))
        english_score = float(body.get('english_score', 0))
        history_score = float(body.get('history_score', 0))
        
        # Prepare features for prediction
        features = np.array([[gender, test_prep, math_score, reading_score, 
                            writing_score, english_score, history_score]])
        
        # Make prediction
        prediction_class = model.predict(features)[0]
        prediction_proba = model.predict_proba(features)[0]
        
        # Get confidence (probability of predicted class)
        confidence = float(prediction_proba[prediction_class])
        
        # Get prediction label
        prediction = performance_labels[prediction_class]
        
        # Calculate average score
        avg_score = (math_score + reading_score + writing_score + 
                    english_score + history_score) / 5
        
        # Generate recommendation
        if avg_score < 60:
            recommendation = "Additional tutoring recommended"
        elif avg_score < 70:
            recommendation = "Focus on weaker subjects"
        else:
            recommendation = "Continue current study plan"
        
        # Return prediction
        response = {
            'prediction': prediction,
            'confidence': round(confidence, 2),
            'average_score': round(avg_score, 2),
            'recommendation': recommendation
        }
        
        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
            },
            'body': json.dumps(response)
        }
        
    except Exception as e:
        return {
            'statusCode': 500,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
            },
            'body': json.dumps({'error': str(e)})
        }
