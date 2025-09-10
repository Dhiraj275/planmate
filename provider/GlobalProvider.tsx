import { onAuthStateChanged, User } from 'firebase/auth';
import { onValue, ref } from 'firebase/database';
import React, { createContext, useEffect, useState } from 'react';
import { auth, database } from '../firebase/firebase';
import GlobalContextProps from '../interface/GlobalContextProps';
import Task from '../interface/Task';


const GlobalContext = createContext<GlobalContextProps | undefined>(undefined);

interface GlobalProviderProps {
  children: React.ReactNode;
}


const GlobalProvider = ({ children }: GlobalProviderProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[] | null>(null)
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const list: Task[] = [];
        setUser({ ...user });
        onValue(ref(database, `users/${user.uid}/tasks`), (snap) => {
          var taskRaw = snap.val()
          for (let id in taskRaw) {
            list.push({ ...taskRaw[id], id })
          }
          setTasks(list)
        })
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <GlobalContext.Provider
      value={{
        user,
        isLoading,
        setUser,
        tasks: tasks,
        setTasks
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalProvider;
export { GlobalContext };

