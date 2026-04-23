"""
StudyBridge Backend — Service: Timeline Generator
Rule-based milestone generation for application planning.
"""

from typing import List
from app.schemas.chat import TimelineRequest, TimelineResponse, TimelineMilestone


def generate_timeline(data: TimelineRequest) -> TimelineResponse:
    milestones: List[TimelineMilestone] = []
    week = 1

    # Test preparation
    if not data.has_gre:
        milestones.append(TimelineMilestone(
            week=week, title="Start GRE Preparation",
            description="Begin focused GRE prep. Target 320+ for competitive programs.",
            category="test_prep"))
        week += 6
        milestones.append(TimelineMilestone(
            week=week, title="Take GRE Exam",
            description="Complete GRE examination. Register 3-4 weeks in advance.",
            category="test_prep"))
        week += 2

    if not data.has_ielts_toefl:
        milestones.append(TimelineMilestone(
            week=week, title="Start IELTS/TOEFL Preparation",
            description="Prepare for English proficiency test. Aim for IELTS 7.0+ or TOEFL 100+.",
            category="test_prep"))
        week += 4
        milestones.append(TimelineMilestone(
            week=week, title="Take IELTS/TOEFL Exam",
            description="Complete English proficiency examination.",
            category="test_prep"))
        week += 2

    # University research
    if data.universities_shortlisted < 5:
        milestones.append(TimelineMilestone(
            week=week, title="University Research & Shortlisting",
            description="Research and shortlist 8-10 universities across safety, match, and reach categories.",
            category="application"))
        week += 2

    # Documents
    milestones.append(TimelineMilestone(
        week=week, title="Request Letters of Recommendation",
        description="Contact 3 professors/managers for LORs. Provide them context and deadlines.",
        category="documents"))
    week += 1

    milestones.append(TimelineMilestone(
        week=week, title="Draft Statement of Purpose",
        description="Write first SOP draft. Personalize for top 3 universities.",
        category="documents"))
    week += 2

    milestones.append(TimelineMilestone(
        week=week, title="SOP Review & Revision",
        description="Get SOP reviewed by mentors. Revise based on feedback.",
        category="documents"))
    week += 1

    milestones.append(TimelineMilestone(
        week=week, title="Prepare Resume/CV",
        description="Create academic CV highlighting research, projects, and achievements.",
        category="documents"))
    week += 1

    # Applications
    milestones.append(TimelineMilestone(
        week=week, title="Submit Early Applications",
        description="Submit applications to top 3-4 priority universities.",
        category="application"))
    week += 2

    milestones.append(TimelineMilestone(
        week=week, title="Submit Remaining Applications",
        description="Complete and submit all remaining applications.",
        category="application"))
    week += 3

    # Financial
    milestones.append(TimelineMilestone(
        week=week, title="Research Loan Options",
        description="Compare education loan offers. Check eligibility with top lenders.",
        category="financial"))
    week += 2

    milestones.append(TimelineMilestone(
        week=week, title="Apply for Scholarships",
        description="Submit scholarship applications for shortlisted universities.",
        category="financial"))
    week += 4

    # Visa
    milestones.append(TimelineMilestone(
        week=week, title="Prepare Visa Application",
        description=f"Gather visa documents for {data.target_country}. Schedule visa appointment.",
        category="visa"))
    week += 2

    milestones.append(TimelineMilestone(
        week=week, title="Attend Visa Interview",
        description="Complete visa interview. Carry all required documents.",
        category="visa"))
    week += 3

    # Pre-departure
    milestones.append(TimelineMilestone(
        week=week, title="Pre-Departure Preparation",
        description="Book flights, arrange accommodation, set up bank account, forex.",
        category="financial"))

    narrative = (
        f"Your personalized timeline for {data.target_intake} intake in {data.target_country} "
        f"spans {week} weeks. Starting from {'test preparation' if not data.has_gre else 'university research'}, "
        f"you'll progress through document preparation, applications, financial planning, and visa processing. "
        f"Stay on track with weekly milestones to ensure a smooth application journey."
    )

    return TimelineResponse(
        milestones=milestones, total_weeks=week,
        target_intake=data.target_intake, narrative_summary=narrative,
    )
