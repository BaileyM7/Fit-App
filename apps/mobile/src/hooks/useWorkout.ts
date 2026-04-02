import { useWorkoutStore } from '../stores/workoutStore';

export function useWorkout() {
  const {
    activePlan,
    plans,
    currentSession,
    isLoading,
    error,
    generatePlan,
    fetchPlans,
    startSession,
    completeSession,
  } = useWorkoutStore();

  const hasActivePlan = activePlan !== null;
  const isInSession = currentSession !== null;

  return {
    activePlan,
    plans,
    currentSession,
    isLoading,
    error,
    hasActivePlan,
    isInSession,
    generatePlan,
    fetchPlans,
    startSession,
    completeSession,
  };
}
