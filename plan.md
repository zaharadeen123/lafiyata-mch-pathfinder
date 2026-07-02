# LafiyaTa Implementation Plan

Building a digital maternal and child health tracking system for rural communities in Sokoto State.

## Scope Summary
LafiyaTa is a comprehensive health platform focusing on low-literacy users, offline functionality, and Hausa language support. The implementation will focus on the mobile-first web application interface, including registration, ANC, delivery, postnatal, and referral modules.

**Note on Constraints:** This session is frontend-only. Data persistence will use `localStorage`. Voice and SMS features will be simulated/mocked.

## Affected Areas
- **Frontend:** Core UI/UX designed for low-literacy (icons, large buttons, Hausa labels).
- **State Management:** Local storage for offline-first simulation.
- **Modules:** Registration, ANC, Delivery, Postnatal, Child Health, Referrals.
- **Visuals:** Dashboard for supervisors.

## Assumptions & Open Questions
- **Assumption:** The app will be built as a PWA-ready React application to satisfy "Mobile App" requirements within a web context.
- **Assumption:** "Voice features" will be implemented as UI buttons that trigger text-to-speech (TTS) or show speech-to-text (STT) simulation, as full integration with external voice APIs is out of scope for a single-session frontend build.
- **Question:** Are there specific color schemes culturally significant for Sokoto or health services in Nigeria? (Will default to green/white/blue health palette).

## Ordered Phases

### Phase 1: Foundation & Navigation (frontend_engineer)
- Set up routing for all modules.
- Create a high-accessibility layout (Sidebar/Bottom-nav) with Hausa/English toggle.
- Implement the "Low-literacy" design system (large icons, clear typography).

### Phase 2: Registration & Patient Management (frontend_engineer)
- Build the Pregnancy Registration form with all requested fields.
- Implement Local Storage service to save/retrieve patient records.
- Create a patient list/search view.

### Phase 3: Clinical Modules - ANC & Delivery (frontend_engineer)
- Build the ANC module (8-visit structure).
- Implement high-risk indicator logic (visual alerts if BP is high, etc.).
- Build the Delivery module and Baby Information forms.

### Phase 4: Postnatal & Child Health (frontend_engineer)
- Build the PNC visit forms (48h, Day 7, Week 6).
- Build the Child Health module (Immunization, MUAC, Growth tracking).

### Phase 5: Referrals & Home Visits (frontend_engineer)
- Build the Referral system (Creating and viewing referrals).
- Build the Home Visit scheduling and completion forms.

### Phase 6: Supervisor Dashboard & Analytics (frontend_engineer)
- Build the analytics dashboard with KPI cards (ANC completion, facility deliveries, etc.).
- Implement simple mock charts for performance monitoring.

### Phase 7: Voice & SMS Simulation (quick_fix_engineer)
- Add "Speaker" icons to key labels to simulate Hausa voice prompts using browser TTS.
- Add mock notification center to show "SMS sent" alerts in Hausa.
- Final CSS polish for rural/mobile usage.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build core framework, navigation, and primary registration/clinical modules.
2. quick_fix_engineer — Polish UI, add voice/SMS simulations, and refine Hausa translations.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4, 5, 6
- **Scope:** Complete functional build of the LafiyaTa platform.
- **Files:** `src/App.tsx`, `src/components/`, `src/hooks/useLocalStorage.ts`
- **Depends on:** none
- **Acceptance criteria:**
    - App is mobile-responsive and uses icons for primary navigation.
    - All forms (Registration, ANC, Delivery, PNC, Child Health, Referral) are present and functional.
    - Data persists across page reloads using localStorage.
    - Dashboard displays realistic mock data based on saved records.
    - UI includes Hausa labels alongside or instead of English.

### 2. quick_fix_engineer
- **Phases:** 7
- **Scope:** Add accessibility features and visual polish.
- **Files:** `src/components/ui/`, `src/index.css`
- **Depends on:** frontend_engineer
- **Acceptance criteria:**
    - "Play" buttons next to Hausa text trigger browser Text-to-Speech.
    - SMS alerts appear as toast notifications or a mock inbox.
    - Ensure all "High Risk" indicators are visually prominent (Red/Amber).
