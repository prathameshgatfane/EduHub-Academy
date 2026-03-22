import React, { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userType, setUserType] = useState(() => {
    return localStorage.getItem("userType") || null;
  });

  const [levelTwo, setLevelTwo] = useState(() => {
    return localStorage.getItem("levelTwo") || null;
  });

  const [levelThree, setLevelThree] = useState(() => {
    return localStorage.getItem("levelThree") || null;
  });

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (userType) localStorage.setItem("userType", userType);
    else localStorage.removeItem("userType");
  }, [userType]);

  useEffect(() => {
    if (levelTwo) localStorage.setItem("levelTwo", levelTwo);
    else localStorage.removeItem("levelTwo");
  }, [levelTwo]);

  useEffect(() => {
    if (levelThree) localStorage.setItem("levelThree", levelThree);
    else localStorage.removeItem("levelThree");
  }, [levelThree]);

  const clearPersonalization = () => {
    setUserType(null);
    setLevelTwo(null);
    setLevelThree(null);
    localStorage.removeItem("userType");
    localStorage.removeItem("levelTwo");
    localStorage.removeItem("levelThree");
  };

  return (
    <UserContext.Provider
      value={{
        userType,
        setUserType,
        levelTwo,
        setLevelTwo,
        levelThree,
        setLevelThree,
        searchQuery,
        setSearchQuery,
        clearPersonalization,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
