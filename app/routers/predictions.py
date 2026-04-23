"""
StudyBridge Backend — Router: Predictions (Admission + ROI)
"""

from fastapi import APIRouter, Depends
from app.core.security import get_current_user_id
from app.schemas.prediction import (
    AdmissionPredictionRequest, AdmissionPredictionResponse,
    ROIRequest, ROIResponse,
)
from app.services import admission_predictor, roi_calculator

router = APIRouter(prefix="/predict", tags=["Predictions"])


@router.post("/admission", response_model=AdmissionPredictionResponse)
async def predict_admission(
    data: AdmissionPredictionRequest, user_id: str = Depends(get_current_user_id),
):
    return admission_predictor.predict_admission(data)


@router.post("/roi", response_model=ROIResponse)
async def calculate_roi(
    data: ROIRequest, user_id: str = Depends(get_current_user_id),
):
    return roi_calculator.calculate_roi(data)
