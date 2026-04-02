import { useWorkoutStore } from '../stores/workoutStore';

export function useWorkout() {
  const {
    activePlan,
    plans,
    currentSession,
    isLoading,
    generatePlan,
    fetchPlans,
    startSession,
    completeSession,
  } = useWorkoutStore();

  return {
    activePlan,
    plans,
    currentSession,
    isLoading,
    generatePlan,
    fetchPlans,
    startSession,
    completeSession,
  };
}
