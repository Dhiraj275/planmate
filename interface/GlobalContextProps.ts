import { User as FirebaseUser } from 'firebase/auth';
import { Dispatch, SetStateAction } from 'react';
import Task from './Task';
export default interface GlobalContextProps {
  user: FirebaseUser | null;
  isLoading: boolean;
  setUser: Dispatch<SetStateAction<FirebaseUser | null>>;
  tasks: Task[] | null,
  setTasks: Dispatch<SetStateAction<Task[] | null>>,
  refetchTrigger: number;
  setRefetchTrigger: Dispatch<SetStateAction<number>>
}