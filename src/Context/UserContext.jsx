import { useUser } from "@clerk/clerk-react";
import { createContext } from "react";

export const userContext = createContext();
export default function UserProvider({ children }) {
  const { isLoaded, isSignedIn, user } = useUser();

  return (
    <userContext.Provider value={{ isLoaded, isSignedIn, user }}>
      {children}
    </userContext.Provider>
  );
}
