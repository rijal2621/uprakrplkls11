import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [following, setFollowing] = useState([]);

  const followUser = (id) => {
    if (following.includes(id)) {
      setFollowing(
        following.filter((userId) => userId !== id)
      );
    } else {
      setFollowing([...following, id]);
    }
  };

  return (
    <AppContext.Provider
      value={{
        following,
        followUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}