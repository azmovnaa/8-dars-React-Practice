export const timeFormat = (time) => {
  const hour = parseInt((time % 86400) / 3600);
  const minute = parseInt((time % 3600) / 60);
  const second = time % 60;
  return { hour, minute, second };
};

export const timeEnd = (time, currentTime = new Date()) => {
  const endTime = new Date(currentTime);
  endTime.setMinutes(endTime.getMinutes() + time);
  return endTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};
