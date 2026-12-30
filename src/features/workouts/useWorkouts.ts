import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {createWorkout, deleteAllWorkouts, deleteWorkout, getAllWorkouts, updateWorkout} from "../../api/workouts.api";

const workoutsQueryKey = ["workouts"];

// TANSTACK: der Query Key ist der Name der Liste im Cache, die queryFn holt sie vom Server
export function useWorkouts() {
  return useQuery({queryKey: workoutsQueryKey, queryFn: getAllWorkouts});
}

// TANSTACK: nach dem Erfolg markiert invalidateQueries die Liste als veraltet, sie lädt neu vom Server
export function useCreateWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createWorkout,
    onSuccess: async newWorkout => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      console.log("Workout added", newWorkout);
    },
    onError: error => console.error("Could not add workout", error),
  });
}

export function useUpdateWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateWorkout,
    onSuccess: async savedWorkout => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      console.log("Workout updated", savedWorkout);
    },
    onError: error => console.error("Could not update workout", error),
  });
}

export function useDeleteWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteWorkout,
    onSuccess: async () => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      console.log("Workout deleted");
    },
    onError: error => console.error("Could not delete workout", error),
  });
}

export function useClearWorkouts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAllWorkouts,
    onSuccess: async () => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      console.log("Workouts cleared");
    },
    onError: error => console.error("Could not clear workouts", error),
  });
}
