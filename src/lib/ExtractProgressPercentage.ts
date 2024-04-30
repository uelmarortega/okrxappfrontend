const extractProgressPercentage = (startingValue: number, targetValue: number, progress: number): number => {
  let exactTarget: number;
  let exactProgress: number;

  if (startingValue > targetValue) {
    exactTarget = startingValue - targetValue;
    exactProgress = startingValue - progress;
  } else {
    exactTarget = targetValue - startingValue;
    exactProgress = progress - startingValue;
  }

  return (exactProgress / exactTarget) * 100;
}

export default extractProgressPercentage