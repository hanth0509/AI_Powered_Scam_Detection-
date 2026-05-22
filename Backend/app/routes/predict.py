from fastapi import APIRouter, HTTPException
from ..schemas.predict import PredictRequest, PredictResponse, PredictiveDetail
from ..ai.predictor import SMSPredictor
import datetime

router = APIRouter()
predictor = SMSPredictor()

# Simple keyword list for display (optional, can be expanded or moved)
SCAM_PATTERNS = {
    'verify account': 'phishing',
    'confirm identity': 'phishing',
    'update payment': 'financial',
    'act now': 'urgency',
    'limited time': 'urgency',
    'claim reward': 'scam',
    'you won': 'scam',
    'click here': 'phishing',
}

@router.post("/predict-sms", response_model=PredictResponse)
async def predict_sms(request: PredictRequest):
    try:
        prediction = predictor.predict(request.message)
        
        # Calculate threat level and severity based on AI confidence
        score = prediction['confidence']
        label = prediction['label']
        
        severity = "safe"
        threat = "Legitimate Message"
        recommendation = "This message appears to be legitimate."
        
        if label.lower() in ['spam', 'spam/phishing', 'critical'] or score > 0.8:
            severity = "critical"
            threat = "Confirmed Phishing/Scam"
            recommendation = "Do not click any links or reply. Report it to your provider immediately."
        elif score > 0.6:
            severity = "high"
            threat = "Likely Phishing"
            recommendation = "Be cautious. Do not click links or provide personal information."
        elif score > 0.4:
            severity = "medium"
            threat = "Suspicious Message"
            recommendation = "Exercise caution. Verify requests through official channels."

        # Find keywords for visual feedback (simple heuristic)
        found_keywords = []
        lower_msg = request.message.lower()
        for kw, kw_type in SCAM_PATTERNS.items():
            if kw in lower_msg:
                found_keywords.append(PredictiveDetail(word=kw, type=kw_type))

        return PredictResponse(
            severity=severity,
            threat=threat,
            confidence=round(score * 100, 2),
            keywords=found_keywords,
            recommendation=recommendation,
            details={
                "sender": "Unknown",
                "contentLength": len(request.message),
                "urlCount": request.message.count("http"),
                "timestamp": datetime.datetime.now().isoformat()
            }
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
