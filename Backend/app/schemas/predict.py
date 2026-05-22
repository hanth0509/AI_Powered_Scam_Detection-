from pydantic import BaseModel
from typing import List, Optional

class PredictRequest(BaseModel):
    message: str

class PredictiveDetail(BaseModel):
    word: str
    type: str

class PredictResponse(BaseModel):
    severity: str
    threat: str
    confidence: float
    keywords: List[PredictiveDetail]
    recommendation: str
    details: dict
