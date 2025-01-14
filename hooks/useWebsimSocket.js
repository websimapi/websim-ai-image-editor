import { useState, useEffect } from 'react';

export const useWebsimSocket = () => {
  const [room, setRoom] = useState(null);

  useEffect(() => {
    const websimSocket = new WebsimSocket();
    setRoom(websimSocket);
  }, []);

  return room;
};