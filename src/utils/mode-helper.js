const pomodoroTime = 25;
const shortBreak = 5;
const longBreak = 15;

export const modeToSecond = (mode) => {
  switch (mode) {
    case "pomodoro": {
      return pomodoroTime * 60;
    }
    case "short-break": {
      return shortBreak * 60;
    }
    case "long-break": {
      return longBreak * 60;
    }
    default: {
      return 0;
    }
  }
};
