const { useState, useEffect } = React;

const useWebsimSocket = () => {
  const [room, setRoom] = useState(null);

  useEffect(() => {
    const websimSocket = new WebsimSocket();
    setRoom(websimSocket);
  }, []);

  return room;
};

window.useWebsimSocket = useWebsimSocket;