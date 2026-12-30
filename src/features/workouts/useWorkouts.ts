import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toast} from "sonner";
import {createWorkout, deleteAllWorkouts, deleteWorkout, getAllWorkouts, updateWorkout} from "@/api/workouts.api";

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
    // TOAST: das Ergebnis der Aktion, bei einem Fehler die Meldung des Servers
    onSuccess: async () => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      toast.success("Workout added");
    },
    onError: error => toast.error(error.message),
  });
}

export function useUpdateWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateWorkout,
    onSuccess: async () => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      toast.success("Workout updated");
    },
    onError: error => toast.error(error.message),
  });
}

export function useDeleteWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteWorkout,
    onSuccess: async () => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      toast.success("Workout deleted");
    },
    onError: error => toast.error(error.message),
  });
}

export function useClearWorkouts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAllWorkouts,
    onSuccess: async () => {
      await queryClient.invalidateQueries({queryKey: workoutsQueryKey});
      toast.success("Workouts cleared");
    },
    onError: error => toast.error(error.message),
  });
}
